import React from 'react';
import { Flight, Airport } from '../types';

interface SearchResultsProps {
  flights: Flight[];
  from: Airport;
  to: Airport;
}

const SearchResults: React.FC<SearchResultsProps> = ({ flights, from, to }) => {
  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Available Flights: {from.city} to {to.city}
      </h2>
      <div className="space-y-4">
        {flights.map((flight, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-md border flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="text-xl font-bold text-red-600">{flight.airline}</div>
              <div className="text-sm text-gray-500">{flight.flightNumber}</div>
            </div>
            <div className="flex-grow flex items-center justify-center gap-4 text-center mx-4">
                <div>
                    <div className="text-xl font-semibold">{flight.departure.time}</div>
                    <div className="text-gray-600">{flight.departure.airport}</div>
                </div>
                <div className="flex flex-col items-center">
                    <div className="text-sm text-gray-500">{flight.duration}</div>
                    <div className="w-24 h-px bg-gray-300 my-1"></div>
                    <div className="text-xs text-gray-500">Non-stop</div>
                </div>
                <div>
                    <div className="text-xl font-semibold">{flight.arrival.time}</div>
                    <div className="text-gray-600">{flight.arrival.airport}</div>
                </div>
            </div>
            <div className="text-2xl font-bold text-gray-800 self-center">
              ${flight.price.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
