import React, { useState, useMemo } from 'react';
import { Airport } from '../types';

interface LocationSelectorProps {
  airports: Airport[];
  onSelect: (airport: Airport) => void;
  title: string;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ airports, onSelect, title }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAirports = useMemo(() => {
    if (!searchTerm) return airports;
    const lowercasedTerm = searchTerm.toLowerCase();
    return airports.filter(airport =>
      airport.city.toLowerCase().includes(lowercasedTerm) ||
      airport.name.toLowerCase().includes(lowercasedTerm) ||
      airport.code.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, airports]);

  return (
    <div>
      <h3 className="text-lg font-bold mb-4 sr-only">{title}</h3>
      <input
        type="text"
        placeholder="Search by city, airport, or code"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
      />
      <ul className="space-y-2">
        {filteredAirports.map(airport => (
          <li key={airport.code}>
            <button
              onClick={() => onSelect(airport)}
              className="w-full text-left p-3 hover:bg-red-50 rounded-lg transition-colors"
            >
              <p className="font-semibold text-gray-800">{airport.city} ({airport.code})</p>
              <p className="text-sm text-gray-500">{airport.name}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LocationSelector;
