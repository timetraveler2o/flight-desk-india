import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

const ContactDropdown: React.FC = () => {
  const [open, setOpen] = useState(false);

  const items = [
    { label: 'Toll Free (US)', number: '+1 888 217 2872', tel: '+18882172872', flag: '🇺🇸' },
    { label: 'USA', number: '+1 3232 845 558', tel: '+13232845558', flag: '🇺🇸' },
    { label: 'India', number: '+91 79863 19193', tel: '+917986319193', flag: '🇮🇳' },
  ];

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        className="inline-flex items-center gap-2 bg-white text-brand-blue-dark font-semibold py-3 px-4 rounded-lg shadow border border-gray-200 hover:bg-gray-50"
        onClick={() => setOpen((v) => !v)}
      >
        <Phone size={18} />
        Contacts
        <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-64 origin-top-right bg-white border border-gray-200 rounded-lg shadow-xl">
          <div className="py-2">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500">Toll Free & Regional Numbers</div>
            {items.map((it) => (
              <a
                key={it.tel}
                href={`tel:${it.tel}`}
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-gray-800"
              >
                <span className="text-xl" aria-hidden>{it.flag}</span>
                <div className="leading-tight">
                  <div className="font-semibold">{it.label}</div>
                  <div className="text-sm text-gray-600">{it.number}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactDropdown;