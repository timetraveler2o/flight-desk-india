import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { Resend } from 'resend';

dotenv.config({ path: '.env.local' });

const app = express();
app.use(helmet());
// Allow cross-origin resource loading for images fetched from a different origin
app.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }));
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

const ACCESS_KEY = process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY;

app.post('/api/send-enquiry', async (req, res) => {
  try {
    const { rows, from_name, reply_to, page_url, user_agent } = req.body || {};
    if (!ACCESS_KEY) return res.status(500).json({ success: false, message: 'Server email key missing. Configure WEB3FORMS_ACCESS_KEY in .env.local.' });
    if (!Array.isArray(rows) || rows.length === 0) return res.status(400).json({ success: false, message: 'Invalid payload: rows required.' });

    const form = new FormData();
    form.append('access_key', ACCESS_KEY);

    // Sanitize and enforce size limits for labels/values
    const safeRows = rows
      .slice(0, 50)
      .map((r) => ({
        label: String(r?.label ?? '').slice(0, 64),
        value: String(r?.value ?? '').slice(0, 1024),
      }));

    let order = 1;
    const add = (label, value) => {
      const key = `${String(order).padStart(2, '0')} ${label}`;
      form.append(key, String(value ?? ''));
      order += 1;
    };
    safeRows.forEach((r) => add(r.label, r.value));

    // Build simple, human-readable email with an Excel-friendly CSV and a plain-text table
    // Also create a concise subject line from common fields
    const nameVal = safeRows.find((r) => /name/i.test(r.label))?.value;
    const fromVal = safeRows.find((r) => /^from$/i.test(r.label))?.value;
    const toVal = safeRows.find((r) => /^to$/i.test(r.label))?.value;
    const journeyVal = fromVal && toVal ? `${fromVal} → ${toVal}` : safeRows.find((r) => /(journey|route|sector)/i.test(r.label))?.value;
    const typeVal = safeRows.find((r) => /(trip type|type)/i.test(r.label))?.value;
    const subject = `New Flight Enquiry${journeyVal ? ` — ${journeyVal}` : ''}${nameVal ? ` — ${nameVal}` : ''}${typeVal ? ` (${typeVal})` : ''}`;
    form.append('subject', subject);

    const labelWidth = Math.min(
      Math.max(...safeRows.map((r) => r.label.length), 'Label'.length),
      40
    );
    const valueWidth = Math.min(
      Math.max(...safeRows.map((r) => r.value.length), 'Value'.length),
      80
    );

    const pad = (str, width) => (str.length > width ? str.slice(0, width) : str.padEnd(width, ' '));
    const hr = `+${'-'.repeat(labelWidth + 2)}+${'-'.repeat(valueWidth + 2)}+`;
    const header = `| ${pad('Label', labelWidth)} | ${pad('Value', valueWidth)} |`;
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const intro = [
      'New Flight Enquiry',
      `Submitted: ${submittedAt} (IST)`,
      reply_to ? `Contact: ${reply_to}` : null,
      page_url ? `Source: ${page_url}` : null,
    ].filter(Boolean).join('\n');

    // Compose a concise, structured plain-text summary
    const pick = (regex) => safeRows.find((r) => regex.test(r.label))?.value;
    const typeText = pick(/^(trip type|type)$/i) || '';
    const fromValFull = pick(/^from$/i);
    const toValFull = pick(/^to$/i);
    const fromIata = pick(/^from iata$/i);
    const fromAirport = pick(/^from airport$/i);
    const fromCity = pick(/^from city$/i);
    const fromCountry = pick(/^from country$/i);
    const toIata = pick(/^to iata$/i);
    const toAirport = pick(/^to airport$/i);
    const toCity = pick(/^to city$/i);
    const toCountry = pick(/^to country$/i);
    const departureText = pick(/^departure$/i) || '';
    const nameText = pick(/^name$/i) || '';
    const emailText = pick(/^email$/i) || '';
    const phoneText = pick(/^phone$/i) || '';
    const adultsText = pick(/^adults$/i) || '';
    const childrenText = pick(/^children$/i) || '';
    const infantsText = pick(/^infants$/i) || '';
    const cabinText = pick(/^(cabin|cabin class)$/i) || '';

    const buildLocationLine = (all, iata, airport, city, country) => {
      if (all) return all;
      const left = [iata, airport].filter(Boolean).join(' — ');
      const right = [city, country].filter(Boolean).join(', ');
      return [left, right].filter(Boolean).join(', ');
    };
    const fromLine = buildLocationLine(fromValFull, fromIata, fromAirport, fromCity, fromCountry);
    const toLine = buildLocationLine(toValFull, toIata, toAirport, toCity, toCountry);

    const messageText = [
      'Flight Enquiry Details',
      '----------------------',
      `Trip Type: ${typeText}`,
      `From: ${fromLine}`,
      `To: ${toLine}`,
      `Departure: ${departureText}`,
      '',
      'Contact Information',
      '-------------------',
      `Name: ${nameText}`,
      `Email: ${emailText}`,
      `Phone: ${phoneText}`,
      '',
      'Passengers & Cabin',
      '-------------------',
      `Adults: ${adultsText}`,
      `Children: ${childrenText}`,
      `Infants: ${infantsText}`,
      `Cabin: ${cabinText}`,
    ].join('\n');
    form.append('message', messageText);
    form.append('from_name', from_name || 'Flight Desk India Website');
    if (reply_to) {
      form.append('reply_to', reply_to);
      form.append('from_email', reply_to);
    }
    if (page_url) form.append('page_url', page_url);
    if (user_agent) form.append('user_agent', user_agent);
    form.append('botcheck', '');

    // Airline-style HTML email (sent via Resend if configured)
    const escapeHtml = (s) => String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
    const brandBlue = '#1e40af';
    const brandOrange = '#ea580c';
    const htmlRows = safeRows
      .map((r) => `
        <tr>
          <td style="padding:12px 16px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;color:#1e293b;font-size:14px;">${escapeHtml(r.label)}</td>
          <td style="padding:12px 16px;border:1px solid #e2e8f0;color:#334155;font-size:14px;">${escapeHtml(r.value)}</td>
        </tr>
      `)
      .join('');
    const html = `<!doctype html>
    <html>
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="color-scheme" content="light only"/>
        <title>${escapeHtml(subject)}</title>
      </head>
      <body style="margin:0;padding:24px;background:#f3f4f6;font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#0f172a;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(2, 6, 23, 0.06);border:1px solid #e5e7eb;">
          <div style="padding:20px;">
            <pre style="margin:0;white-space:pre-wrap;font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;font-size:14px;line-height:1.6;color:#0f172a;">${escapeHtml(messageText)}</pre>
            <div style="margin-top:16px;height:1px;background:#e5e7eb;"></div>
            <h3 style="margin:16px 0 8px;font-size:16px;line-height:1.4;color:#0f172a;">All Submitted Fields</h3>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <thead>
                <tr>
                  <th style="padding:12px 16px;border:1px solid #e2e8f0;background:#f1f5f9;text-align:left;color:#334155;">Label</th>
                  <th style="padding:12px 16px;border:1px solid #e2e8f0;background:#f1f5f9;text-align:left;color:#334155;">Value</th>
                </tr>
              </thead>
              <tbody>
                ${htmlRows}
              </tbody>
            </table>
          </div>
        </div>
      </body>
    </html>`;

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TO_EMAIL = process.env.ENQUIRY_EMAIL_TO;
    if (RESEND_API_KEY && TO_EMAIL) {
      try {
        const resend = new Resend(RESEND_API_KEY);
        const result = await resend.emails.send({
          from: 'Flight Desk India <no-reply@flightdeskindia.com>',
          to: [TO_EMAIL],
          subject,
          html,
          text: messageText,
          reply_to: reply_to || undefined,
        });
        if (result && result.id) {
          return res.json({ success: true, message: 'Submitted successfully', provider: 'resend', id: result.id });
        }
        // If result doesn't include id, continue to Web3Forms fallback
        console.warn('Resend send returned no id, falling back to Web3Forms.');
      } catch (e) {
        console.error('Resend send failed, falling back to Web3Forms:', e?.message || e);
      }
    }

    // Fallback: submit via Web3Forms (plain text message)
    const resp = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: form,
      headers: { Accept: 'application/json' },
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.success) {
      return res.status(resp.status || 500).json({ success: false, message: data?.message || 'Submission failed.' });
    }
    return res.json({ success: true, message: 'Submitted successfully', provider: 'web3forms', data });
  } catch (err) {
    console.error('Proxy submission error:', err);
    return res.status(500).json({ success: false, message: err?.message || 'Server error' });
  }
});

