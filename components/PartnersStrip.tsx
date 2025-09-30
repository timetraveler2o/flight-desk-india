import React from 'react';
import { PARTNER_LOGOS } from '../constants';

const PartnersStrip: React.FC = () => {
  return (
    <section className="bg-blue-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-blue-dark">Our Partners</h2>
          <p className="text-gray-600 mt-2">We work with the most trusted names in the industry.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-items-center">
          {PARTNER_LOGOS.map((p) => (
            <div key={p.name} className="w-28 sm:w-32 lg:w-36 h-12 sm:h-14 flex items-center justify-center">
              <img
                src={p.logo}
                alt={p.name}
                className="max-h-full max-w-full object-contain cursor-pointer transition-transform duration-300 ease-out hover:scale-110 hover:brightness-110 hover:saturate-150 active:scale-95"
                loading="lazy"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  e.currentTarget.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='144' height='48'><rect width='100%' height='100%' rx='8' fill='%23f3f4f6'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%231e3a8a'>${encodeURIComponent(p.name)}</text></svg>`;
                  e.currentTarget.onerror = null;
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersStrip;