
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FlightDeal } from '../types';
import { ArrowRight, Phone, Clock, Plane, DollarSign } from 'lucide-react';

const DealCard: React.FC<{ deal: FlightDeal; onBook?: (dealInfo: string) => void }> = ({ deal, onBook }) => {
    const navigate = useNavigate();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [imageError, setImageError] = useState(false);
    
    // Get images array or fallback to single image
    const images = deal.images && deal.images.length > 0 ? deal.images : [deal.image];
    
    // Auto-rotate images every 3 seconds
    useEffect(() => {
        if (images.length > 1) {
            const interval = setInterval(() => {
                setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
            }, 3000);
            
            return () => clearInterval(interval);
        }
    }, [images.length]);
    
    // Handle image error with fallback
    const handleImageError = () => {
        setImageError(true);
    };
    
    const getCurrentImage = () => {
        if (imageError) {
            return 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop&crop=center&q=80';
        }
        return images[currentImageIndex];
    };

    return (
        <div className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group border border-gray-100 bg-white">
            <a href="#/flights" aria-label={`View ${deal.from} to ${deal.to} deals`} className="block" onClick={(e) => { e.preventDefault(); navigate('/flights'); }}>
              <div className="relative w-full h-48 sm:h-56 overflow-hidden">
                <img 
                  src={getCurrentImage()} 
                  alt={`${deal.from} to ${deal.to}`} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-500" 
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer" 
                  crossOrigin="anonymous"
                  onError={handleImageError}
                />
                {/* Image indicators */}
                {images.length > 1 && (
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                    {images.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </a>
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                Save {deal.discount}
            </div>
            
            {/* Content Section */}
            <div className="p-6">
                {/* Route Header */}
                <div className="mb-4">
                    <h2 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
                        {deal.from} 
                        <ArrowRight size={20} className="mx-2 text-brand-orange" />
                        {deal.to}
                    </h2>
                    {deal.airline && (
                        <p className="text-sm text-gray-600 flex items-center">
                            <Plane size={16} className="mr-1" />
                            {deal.airline}
                        </p>
                    )}
                </div>

                {/* Price Section */}
                {deal.price && (
                    <div className="mb-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-2xl font-bold text-green-600">{deal.price}</div>
                                {deal.originalPrice && (
                                    <div className="text-sm text-gray-500">
                                        <span className="line-through">{deal.originalPrice}</span>
                                        {deal.savings && (
                                            <span className="ml-2 text-green-600 font-semibold">Save {deal.savings}</span>
                                        )}
                                    </div>
                                )}
                            </div>
                            <DollarSign size={24} className="text-green-600" />
                        </div>
                    </div>
                )}

                {/* Flight Details */}
                <div className="mb-4 space-y-2">
                    {deal.duration && (
                        <div className="flex items-center text-sm text-gray-600">
                            <Clock size={16} className="mr-2" />
                            <span>{deal.duration}</span>
                            {deal.stops && (
                                <span className="ml-4 px-2 py-1 bg-gray-100 rounded text-xs">{deal.stops}</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <div className="flex gap-2">
                        <a 
                            href="#/flights" 
                            onClick={(e) => { e.preventDefault(); navigate('/flights'); }}
                            className="flex-1 inline-flex items-center justify-center font-semibold text-brand-blue hover:text-brand-orange transition-colors duration-300 py-2 px-3 border border-brand-blue rounded-lg hover:border-brand-orange"
                        >
                            View Details
                        </a>
                        <a 
                            href="#/great-deals" 
                            onClick={(e) => { e.preventDefault(); navigate('/great-deals'); }}
                            className="flex-1 inline-flex items-center justify-center font-semibold text-gray-600 hover:text-brand-orange transition-colors duration-300 py-2 px-3 border border-gray-300 rounded-lg hover:border-brand-orange"
                        >
                            More Deals
                        </a>
                    </div>
                    
                    <div className="flex gap-2">
                        {onBook ? (
                            <button
                                onClick={() => onBook(`${deal.from} to ${deal.to}`)}
                                className="flex-1 inline-flex items-center justify-center bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                            >
                                Book Now <ArrowRight size={18} className="ml-2" />
                            </button>
                        ) : (
                            <button
                                onClick={() => { navigate('/flights'); }}
                                className="flex-1 inline-flex items-center justify-center bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                            >
                                Book Now <ArrowRight size={18} className="ml-2" />
                            </button>
                        )}
                        <button
                            onClick={() => { window.location.href = 'tel:+13232845558'; }}
                            className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                            title="Call Now"
                        >
                            <Phone size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(DealCard);