// Simple image proxy to serve external images that block hotlinking
app.get('/proxy-image', async (req, res) => {
  try {
    const url = String(req.query.url || '').trim();
    if (!url) return res.status(400).send('Missing url parameter');
    // Whitelist specific CDNs to prevent abuse (Freepik images, Pravatar avatars)
    const allowed = /^https?:\/\/((img\.freepik\.com)|(i\.pravatar\.cc))\//i.test(url);
    if (!allowed) return res.status(400).send('Unsupported host');

    const isFreepik = /img\.freepik\.com/i.test(url);
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36',
      'Accept': 'image/*,*/*;q=0.8',
      ...(isFreepik ? { Referer: 'https://www.freepik.com/' } : {}),
    };
    const resp = await fetch(url, { headers });
    if (!resp.ok) {
      return res.status(resp.status).send('Upstream fetch failed');
    }
    const contentType = resp.headers.get('content-type') || 'image/jpeg';
    res.set('Content-Type', contentType);
    res.set('Cache-Control', 'public, max-age=86400');
    // Explicitly allow cross-origin resource usage from the front-end on a different port
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');

    const arrayBuffer = await resp.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    return res.send(buf);
  } catch (err) {
    console.error('proxy-image error:', err);
    return res.status(500).send('Server error');
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Proxy server listening at http://localhost:${port}`);
});