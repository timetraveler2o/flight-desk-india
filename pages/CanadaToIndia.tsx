import React from 'react';
import { Plane, MapPin, Star, Clock } from 'lucide-react';
import { getImageUrl } from '../images';

const CanadaToIndia: React.FC = () => {
  // Flight deals data with enhanced structure
  const flightDeals = {
    delhi: [
      { 
        from: 'Montreal', 
        to: 'Delhi', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=250&fit=crop&auto=format',
        duration: '16h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Calgary', 
        to: 'Delhi', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1605538883669-825200433431?w=400&h=250&fit=crop&auto=format',
        duration: '15h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Toronto', 
        to: 'Delhi', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format',
        duration: '16h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'Vancouver', 
        to: 'Delhi', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=400&h=250&fit=crop&auto=format',
        duration: '17h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Ottawa', 
        to: 'Delhi', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '16h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Edmonton', 
        to: 'Delhi', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '18h 10m',
        stops: '1 Stop'
      },
      { 
        from: 'Quebec', 
        to: 'Delhi', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=250&fit=crop&auto=format',
        duration: '17h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Winnipeg', 
        to: 'Delhi', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format',
        duration: '18h 45m',
        stops: '1 Stop'
      }
    ],
    mumbai: [
      { 
        from: 'Hamilton', 
        to: 'Mumbai', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=250&fit=crop&auto=format',
        duration: '17h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'London', 
        to: 'Mumbai', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=250&fit=crop&auto=format',
        duration: '16h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Kitchener', 
        to: 'Mumbai', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '17h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Victoria', 
        to: 'Mumbai', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=250&fit=crop&auto=format',
        duration: '18h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Windsor', 
        to: 'Mumbai', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=250&fit=crop&auto=format',
        duration: '16h 50m',
        stops: '1 Stop'
      },
      { 
        from: 'Oshawa', 
        to: 'Mumbai', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format',
        duration: '17h 10m',
        stops: '1 Stop'
      },
      { 
        from: 'Saskatoon', 
        to: 'Mumbai', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=250&fit=crop&auto=format',
        duration: '18h 35m',
        stops: '1 Stop'
      },
      { 
        from: 'Regina', 
        to: 'Mumbai', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '19h 15m',
        stops: '1 Stop'
      }
    ],
    bangalore: [
      { 
        from: 'St John\'s', 
        to: 'Bangalore', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '20h 30m',
        stops: '2 Stops'
      },
      { 
        from: 'Sudbury', 
        to: 'Bangalore', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop&auto=format',
        duration: '18h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Sherbrooke', 
        to: 'Bangalore', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=250&fit=crop&auto=format',
        duration: '19h 20m',
        stops: '1 Stop'
      },
      { 
        from: 'Kingston', 
        to: 'Bangalore', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=250&fit=crop&auto=format',
        duration: '18h 15m',
        stops: '1 Stop'
      },
      { 
        from: 'Abbotsford', 
        to: 'Bangalore', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=400&h=250&fit=crop&auto=format',
        duration: '19h 45m',
        stops: '1 Stop'
      },
      { 
        from: 'Saint John', 
        to: 'Bangalore', 
        price: '$1099',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '20h 10m',
        stops: '2 Stops'
      },
      { 
        from: 'Barrie', 
        to: 'Bangalore', 
        price: '$899',
        image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format',
        duration: '18h 30m',
        stops: '1 Stop'
      },
      { 
        from: 'Halifax', 
        to: 'Bangalore', 
        price: '$799',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&auto=format',
        duration: '19h 55m',
        stops: '1 Stop'
      }
    ]
  };

  const FlightCard = ({ deal }: { deal: any }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-100">
      <div className="relative">
        <img 
          src={deal.image} 
          alt={`${deal.from} cityscape`}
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
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-600 via-red-700 to-orange-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${getImageUrl('canadaToIndia.hero.background')})` }}></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Canada_%28Pantone%29.svg" 
              alt="Canada Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
            <Plane className="w-8 h-8 text-white" />
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" 
              alt="India Flag" 
              className="w-12 h-8 rounded shadow-lg"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
            Canada to India Flights
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-red-100">
            Discover Amazing Flight Deals from Canada to India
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
            Choose from our extensive selection of flights from major Canadian cities to India's most popular destinations
          </p>
        </div>

        {/* Delhi Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=60&h=60&fit=crop&auto=format" 
                alt="Delhi" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Delhi</h3>
              <span className="text-blue-200">🏛️ Capital City</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.delhi.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Mumbai Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=60&h=60&fit=crop&auto=format" 
                alt="Mumbai" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Mumbai</h3>
              <span className="text-green-200">🏙️ Financial Hub</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.mumbai.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Bangalore Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=60&h=60&fit=crop&auto=format" 
                alt="Bangalore" 
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <h3 className="text-3xl font-bold">Bangalore</h3>
              <span className="text-purple-200">💻 Tech Capital</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {flightDeals.bangalore.map((deal, index) => (
              <FlightCard key={index} deal={deal} />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-3xl p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Canada to India Flights?</h2>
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

export default CanadaToIndia;