import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plane, MapPin, Calendar, Users, Phone, Mail, Clock, Star, Shield, Award, Headphones } from 'lucide-react';
import { getImageUrl } from '../images';

interface FlightRoute {
  from: string;
  to: string;
  price: string;
  duration: string;
  stops: string;
  image: string;
}

interface Destination {
  city: string;
  image: string;
  description: string;
  routes: FlightRoute[];
}

const IndiaToUSA: React.FC = () => {
  const destinations: Destination[] = [
    {
      city: 'New York',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop&auto=format',
      description: 'The city that never sleeps - iconic skyline and endless opportunities',
      routes: [
        { from: 'Delhi', to: 'New York', price: '$899*', duration: '15h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format' },
        { from: 'Mumbai', to: 'New York', price: '$799*', duration: '16h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Bangalore', to: 'New York', price: '$999*', duration: '17h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chennai', to: 'New York', price: '$1099*', duration: '18h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format' },
        { from: 'Hyderabad', to: 'New York', price: '$1199*', duration: '18h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kolkata', to: 'New York', price: '$999*', duration: '19h 15m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format' },
        { from: 'Pune', to: 'New York', price: '$1299*', duration: '19h 45m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kochi', to: 'New York', price: '$1399*', duration: '20h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Los Angeles',
      image: 'https://images.unsplash.com/photo-1544913974-5ad2d1ecc4d4?w=400&h=250&fit=crop&auto=format',
      description: 'City of Angels - Hollywood glamour and Pacific coast beauty',
      routes: [
        { from: 'Delhi', to: 'Los Angeles', price: '$799*', duration: '17h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format' },
        { from: 'Mumbai', to: 'Los Angeles', price: '$899*', duration: '18h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Bangalore', to: 'Los Angeles', price: '$799*', duration: '19h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chennai', to: 'Los Angeles', price: '$999*', duration: '20h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format' },
        { from: 'Hyderabad', to: 'Los Angeles', price: '$1099*', duration: '20h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kolkata', to: 'Los Angeles', price: '$1199*', duration: '21h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format' },
        { from: 'Pune', to: 'Los Angeles', price: '$1299*', duration: '21h 45m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kochi', to: 'Los Angeles', price: '$1399*', duration: '22h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Chicago',
      image: 'https://images.unsplash.com/photo-1494522358652-f30e61a5de1b?w=400&h=250&fit=crop&auto=format',
      description: 'The Windy City - architectural marvels and deep-dish pizza',
      routes: [
        { from: 'Delhi', to: 'Chicago', price: '$899*', duration: '16h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format' },
        { from: 'Mumbai', to: 'Chicago', price: '$999*', duration: '17h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Bangalore', to: 'Chicago', price: '$1099*', duration: '18h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chennai', to: 'Chicago', price: '$1199*', duration: '19h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format' },
        { from: 'Hyderabad', to: 'Chicago', price: '$1299*', duration: '19h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kolkata', to: 'Chicago', price: '$1099*', duration: '20h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format' },
        { from: 'Pune', to: 'Chicago', price: '$1399*', duration: '20h 45m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kochi', to: 'Chicago', price: '$1499*', duration: '21h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'San Francisco',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
      description: 'Golden Gate City - tech innovation and stunning bay views',
      routes: [
        { from: 'Delhi', to: 'San Francisco', price: '$799*', duration: '17h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format' },
        { from: 'Mumbai', to: 'San Francisco', price: '$899*', duration: '18h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Bangalore', to: 'San Francisco', price: '$999*', duration: '19h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chennai', to: 'San Francisco', price: '$1099*', duration: '20h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format' },
        { from: 'Hyderabad', to: 'San Francisco', price: '$1199*', duration: '20h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kolkata', to: 'San Francisco', price: '$1299*', duration: '21h 15m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format' },
        { from: 'Pune', to: 'San Francisco', price: '$1399*', duration: '21h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format' },
        { from: 'Kochi', to: 'San Francisco', price: '$1499*', duration: '22h 15m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format' },
      ]
    }
  ];

  const handleBookNow = (route: FlightRoute) => {
    const bookingUrl = `/booking?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&price=${encodeURIComponent(route.price)}`;
    window.location.href = bookingUrl;
  };

  const FlightCard = ({ route }: { route: FlightRoute }) => (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
      <div className="relative">
        <img 
          src={route.image} 
          alt={`${route.from} cityscape`}
          className="w-full h-48 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format';
          }}
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <div className="flex items-center gap-1 text-sm text-gray-700">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">4.8</span>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
          {route.stops}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-blue-600" />
          <h4 className="text-xl font-bold text-gray-800">
            {route.from} → {route.to}
          </h4>
        </div>
        
        <div className="flex items-center gap-2 mb-4 text-gray-600">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{route.duration}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 mb-1">Starting from</p>
            <p className="text-3xl font-bold text-blue-600">{route.price}</p>
          </div>
          <button 
            onClick={() => handleBookNow(route)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${getImageUrl('indiaToUSA.hero.background')})` }}></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" 
              alt="India Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
            <Plane className="w-8 h-8 text-white" />
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" 
              alt="USA Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            India to USA Flights
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Discover incredible flight deals from India's major cities to America's top destinations
          </p>
          <div className="flex items-center justify-center gap-2 text-lg">
            <span>✈️ Premium Airlines</span>
            <span className="mx-2">•</span>
            <span>🛡️ Best Prices</span>
            <span className="mx-2">•</span>
            <span>⭐ 24/7 Support</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Book Your Destination
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our extensive selection of flights from India's major cities to America's most popular destinations
          </p>
        </div>

        {destinations.map((destination, index) => (
          <div key={destination.city} className="mb-20">
            {/* Destination Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl shadow-lg">
                <img 
                  src={destination.image} 
                  alt={destination.city} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white"
                />
                <div className="text-left">
                  <h3 className="text-3xl font-bold">{destination.city}</h3>
                  <p className="text-blue-200 text-sm">{destination.description}</p>
                </div>
              </div>
            </div>

            {/* Flight Routes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {destination.routes.map((route, routeIndex) => (
                <FlightCard key={routeIndex} route={route} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Features Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-3xl mx-4 p-12 mb-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Why Choose Flight Desk India?</h2>
          <p className="text-xl text-gray-300">Experience the best in air travel with our premium services</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-300">Guaranteed lowest prices with no hidden fees</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Secure Booking</h3>
            <p className="text-gray-300">100% secure payment and data protection</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-500 to-violet-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Headphones className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
            <p className="text-gray-300">Round-the-clock customer service</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Premium Airlines</h3>
            <p className="text-gray-300">Top-rated airlines with excellent service</p>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-8">
            <Phone size={32} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Need Help Booking?
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Our travel experts are here to help you find the perfect flight deals from India to USA
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span className="flex items-center justify-center space-x-2">
                <Mail size={20} />
                <span>Contact Us</span>
              </span>
            </Link>
            <a
              href="tel:+1-800-123-4567"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-semibold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center justify-center space-x-2">
                <Phone size={20} />
                <span>Call Now</span>
              </span>
            </a>
          </div>
          
          {/* Contact Info */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <Phone size={24} className="mx-auto mb-2 text-blue-300" />
                <p className="text-sm opacity-80">Call Us</p>
                <p className="font-semibold">+1-800-123-4567</p>
              </div>
              <div>
                <Mail size={24} className="mx-auto mb-2 text-blue-300" />
                <p className="text-sm opacity-80">Email Us</p>
                <p className="font-semibold">info@flightdeskindia.com</p>
              </div>
              <div>
                <Clock size={24} className="mx-auto mb-2 text-blue-300" />
                <p className="text-sm opacity-80">Available</p>
                <p className="font-semibold">24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndiaToUSA;