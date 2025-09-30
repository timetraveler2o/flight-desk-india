
import React, { useState, useEffect } from 'react';
import { PackageDeal } from '../types';
import { ChevronLeft, ChevronRight, MapPin, Clock, GitBranch } from 'lucide-react';

interface PackageCardProps {
  deal: PackageDeal;
  onBook: (dealInfo: string) => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ deal, onBook }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % deal.images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [deal.images.length]);

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % deal.images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + deal.images.length) % deal.images.length);

  return (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="relative h-64 group">
        <div className="absolute inset-0 overflow-hidden">
          {deal.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${deal.destination} view ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-3xl font-extrabold">{deal.destination}</h3>
          <p className="font-medium">{deal.places[currentImageIndex]}</p>
        </div>
        <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronLeft size={20} />
        </button>
        <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="border-t-2 border-dashed border-gray-300 relative my-4">
            <div className="absolute -top-3 left-0 w-6 h-6 bg-gray-50 rounded-full"></div>
            <div className="absolute -top-3 right-0 w-6 h-6 bg-gray-50 rounded-full"></div>
        </div>
        
        <div className="flex justify-between items-center mb-4">
            <div>
                <p className="text-sm text-gray-500">From</p>
                <p className="text-lg font-bold text-gray-800">{deal.from}</p>
            </div>
             <PlaneIcon />
             <div>
                <p className="text-sm text-gray-500 text-right">Package</p>
                <p className="text-lg font-bold text-gray-800">{deal.destination}</p>
            </div>
        </div>
        
        <div className="flex justify-between text-gray-600 text-sm border-t border-gray-200 pt-4 mb-6">
          <div className="flex items-center space-x-2">
            <GitBranch size={16} className="text-brand-blue" />
            <span>{deal.distance}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-brand-blue" />
            <span>{deal.time}</span>
          </div>
        </div>
        
        <div className="mt-auto flex justify-between items-center">
             <div>
                <p className="text-sm text-gray-700">Starting at</p>
                <p className="text-2xl font-extrabold text-brand-blue-dark">{deal.price}</p>
            </div>
            <button onClick={() => onBook(`${deal.destination} Package`)} className="bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                Book Now
            </button>
        </div>

      </div>
    </div>
  );
};

const PlaneIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-brand-blue">
        <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" fill="currentColor"/>
    </svg>
)

export default React.memo(PackageCard);
