import React from 'react';
import { Plane, MapPin, Star, Clock } from 'lucide-react';

const AustraliaToIndia: React.FC = () => {
  // Flight deals data with enhanced structure
  const flightDeals = {
    brisbane: [
      { 
        from: 'Brisbane', 
        to: 'Delhi', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format',
        duration: '12h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Kochi', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format',
        duration: '13h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Bangalore', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format',
        duration: '12h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Kolkata', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format',
        duration: '13h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Mumbai', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format',
        duration: '12h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Hyderabad', 
        price: 'AUD 999*',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '13h 10m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Chandigarh', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '14h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Brisbane', 
        to: 'Chennai', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
        duration: '13h 45m',
        stops: '1 Stop'
      }
    ],
    melbourne: [
      { 
        from: 'Melbourne', 
        to: 'Delhi', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format',
        duration: '12h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Kochi', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format',
        duration: '13h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Mumbai', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format',
        duration: '12h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Chennai', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
        duration: '13h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Hyderabad', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '13h 50m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Chandigarh', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '14h 10m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Kolkata', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format',
        duration: '13h 35m',
        stops: '1 Stop'
      },
      { 
        from: 'Melbourne', 
        to: 'Bangalore', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format',
        duration: '12h 30m',
        stops: '1 Stop'
      }
    ],
    adelaide: [
      { 
        from: 'Adelaide', 
        to: 'Delhi', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format',
        duration: '13h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Kochi', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format',
        duration: '14h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Mumbai', 
        price: 'AUD 999*',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format',
        duration: '13h 50m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Chennai', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
        duration: '14h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Hyderabad', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '14h 10m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Chandigarh', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '15h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Kolkata', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format',
        duration: '14h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Adelaide', 
        to: 'Bangalore', 
        price: 'AUD 1199*',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format',
        duration: '13h 30m',
        stops: '1 Stop'
      }
    ],
    sydney: [
      { 
        from: 'Sydney', 
        to: 'Delhi', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop&auto=format',
        duration: '12h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Kochi', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=250&fit=crop&auto=format',
        duration: '13h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Mumbai', 
        price: 'AUD 999*',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=250&fit=crop&auto=format',
        duration: '12h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Chennai', 
        price: 'AUD 1299*',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
        duration: '13h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Hyderabad', 
        price: 'AUD 999*',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '13h 10m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Chandigarh', 
        price: 'AUD 1399*',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '14h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Kolkata', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1558431382-27e303142255?w=400&h=250&fit=crop&auto=format',
        duration: '13h 35m',
        stops: '1 Stop'
      },
      { 
        from: 'Sydney', 
        to: 'Bangalore', 
        price: 'AUD 1099*',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=250&fit=crop&auto=format',
        duration: '12h 45m',
        stops: '1 Stop'
      }
    ]
  };

  const FlightCard = ({ deal }: { deal: any }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-100">
      <div className="relative">
        <img 
          src={deal.image} 
          alt={`${deal.to} cityscape`}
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
          {deal.stops}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-blue-600" />
          <h4 className="text-xl font-bold text-gray-800">
            {deal.from} to {deal.to}
          </h4>
        </div>
        
        <div className="flex items-center gap-2 mb-4 text-gray-600">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{deal.duration}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 mb-1">Starting from</p>
            <p className="text-3xl font-bold text-blue-600">{deal.price}</p>
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 via-blue-700 to-orange-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&auto=format')] bg-cover bg-center opacity-20"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/8/88/Flag_of_Australia_%28converted%29.svg" 
              alt="Australia Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
            <Plane className="w-8 h-8 text-white" />
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" 
              alt="India Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
            Australia to India Flights
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Discover Amazing Flight Deals from Australia to India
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
            Choose from our extensive selection of flights from major Australian cities to India's most popular destinations
          </p>
        </div>

        {/* Brisbane Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=60&h=60&fit=crop&auto=format" 
                alt="Brisbane" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Brisbane</h3>
              <span className="text-blue-200">🌴 River City</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.brisbane.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Melbourne Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=60&h=60&fit=crop&auto=format" 
                alt="Melbourne" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Melbourne</h3>
              <span className="text-green-200">🏙️ Cultural Capital</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.melbourne.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Adelaide Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=60&h=60&fit=crop&auto=format" 
                alt="Adelaide" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Adelaide</h3>
              <span className="text-purple-200">🍷 Wine Capital</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.adelaide.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Sydney Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=60&h=60&fit=crop&auto=format" 
                alt="Sydney" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Sydney</h3>
              <span className="text-orange-200">🌉 Harbour City</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.sydney.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-3xl p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Australia to India Flights?</h2>
            <p className="text-xl text-gray-300">Experience the best in air travel with our premium services</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plane className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Airlines</h3>
              <p className="text-gray-300">Fly with top-rated airlines offering exceptional service and comfort</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="text-gray-300">Competitive rates with no hidden fees and flexible booking options</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-500 to-violet-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="text-gray-300">Round-the-clock customer service for all your travel needs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AustraliaToIndia;