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

const USAToIndia: React.FC = () => {
  const destinations: Destination[] = [
    {
      city: 'Delhi',
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format',
      description: 'India\'s vibrant capital with rich history and modern attractions',
      routes: [
        { from: 'New York', to: 'Delhi', price: '$799*', duration: '15h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop&auto=format' },
        { from: 'Los Angeles', to: 'Delhi', price: '$799*', duration: '17h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chicago', to: 'Delhi', price: '$899*', duration: '16h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1494522358652-f30e61a5de1b?w=400&h=250&fit=crop&auto=format' },
        { from: 'San Francisco', to: 'Delhi', price: '$799*', duration: '17h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format' },
        { from: 'Dallas', to: 'Delhi', price: '$698*', duration: '16h 40m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Boston', to: 'Delhi', price: '$899*', duration: '16h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&auto=format' },
        { from: 'Washington DC', to: 'Delhi', price: '$1099*', duration: '16h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Miami', to: 'Delhi', price: '$899*', duration: '19h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=250&fit=crop&auto=format',
      description: 'The financial capital and Bollywood hub of India',
      routes: [
        { from: 'New York', to: 'Mumbai', price: '$899*', duration: '16h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop&auto=format' },
        { from: 'Los Angeles', to: 'Mumbai', price: '$799*', duration: '18h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chicago', to: 'Mumbai', price: '$675*', duration: '16h 0m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1494522358652-f30e61a5de1b?w=400&h=250&fit=crop&auto=format' },
        { from: 'San Francisco', to: 'Mumbai', price: '$1099*', duration: '18h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format' },
        { from: 'Dallas', to: 'Mumbai', price: '$799*', duration: '18h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Boston', to: 'Mumbai', price: '$1099*', duration: '17h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&auto=format' },
        { from: 'Washington DC', to: 'Mumbai', price: '$899*', duration: '17h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Miami', to: 'Mumbai', price: '$799*', duration: '20h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=250&fit=crop&auto=format',
      description: 'India\'s Silicon Valley and garden city',
      routes: [
        { from: 'New York', to: 'Bangalore', price: '$799*', duration: '17h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop&auto=format' },
        { from: 'Los Angeles', to: 'Bangalore', price: '$799*', duration: '19h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chicago', to: 'Bangalore', price: '$899*', duration: '18h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1494522358652-f30e61a5de1b?w=400&h=250&fit=crop&auto=format' },
        { from: 'San Francisco', to: 'Bangalore', price: '$1099*', duration: '19h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format' },
        { from: 'Dallas', to: 'Bangalore', price: '$1099*', duration: '19h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Boston', to: 'Bangalore', price: '$1099*', duration: '18h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&auto=format' },
        { from: 'Washington DC', to: 'Bangalore', price: '$899*', duration: '18h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Miami', to: 'Bangalore', price: '$799*', duration: '21h 30m', stops: '2 Stops', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=250&fit=crop&auto=format' },
        { from: 'Seattle', to: 'Bangalore', price: '$799*', duration: '17h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1541698444083-023c97d3f4b6?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Chennai',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
      description: 'Gateway to South India with rich cultural heritage',
      routes: [
        { from: 'New York', to: 'Chennai', price: '$899*', duration: '18h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop&auto=format' },
        { from: 'Los Angeles', to: 'Chennai', price: '$799*', duration: '20h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=250&fit=crop&auto=format' },
        { from: 'Chicago', to: 'Chennai', price: '$999*', duration: '19h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1494522358652-f30e61a5de1b?w=400&h=250&fit=crop&auto=format' },
        { from: 'San Francisco', to: 'Chennai', price: '$1199*', duration: '20h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format' },
        { from: 'Dallas', to: 'Chennai', price: '$1199*', duration: '20h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Boston', to: 'Chennai', price: '$999*', duration: '19h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&auto=format' },
        { from: 'Washington DC', to: 'Chennai', price: '$999*', duration: '19h 45m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
        { from: 'Miami', to: 'Chennai', price: '$780*', duration: '18h 20m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Hyderabad',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
      description: 'The City of Pearls and major IT hub of South India',
      routes: [
        { from: 'New York', to: 'Hyderabad', price: '$643*', duration: '16h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Ahmedabad',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
      description: 'Gujarat\'s commercial capital with rich textile heritage',
      routes: [
        { from: 'Boston', to: 'Ahmedabad', price: '$725*', duration: '17h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Pune',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=250&fit=crop&auto=format',
      description: 'The Oxford of the East and cultural capital of Maharashtra',
      routes: [
        { from: 'Toronto', to: 'Pune', price: 'C$899*', duration: '15h 50m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Amritsar',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
      description: 'Holy city home to the Golden Temple and Sikh heritage',
      routes: [
        { from: 'Vancouver', to: 'Amritsar', price: 'C$798*', duration: '13h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Kolkata',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
      description: 'The City of Joy and cultural capital of India',
      routes: [
        { from: 'San Francisco', to: 'Kolkata', price: '$749*', duration: '18h 15m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Kochi',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=250&fit=crop&auto=format',
      description: 'Queen of the Arabian Sea and spice trading hub',
      routes: [
        { from: 'Los Angeles', to: 'Kochi', price: '$825*', duration: '19h 30m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Jaipur',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
      description: 'The Pink City with magnificent palaces and forts',
      routes: [
        { from: 'Washington DC', to: 'Jaipur', price: '$689*', duration: '16h 25m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format' },
      ]
    },
    {
      city: 'Lucknow',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
      description: 'City of Nawabs with rich Mughal heritage and cuisine',
      routes: [
        { from: 'Atlanta', to: 'Lucknow', price: '$759*', duration: '17h 10m', stops: '1 Stop', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=250&fit=crop&auto=format' },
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
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${getImageUrl('usaToIndia.hero.background')})` }}></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" 
              alt="USA Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
            <Plane className="w-8 h-8 text-white" />
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" 
              alt="India Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            USA to India Flights
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Discover incredible flight deals from major US cities to India's vibrant destinations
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
            Choose from our extensive selection of flights from major US cities to India's most popular destinations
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
            Our travel experts are here to help you find the perfect flight deals from USA to India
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

export default USAToIndia;