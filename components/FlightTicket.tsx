
import React from 'react';
import { FlightRoute } from '../types';
import { Plane, Clock, GitBranch } from 'lucide-react';

interface FlightTicketProps {
  route: FlightRoute;
  onBook: (dealInfo: string) => void;
}

const FlightTicket: React.FC<FlightTicketProps> = ({ route, onBook }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col md:flex-row overflow-hidden my-4 border border-gray-100">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-3">
            <img src={route.fromImg} alt={`${route.from} flag`} className="w-8 h-8 object-contain rounded-full shadow-md"/>
            <span className="text-xl font-bold text-gray-800">{route.from}</span>
          </div>
          <div className="flex flex-col items-center text-gray-500">
            <Plane size={24} />
            <div className="w-24 h-px bg-gray-300 my-1"></div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xl font-bold text-gray-800">{route.to}</span>
            <img src={route.toImg} alt={`${route.to} flag`} className="w-8 h-8 object-contain rounded-full shadow-md"/>
          </div>
        </div>
        <div className="flex justify-between text-gray-600 text-sm border-t border-gray-200 pt-4">
          <div className="flex items-center space-x-2">
            <GitBranch size={16} className="text-brand-blue" />
            <span>{route.distance}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-brand-blue" />
            <span>{route.time}</span>
          </div>
        </div>
      </div>
      <div className="bg-brand-blue-light/10 md:border-l-2 md:border-dashed md:border-gray-300 flex flex-col items-center justify-center p-6 md:w-48">
          <p className="text-sm text-gray-700">Starting from</p>
          <p className="text-3xl font-extrabold text-brand-blue-dark mb-3">{route.price}</p>
          <button 
            onClick={() => onBook(`${route.from} to ${route.to}`)}
            className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-2 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
            Call Now
          </button>
      </div>
    </div>
  );
};

export default FlightTicket;
