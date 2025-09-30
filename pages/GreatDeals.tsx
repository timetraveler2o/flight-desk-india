
import React, { useState } from 'react';
import { PACKAGE_DEALS } from '../constants';
import PackageCard from '../components/PackageCard';
import BookingPopup from '../components/BookingPopup';
import { Star } from 'lucide-react';

const GreatDeals: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState('');
  
  const handleBookNow = (dealInfo: string) => {
    setSelectedDeal(dealInfo);
    setShowPopup(true);
  };

  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-brand-blue-dark py-14 text-white text-center bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.8)), url('https://picsum.photos/id/1008/1260/750')"}}>
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">Incredible Travel Packages</h1>
          <p className="text-lg mt-3 max-w-3xl mx-auto">Explore the world with our specially curated vacation deals.</p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
            {PACKAGE_DEALS.map((deal, index) => (
              <PackageCard key={index} deal={deal} onBook={handleBookNow} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews & Support Section */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="border-r border-gray-200">
                    <h3 className="text-2xl font-bold text-brand-blue-dark mb-2">Trustpilot</h3>
                    <div className="flex justify-center text-green-500 mb-1">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                    </div>
                    <a href="https://www.trustpilot.com/review/flightdeskindia.com" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">Read our 500+ reviews</a>
                </div>
                <div className="border-r border-gray-200">
                    <h3 className="text-2xl font-bold text-brand-blue-dark mb-2">Google Reviews</h3>
                    <div className="flex justify-center text-yellow-500 mb-1">
                         {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                    </div>
                    <a href="https://share.google/9stlcfH0a1igS4QfE" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">See our happy customers</a>
                </div>
                 <div>
                    <h3 className="text-2xl font-bold text-brand-blue-dark mb-2">24/7 Support</h3>
                    <p className="text-gray-600 mb-2">We are an accredited agency always ready to help you.</p>
                    <p className="font-semibold text-gray-800">Your journey, our priority.</p>
                </div>
           </div>
        </div>
      </section>

      {showPopup && <BookingPopup onClose={() => setShowPopup(false)} dealInfo={selectedDeal} />}
    </div>
  );
};

export default GreatDeals;
