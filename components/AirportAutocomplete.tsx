import React, { useEffect, useMemo, useRef, useState } from 'react';
import sampleAirports from '../data/airports-sample.json';

type Airport = {
  iata_code: string;
  name: string;
  city?: string;
  country: string;
  iso?: string;
  continent?: string;
};

const normalize = (s: string) => s.toLowerCase().trim();

const AirportAutocomplete: React.FC<{
  placeholder?: string;
  onSelect: (airport: Airport) => void;
  icon?: React.ReactNode;
}> = ({ placeholder = 'Enter airport, city or code', onSelect, icon }) => {
  const [query, setQuery] = useState('');
  const [airports, setAirports] = useState<Airport[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Basic CSV parser that supports quoted fields and commas/newlines inside quotes
  const parseCsv = (text: string): string[][] => {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (char === '"' && next === '"') { // escaped quote
          field += '"';
          i++;
        } else if (char === '"') {
          inQuotes = false;
        } else {
          field += char;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
        } else if (char === ',') {
          row.push(field);
          field = '';
        } else if (char === '\n') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
        } else if (char === '\r') {
          // ignore CR; handle CRLF by skipping
        } else {
          field += char;
        }
      }
    }
    // push last field/row if present
    if (field.length > 0 || inQuotes || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  };

  const indexByHeader = (headers: string[], name: string) => headers.findIndex((h) => h.trim().replace(/^"|"$/g, '') === name);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (airports.length) return;
      setLoading(true);
      try {
        // Prefer CSV assets from the project; fall back to sample JSON
        const airportsCsvUrl = new URL('../airports.csv', import.meta.url).href;
        const countriesCsvUrl = new URL('../countries.csv', import.meta.url).href;

        const [airportsResp, countriesResp] = await Promise.all([
          fetch(airportsCsvUrl),
          fetch(countriesCsvUrl),
        ]);

        if (!airportsResp.ok || !countriesResp.ok) throw new Error('CSV fetch failed');

        const [airportsCsv, countriesCsv] = await Promise.all([
          airportsResp.text(),
          countriesResp.text(),
        ]);

        // Parse countries mapping code -> name
        const countryRows = parseCsv(countriesCsv);
        const countryHeaders = countryRows[0] || [];
        const idxCode = indexByHeader(countryHeaders, 'code');
        const idxName = indexByHeader(countryHeaders, 'name');
        const countriesMap: Record<string, string> = {};
        for (let i = 1; i < countryRows.length; i++) {
          const r = countryRows[i];
          const code = (r[idxCode] || '').replace(/^"|"$/g, '');
          const name = (r[idxName] || '').replace(/^"|"$/g, '');
          if (code) countriesMap[code] = name || code;
        }

        // Parse airports; filter by IATA code and useful types
        const airportRows = parseCsv(airportsCsv);
        const headers = airportRows[0] || [];
        const idxType = indexByHeader(headers, 'type');
        const idxNameA = indexByHeader(headers, 'name');
        const idxIata = indexByHeader(headers, 'iata_code');
        const idxCity = indexByHeader(headers, 'municipality');
        const idxIso = indexByHeader(headers, 'iso_country');
        const idxContinent = indexByHeader(headers, 'continent');

        const allowedTypes = new Set(['large_airport', 'medium_airport']);
        const parsed: Airport[] = [];
        for (let i = 1; i < airportRows.length; i++) {
          const r = airportRows[i];
          const type = (r[idxType] || '').replace(/^"|"$/g, '');
          const iata = (r[idxIata] || '').replace(/^"|"$/g, '');
          if (!allowedTypes.has(type) || !iata) continue;
          const name = (r[idxNameA] || '').replace(/^"|"$/g, '');
          const city = (r[idxCity] || '').replace(/^"|"$/g, '');
          const iso = (r[idxIso] || '').replace(/^"|"$/g, '');
          const continent = (r[idxContinent] || '').replace(/^"|"$/g, '');
          const countryName = countriesMap[iso] || iso || '';
          parsed.push({ iata_code: iata, name, city, country: countryName, iso, continent });
        }

        // If parsing produced some results, use them; otherwise fallback
        if (!cancelled) setAirports(parsed.length ? parsed : (sampleAirports as Airport[]));
      } catch {
        setAirports(sampleAirports as Airport[]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [airports.length]);

  const suggestions = useMemo(() => {
    const q = normalize(query);
    if (!q) return [] as Airport[];
    const filtered = airports.filter((a) => {
      const fields = [a.iata_code, a.name, a.city, a.country, a.continent].filter(Boolean).map(String);
      return fields.some((f) => normalize(f).includes(q));
    });
    return filtered.slice(0, 10);
  }, [airports, query]);

  return (
    <div className="relative" ref={containerRef}>
      {icon && (
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">{icon}</span>
      )}
      <input
        type="text"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue-light focus:border-transparent transition text-black placeholder-black"
      />
      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-auto">
          {loading && <div className="p-3 text-gray-500">Loading airports…</div>}
          {!loading && suggestions.length === 0 && (
            <div className="p-3 text-gray-500">No matches</div>
          )}
          {!loading && suggestions.map((a) => (
            <button
              key={`${a.iata_code}-${a.name}`}
              type="button"
              onClick={() => { onSelect(a); setQuery(`${a.iata_code} — ${a.name}, ${a.country}`); setOpen(false); }}
              className="w-full text-left px-3 py-2 hover:bg-brand-orange-light/30"
            >
              <span className="font-semibold text-gray-900">{a.iata_code}</span>
              <span className="text-gray-700"> — {a.name}</span>
              <span className="text-gray-500">, {a.country}{a.continent ? ` · ${a.continent}` : ''}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AirportAutocomplete;