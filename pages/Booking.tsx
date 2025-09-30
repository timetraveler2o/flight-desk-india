import React, { useState } from 'react';
import { Plane, Calendar, Mail, User, Phone } from 'lucide-react';

const Booking: React.FC = () => {
  const [tripType, setTripType] = useState<'round' | 'oneway'>('round');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Your Perfect Flight</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Discover amazing deals and book your next adventure with confidence
          </p>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-gray-200">
          
          {/* Trip Type Toggle */}
          <div className="flex items-center justify-center mb-8">
            <div className="bg-gray-100 p-1 rounded-full shadow-inner">
              {[
                { key: 'round', label: 'Return', icon: '↔️' },
                { key: 'oneway', label: 'One-way', icon: '→' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setTripType(opt.key as any)}
                  className={`px-8 py-3 text-sm font-semibold transition-all duration-300 rounded-full flex items-center gap-2 ${
                    tripType === opt.key 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105' 
                      : 'text-gray-700 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <span className="text-lg">{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Form Section */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 shadow-inner mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              {/* From Field */}
              <div className="lg:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Plane size={16} className="text-blue-600" />
                  From
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Plane size={18} />
                  </span>
                  <input
                    type="text"
                    placeholder="Departure City"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm text-gray-700 bg-white hover:border-gray-400"
                  />
                </div>
              </div>

              {/* Swap Button */}
              <div className="lg:col-span-1 flex justify-center">
                <button
                  type="button"
                  className="p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
                  title="Swap airports"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 16L17 16M17 16L13 12M17 16L13 20M17 8L7 8M7 8L11 4M7 8L11 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* To Field */}
              <div className="lg:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Plane size={16} className="rotate-90 text-green-600" />
                  To
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Plane size={18} className="rotate-90" />
                  </span>
                  <input
                    type="text"
                    placeholder="Destination City"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm text-gray-700 bg-white hover:border-gray-400"
                  />
                </div>
              </div>

              {/* Departure Date */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Calendar size={16} className="text-purple-600" />
                  Departure
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Calendar size={18} />
                  </span>
                  <input
                    type="date"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm text-gray-700 bg-white hover:border-gray-400"
                  />
                </div>
              </div>

              {/* Return Date - Only for Round Trip */}
              {tripType === 'round' && (
                <div className="lg:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar size={16} className="text-orange-600" />
                    Return
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <Calendar size={18} />
                    </span>
                    <input
                      type="date"
                      className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm text-gray-700 bg-white hover:border-gray-400"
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
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                    <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Contact Information Section */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 shadow-inner mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Contact Information</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <User size={16} className="text-green-600" />
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm bg-white hover:border-gray-400"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={16} className="text-red-600" />
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm bg-white hover:border-gray-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-3 mx-auto"
            >
              <Plane size={20} />
              Book Now
            </button>
          </div>
        </div>

        {/* Thomalex Widget */}
        <div className="mt-8">
          <div 
            id="thomalex-widget"
            data-widget={(import.meta as any).env?.VITE_THOMALEX_WIDGET_URL ?? 'https://explorewisely.resvoyage.com/widget/index?widgetId=229fc4d2-6164-499b-b0f5-124524cbf7af&lang=en'}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
            style={{ height: '600px' }}
          ></div>
          <script src="https://explorewisely.resvoyage.com/scripts/thomalex-integration.js"></script>
        </div>
      </section>
    </div>
  );
};

export default Booking;