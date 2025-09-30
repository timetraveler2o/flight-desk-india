import React, { useState } from 'react';
import { Plane, Calendar, Mail, User, Phone } from 'lucide-react';
import AirportAutocomplete from './AirportAutocomplete';

const BookingForm: React.FC<{ isEnquiry?: boolean }> = ({ isEnquiry = false }) => {
  // Show the Thomalex widget by default for non-enquiry forms
  const [showWidget] = useState(!isEnquiry);
  type Airport = { iata_code: string; name: string; city?: string; country: string; iso?: string; continent?: string };
  const [fromAirport, setFromAirport] = useState<Airport | null>(null);
  const [toAirport, setToAirport] = useState<Airport | null>(null);
  const [result, setResult] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);
  const [tripType, setTripType] = useState<'oneway' | 'round' | 'multi'>('round');
  const [segments, setSegments] = useState<Array<{ from: Airport | null; to: Airport | null }>>([
    { from: null, to: null },
    { from: null, to: null },
  ]);
  const [adults, setAdults] = useState<number>(1);
  const [children, setChildren] = useState<number>(0);
  const [infants, setInfants] = useState<number>(0);
  const [cabinClass, setCabinClass] = useState<'economy' | 'premium' | 'business' | 'first'>('economy');
  const [previewRows, setPreviewRows] = useState<Array<{ label: string; value: string }>>([]);

  const accessKey = (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY;

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setResult('Sending…');
    // Capture the form element BEFORE any awaits to avoid synthetic event nulling
    const formEl = event.currentTarget as HTMLFormElement;
    const formData = new FormData(formEl);

    // Validate inputs before submitting
    const errors: string[] = [];
    const allowedCabins = new Set(['economy', 'premium', 'business', 'first']);
    const depStr = String(formData.get('departure') || '');
    const retStr = String(formData.get('return') || '');
    const depDate = depStr ? new Date(depStr) : null;
    const retDate = retStr ? new Date(retStr) : null;

    if (tripType !== 'multi') {
      if (!fromAirport) errors.push('Please select a valid origin airport.');
      if (!toAirport) errors.push('Please select a valid destination airport.');
    } else {
      const completeSegs = segments.filter((s) => s.from && s.to);
      if (completeSegs.length < 2) {
        errors.push('Please add at least two complete multi-city segments.');
      }
    }

    if (!depDate) errors.push('Please choose a departure date.');
    if (tripType === 'round') {
      if (!retDate) {
        errors.push('Please choose a return date for round trip.');
      } else if (depDate && retDate && retDate < depDate) {
        errors.push('Return date must be on or after the departure date.');
      }
    }

    if (adults < 1) errors.push('At least one adult passenger is required.');
    if (infants < 0 || children < 0) errors.push('Passenger counts cannot be negative.');
    if (infants > adults) errors.push('Infants cannot exceed number of adults.');
    const totalPax = adults + children + infants;
    if (totalPax > 9) errors.push('Maximum 9 passengers allowed in one enquiry.');
    if (!allowedCabins.has(cabinClass)) errors.push('Please select a valid cabin class.');

    if (errors.length) {
      setResult('Please fix the following issues:\n- ' + errors.join('\n- '));
      setSending(false);
      return;
    }

    // Using backend proxy for submission; client-side access key is optional now

    const departure = String(formData.get('departure') || '');
    const ret = String(formData.get('return') || '');
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const phone = String(formData.get('phone') || '');
    // Set sender details for better email headers
    if (name) formData.append('from_name', name);
    if (email) formData.append('reply_to', email);

    // Build a systematic, ordered set of rows for email and on-page preview
    const rows: Array<{ label: string; value: string }> = [];
    const cabinLabel = (
      cabinClass === 'economy' ? 'Economy' :
      cabinClass === 'premium' ? 'Premium Economy' :
      cabinClass === 'business' ? 'Business' : 'First Class'
    );
    rows.push({ label: 'Trip Type', value: tripType === 'oneway' ? 'One Way' : tripType === 'round' ? 'Round Trip' : 'Multi-city' });
    if (tripType !== 'multi') {
      rows.push({ label: 'From', value: fromAirport ? `${fromAirport.iata_code} — ${fromAirport.name}${fromAirport.city ? `, ${fromAirport.city}` : ''}, ${fromAirport.country}` : 'N/A' });
      rows.push({ label: 'To', value: toAirport ? `${toAirport.iata_code} — ${toAirport.name}${toAirport.city ? `, ${toAirport.city}` : ''}, ${toAirport.country}` : 'N/A' });
    } else {
      const segs = segments.filter((s) => s.from && s.to);
      segs.forEach((s, idx) => {
        rows.push({ label: `Segment ${idx + 1} From`, value: `${s.from!.iata_code} — ${s.from!.name}${s.from!.city ? `, ${s.from!.city}` : ''}, ${s.from!.country}` });
        rows.push({ label: `Segment ${idx + 1} To`, value: `${s.to!.iata_code} — ${s.to!.name}${s.to!.city ? `, ${s.to!.city}` : ''}, ${s.to!.country}` });
      });
    }
    rows.push({ label: 'Departure', value: departure || 'N/A' });
    if (tripType === 'round') rows.push({ label: 'Return', value: ret || 'N/A' });
    rows.push({ label: 'Name', value: name || 'N/A' });
    rows.push({ label: 'Email', value: email || 'N/A' });
    rows.push({ label: 'Phone', value: phone || 'N/A' });
    rows.push({ label: 'Adults', value: String(adults) });
    rows.push({ label: 'Children', value: String(children) });
    rows.push({ label: 'Infants', value: String(infants) });
    rows.push({ label: 'Cabin Class', value: cabinLabel });

    // Update preview for on-page confirmation
    setPreviewRows(rows);

    // Append rows to formData with numeric prefixes to enforce order in emails
    let order = 1;
    const add = (label: string, value: string) => {
      const key = `${String(order).padStart(2, '0')} ${label}`;
      formData.append(key, value);
      order += 1;
    };
    rows.forEach((r) => add(r.label, r.value));

    // Include a plain-text message field to reduce spam flagging and improve compatibility
    const messageText = rows.map((r) => `${r.label}: ${r.value}`).join('\n');
    formData.append('message', messageText);

    // Provide extra context that helps reduce spam detection
    if (email) formData.append('from_email', email);
    try {
      if (typeof window !== 'undefined') formData.append('page_url', window.location.href);
      if (typeof navigator !== 'undefined') formData.append('user_agent', navigator.userAgent);
    } catch {}
    // Explicit honeypot field expected by Web3Forms (must remain empty)
    formData.append('botcheck', '');

    try {
      const payload = {
        rows,
        from_name: name,
        reply_to: email,
        page_url: typeof window !== 'undefined' ? window.location.href : '',
        user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      };
      const response = await fetch('/api/send-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setResult('Form submitted successfully. We will contact you shortly.');
        // Use the captured form element to safely reset after async work
        try { formEl?.reset(); } catch {}
        // Reset local state selections as well
        setFromAirport(null);
        setToAirport(null);
        setTripType('round');
        setSegments([{ from: null, to: null }, { from: null, to: null }]);
        setAdults(1);
        setChildren(0);
        setInfants(0);
        setCabinClass('economy');
      } else {
        setResult(data.message || `Submission failed (status ${response.status}). Please try again.`);
      }
    } catch (err) {
      console.error('Web3Forms submission error:', err);
      setResult(`Network error: ${err instanceof Error ? err.message : 'Unknown error'}. Please check connectivity and try again.`);
    } finally {
      setSending(false);
    }
  };

  const InputField: React.FC<{ icon: React.ReactNode; placeholder: string; type?: string; name: string; pattern?: string; inputMode?: string }> = ({
    icon,
    placeholder,
    type = 'text',
    name,
    pattern,
    inputMode,
  }) => (
    <div className="relative flex-1 min-w-[200px]">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">{icon}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue-light focus:border-transparent transition text-black placeholder-black"
        pattern={pattern}
        inputMode={inputMode as any}
        required
      />
    </div>
  );

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-gray-800 mb-1">Enquire Now</h2>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">Book Your Flight</h3>
        <p className="text-sm text-gray-600">Find the best deals for your next journey</p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>

        {/* Trip Type Toggle - Compact Design */}
        <div className="flex items-center justify-center mb-4">
          <div className="bg-gray-100 p-1 rounded-full flex">
            <button
              type="button"
              onClick={() => setTripType('round')}
              className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-l-full flex items-center gap-1 ${
                tripType === 'round' 
                  ? 'bg-green-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>↔️</span>
              Return
            </button>
            <button
              type="button"
              onClick={() => setTripType('oneway')}
              className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-r-full flex items-center gap-1 ${
                tripType === 'oneway' 
                  ? 'bg-green-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>→</span>
              One-way
            </button>
          </div>
        </div>

        {/* Main Form Section - Horizontal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end mb-4">
          {/* From Field */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Plane size={16} />
              </span>
              <AirportAutocomplete
                placeholder="Departure City"
                icon={null}
                onSelect={(a) => setFromAirport(a)}
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="lg:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={() => {
                const temp = fromAirport;
                setFromAirport(toAirport);
                setToAirport(temp);
              }}
              className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
              title="Swap airports"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 16L17 16M17 16L13 12M17 16L13 20M17 8L7 8M7 8L11 4M7 8L11 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* To Field */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Plane size={16} className="rotate-90" />
              </span>
              <AirportAutocomplete
                placeholder="Destination City"
                icon={null}
                onSelect={(a) => setToAirport(a)}
              />
            </div>
          </div>

          {/* Departure Date */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Departure</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Calendar size={16} />
              </span>
              <input 
                type="date" 
                name="departure" 
                required 
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="dd-mm-yyyy"
              />
            </div>
          </div>

          {/* Return Date - Only for Round Trip */}
          {tripType === 'round' && (
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Return</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Calendar size={16} />
                </span>
                <input 
                  type="date" 
                  name="return" 
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  placeholder="dd-mm-yyyy"
                />
              </div>
            </div>
          )}

          {/* Spacer for one-way trips */}
          {tripType === 'oneway' && <div className="lg:col-span-2"></div>}

          {/* Search Button */}
          <div className="lg:col-span-1">
            <button
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors flex items-center justify-center gap-1"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Search
            </button>
          </div>
        </div>

        {/* Contact Information Section - Horizontal Layout */}
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3 text-center">Contact Information</h4>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 items-end">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <User size={16} />
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PNo</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Phone size={16} />
                </span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="phone number"
                  required
                  pattern="^[0-9+\-\s]{7,15}$"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Enquire Button */}
            <div>
              {isEnquiry && (
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={sending}
                >
                  {sending ? 'Sending...' : 'Enquire'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Hidden fields and other form elements */}
        <input type="hidden" name="from" value={fromAirport ? `${fromAirport.iata_code} — ${fromAirport.name}, ${fromAirport.country}` : ''} />
        <input type="hidden" name="to" value={toAirport ? `${toAirport.iata_code} — ${toAirport.name}, ${toAirport.country}` : ''} />
        <input type="hidden" name="cabin" value={cabinClass} />
        <input type="hidden" name="adults" value={adults} />
        <input type="hidden" name="children" value={children} />
        <input type="hidden" name="infants" value={infants} />


        {/* Confirmation Summary - Compact */}
        {(fromAirport || toAirport) && (
          <div className="text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-2 mt-2">
            <div className="flex flex-wrap gap-4">
              {fromAirport && (
                <span><strong>From:</strong> {fromAirport.iata_code} — {fromAirport.name}</span>
              )}
              {toAirport && (
                <span><strong>To:</strong> {toAirport.iata_code} — {toAirport.name}</span>
              )}
            </div>
          </div>
        )}

        {/* Result Message */}
        {result && (
          <div className={`text-center p-4 rounded-xl border ${
            result.includes('successfully') 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center justify-center gap-2">
              {result.includes('successfully') ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              )}
              <span className="font-medium">{result}</span>
            </div>
          </div>
        )}

        {/* Preview Summary - Enhanced */}
        {previewRows.length > 0 && (
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 shadow-inner">
            <div className="flex items-center justify-center gap-2 mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h4 className="text-lg font-semibold text-gray-800">Enquiry Summary</h4>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {previewRows.map((row, idx) => (
                  <div key={idx} className={`p-4 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border-b border-gray-200 last:border-b-0`}>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">{row.label}:</span>
                      <span className="text-sm text-gray-900 font-semibold ml-2 text-right">{row.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </form>

      {showWidget && (
        <div className="mt-6">
          <div
            id="thomalex-widget"
            data-widget={
              (import.meta as any).env?.VITE_THOMALEX_WIDGET_URL ??
              'https://explorewisely.resvoyage.com/widget/index?widgetId=229fc4d2-6164-499b-b0f5-124524cbf7af&lang=en'
            }
            style={{ height: '600px' }}
          ></div>
          <script src="https://explorewisely.resvoyage.com/scripts/thomalex-integration.js"></script>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
