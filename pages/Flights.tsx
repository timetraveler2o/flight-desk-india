
import React, { useState } from 'react';
import FlightInquiryForm from '../components/FlightInquiryForm';
import FlightTicket from '../components/FlightTicket';
import BookingPopup from '../components/BookingPopup';
import ContactDropdown from '../components/ContactDropdown';
import { FLIGHT_ROUTES, FAQS } from '../constants';
import { ChevronDown, Phone } from 'lucide-react';

const Flights: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState('');
  
  const handleBookNow = (dealInfo: string) => {
    setSelectedDeal(dealInfo);
    setShowPopup(true);
  };

  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-brand-blue-dark py-14 text-white text-center bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.8)), url('https://images.pexels.com/photos/46148/aircraft-jet-landing-cloud-46148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"}}>
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">Find The Best Flight Deals</h1>
          <p className="text-lg mt-3 max-w-3xl mx-auto">Exclusive offers and unbeatable prices on flights worldwide.</p>
        </div>
      </section>

      {/* Enquiry Form at Top */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-brand-blue-dark mb-4 text-center">Flight Inquiry Form</h3>
            <p className="text-gray-600 text-center mb-6">Tell us about your travel plans and we'll find the best flight options for you</p>
            <FlightInquiryForm />
          </div>
        </div>
      </section>



      {/* Main Content */}
      <section id="top-airlines" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {/* Top Airlines / Popular Routes */}
          <h2 className="text-3xl font-bold text-brand-blue-dark mb-4">Top Airlines & Popular Routes</h2>
          <div className="space-y-5">
            {FLIGHT_ROUTES.map((route, index) => (
              <FlightTicket key={index} route={route} onBook={handleBookNow} />
            ))}
          </div>

          {/* CTA below the list */}
          <div className="mt-8 bg-brand-orange text-white p-5 rounded-2xl shadow-lg text-center">
            <h3 className="text-2xl font-bold mb-1">Ticking off more than one destination?</h3>
            <p className="mb-3">When you book with us, you know you’re booking with the best in the business.</p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <a href="tel:+13232845558" className="inline-flex items-center justify-center bg-white text-brand-orange font-extrabold text-xl py-3 px-5 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
                <Phone size={22} className="mr-3" /> +1 3232 845 558
              </a>
              <ContactDropdown />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
           <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark">Flight Booking FAQs</h2>
                <p className="text-gray-600 mt-2">Your questions, answered.</p>
            </div>
            <div className="space-y-3">
                {FAQS.map((faq, index) => <FaqItem key={index} faq={faq} />)}
            </div>
        </div>
      </section>
      
      {showPopup && <BookingPopup onClose={() => setShowPopup(false)} dealInfo={selectedDeal} />}
    </div>
  );
};


const FaqItem: React.FC<{ faq: { question: string; answer: string[] } }> = ({ faq }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-gray-200 rounded-lg">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 text-left">
                <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                <ChevronDown className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="px-5 pb-4 text-gray-600 space-y-2">
                    {faq.answer.map((p, i) => <p key={i}>{p}</p>)}
                </div>
            )}
        </div>
    );
};


export default Flights;
