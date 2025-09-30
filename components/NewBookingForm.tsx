import React, { useState } from 'react';
import { Plane, Calendar, Mail, User, Phone, ArrowLeftRight } from 'lucide-react';
import AirportAutocomplete from './AirportAutocomplete';

const NewBookingForm: React.FC = () => {
  type Airport = { iata_code: string; name: string; city?: string; country: string; iso?: string; continent?: string };
  
  const [fromAirport, setFromAirport] = useState<Airport | null>(null);
  const [toAirport, setToAirport] = useState<Airport | null>(null);
  const [tripType, setTripType] = useState<'return' | 'oneway'>('return');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSwapAirports = () => {
    const temp = fromAirport;
    setFromAirport(toAirport);
    setToAirport(temp);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false);
      alert('Enquiry submitted successfully!');
    }, 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Book Your Flight</h2>
          </div>
          
          {/* Trip Type Toggle */}
          <div className="flex bg-white/20 rounded-full p-1">
            <button
              type="button"
              onClick={() => setTripType('return')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                tripType === 'return'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Return
            </button>
            <button
              type="button"
              onClick={() => setTripType('oneway')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                tripType === 'oneway'
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              One-way
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        {/* Main Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* From Field */}
          <div className="lg:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" />
              From
            </label>
            <div className="relative">
              <AirportAutocomplete
                onSelect={setFromAirport}
                placeholder="From"
                icon={<User className="w-4 h-4 text-gray-400" />}
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="lg:col-span-1 flex items-end justify-center">
            <button
              type="button"
              onClick={handleSwapAirports}
              className="h-12 w-12 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center justify-center transition-colors"
            >
              <ArrowLeftRight className="w-5 h-5" />
            </button>
          </div>

          {/* To Field */}
          <div className="lg:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" />
              To
            </label>
            <div className="relative">
              <AirportAutocomplete
                onSelect={setToAirport}
                placeholder="To"
                icon={<User className="w-4 h-4 text-gray-400" />}
              />
            </div>
          </div>

          {/* Departure Date */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Departure
            </label>
            <div className="relative">
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full h-12 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="dd-mm-yyyy"
              />
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Return Date */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Return
            </label>
            <div className="relative">
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                disabled={tripType === 'oneway'}
                className={`w-full h-12 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  tripType === 'oneway' ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
                placeholder="dd-mm-yyyy"
              />
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Search Button */}
          <div className="lg:col-span-1 flex items-end">
            <button
              type="button"
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="border-t pt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 inline mr-1" />
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Email Address"
                  required
                />
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Full Name"
                  required
                />
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="w-4 h-4 inline mr-1" />
                P.No
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="phone number"
                  required
                />
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Enquire Button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-12 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? 'Submitting...' : 'Enquire'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default NewBookingForm;