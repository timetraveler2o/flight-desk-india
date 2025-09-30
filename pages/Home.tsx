
import React, { useEffect, useState, Suspense } from 'react';
import { getImageUrl } from '../images';
import BookingForm from '../components/BookingForm';
// Lazy load large sections to reduce initial JS
const TestimonialsSlider = React.lazy(() => import('../components/TestimonialsSlider'));
import DealCard from '../components/DealCard';
import { REVIEWS, FLIGHT_DEALS, SPECIAL_OFFERS } from '../constants';
import { ArrowRight, Phone, ShieldCheck, CreditCard, Clock, Star } from 'lucide-react';
import PartnersStrip from '../components/PartnersStrip';
const BookingPopup = React.lazy(() => import('../components/BookingPopup'));
import ContactDropdown from '../components/ContactDropdown';


const Home: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState('');

  const handleBookNow = (dealInfo: string) => {
    setSelectedDeal(dealInfo);
    setShowPopup(true);
  };
  // Load Thomalex widget script after mount
  useEffect(() => {
    const existing = document.querySelector('script[data-thomalex-init="true"]') as HTMLScriptElement | null;
    if (existing) return;
    const s = document.createElement('script');
    s.src = 'https://explorewisely.resvoyage.com/scripts/thomalex-integration.js';
    s.async = true;
    s.setAttribute('data-thomalex-init', 'true');
    document.body.appendChild(s);
  }, []);
  return (
    <div className="space-y-10 md:space-y-14 pb-10">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center text-white overflow-hidden">
        {/* Background Video */}
        <video 
          width="1280" 
          height="720" 
          controlsList="nodownload" 
          playsInline 
          autoPlay 
          loop 
          muted
          poster="https://videocdn.cdnpk.net/videos/30b5efb3-d3f0-5d35-8f75-6e5d8cdd9349/horizontal/thumbnails/large.jpg?ga=GA1.1.1061140503.1752660164&item_id=3307194&w=740&q=80" 
          className="absolute inset-0 block h-full max-w-full overflow-hidden w-full object-cover" 
          aria-hidden="true"
        >
          <source 
            src="https://videocdn.cdnpk.net/videos/30b5efb3-d3f0-5d35-8f75-6e5d8cdd9349/horizontal/previews/clear/large.mp4?token=exp=1759179478~hmac=ddae55cedae27cbd0a0fda3629d1e4ce5ace93da5b1290d58b1c60a90539460c" 
            type="video/mp4"
          />
        </video>
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center z-10">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-down">
              Find Your Next <span className="text-brand-orange-light">Dream Flight</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-xl mx-auto lg:mx-0 animate-fade-in-up">
              Unbeatable deals on flights to India and beyond. Book with confidence and save big on your next journey.
            </p>
          </div>
          <div className="animate-fade-in-up">
            <div
              id="thomalex-widget"
              data-widget="https://explorewisely.resvoyage.com/widget/index?widgetId=229fc4d2-6164-499b-b0f5-124524cbf7af&lang="
              style={{ height: '500px' }}
            ></div>
          </div>
        </div>
      </section>

      {/* Trust & Support Strip (below hero) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Trustpilot */}
          <a
            href="https://www.trustpilot.com/review/flightdeskindia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 bg-white/95 backdrop-blur rounded-2xl border border-gray-200 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
              <img
                src={getImageUrl('partners.trustpilot')}
                alt="Trustpilot logo"
                className="h-5 w-auto object-contain"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='40' height='40' rx='6' fill='%23f3f4f6'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%2300b67a'>T</text></svg>";
                  e.currentTarget.onerror = null;
                }}
              />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-brand-blue-dark">Trustpilot Reviews</div>
              <div className="flex items-center gap-2">
                <div className="flex text-green-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <div className="text-xs text-brand-blue group-hover:underline">Read our 500+ reviews</div>
              </div>
            </div>
          </a>

          {/* Google Reviews */}
          <a
            href="https://share.google/9stlcfH0a1igS4QfE"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 bg-white/95 backdrop-blur rounded-2xl border border-gray-200 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
              <img
                src={getImageUrl('partners.googleG')}
                alt="Google logo"
                className="h-5 w-auto object-contain"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='40' height='40' rx='6' fill='%23f3f4f6'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%231a73e8'>G</text></svg>";
                  e.currentTarget.onerror = null;
                }}
              />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-brand-blue-dark">Google Reviews</div>
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <div className="text-xs text-brand-blue group-hover:underline">See our happy customers</div>
              </div>
            </div>
          </a>

          {/* Accredited Agency */}
          <a
            href="#/about"
            className="group flex items-center gap-4 bg-white/95 backdrop-blur rounded-2xl border border-gray-200 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
              <div className="flex items-center gap-1 text-brand-blue-dark">
                <ShieldCheck size={16} />
                <img
                  src={getImageUrl('partners.iata')}
                  alt="IATA logo"
                  className="h-4 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='40' height='40' rx='6' fill='%23f3f4f6'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%231e3a8a'>IATA</text></svg>";
                    e.currentTarget.onerror = null;
                  }}
                />
              </div>
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-brand-blue-dark">Accredited Agency</div>
              <div className="text-xs text-gray-600">Trusted and compliant</div>
            </div>
          </a>

          {/* 24/7 Support */}
          <a
            href="tel:+18882172872"
            className="group flex items-center gap-4 bg-white/95 backdrop-blur rounded-2xl border border-gray-200 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
              <Clock size={16} className="text-brand-orange" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-brand-blue-dark">24/7 Support</div>
              <div className="text-xs text-gray-600">Call us anytime</div>
            </div>
          </a>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
            <a href="https://www.trustpilot.com/review/flightdeskindia.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark">Excellent</h2>
                <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                </div>
            </a>
            <p className="text-gray-600 mt-2">See what our happy customers are saying.</p>
        </div>
        <div className="mb-4">
          <Suspense fallback={<div className="p-6 text-center text-gray-500">Loading…</div>}>
            <TestimonialsSlider reviews={REVIEWS} autoPlayMs={3500} />
          </Suspense>
        </div>
        <div className="text-center text-sm text-gray-600">
          <a href="https://www.trustpilot.com/review/flightdeskindia.com" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">Read more on Trustpilot</a>
          <span className="mx-2">•</span>
          <a href="https://share.google/9stlcfH0a1igS4QfE" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">See Google Reviews</a>
        </div>
      </section>

      {/* Deals Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark">International Flight Tickets to USA to INDIA</h2>
          <p className="text-gray-600 mt-2 max-w-3xl mx-auto">Check out our USA to India flight ticket prices and book them at unbelievably low airfares (starting from $643) with flightdeskindia. We offer unbeatable discounts on India ticket prices.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FLIGHT_DEALS.map((deal, index) => (
            <DealCard key={index} deal={deal} onBook={handleBookNow} />
          ))}
        </div>
      </section>
      
      {/* Travel Deals Savior Section */}
      <section className="bg-blue-50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mb-4">Our Travel Deals Can Prove To Be A Savior</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">Last-minute flight to India bookings need a lot of packing and planning. What if we tell you that we can take half your burden? You can handle the packing and we can take care of the planning required in booking cheap tickets to India. Don’t worry, we’ll plan it well and in a way that’ll make you save a lot with a variety of offer tickets to India.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#/flights" className="inline-block bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                Book Tickets to India Now!
              </a>
              <ContactDropdown />
            </div>
          </div>
          <div>
            <img 
              src={`http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-vector/airport-ramp-plane-boarding-passengers-plane_273828-1707.jpg')}`}
              srcSet={`http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-vector/airport-ramp-plane-boarding-passengers-plane_273828-1707.jpg?w=360')} 360w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-vector/airport-ramp-plane-boarding-passengers-plane_273828-1707.jpg?w=740')} 740w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-vector/airport-ramp-plane-boarding-passengers-plane_273828-1707.jpg?w=1060')} 1060w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-vector/airport-ramp-plane-boarding-passengers-plane_273828-1707.jpg?w=1480')} 1480w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-vector/airport-ramp-plane-boarding-passengers-plane_273828-1707.jpg?w=2000')} 2000w`}
              width={626}
              height={334}
              alt="airport the ramp to the plane boarding passengers on the plane"
              fetchPriority="high"
              className="w-full object-contain sm:rounded-xl"
              loading="lazy" 
              decoding="async"
              sizes="(max-width: 480px) 100vw, (min-aspect-ratio: 626/334) 100%, (max-width: 1096px) calc(100vw - 40px), calc(100vw - 540px)"
              referrerPolicy="no-referrer" 
              crossOrigin="anonymous"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://picsum.photos/id/1012/1260/750'; }}
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
       <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue-dark text-white rounded-2xl shadow-xl p-6 md:p-8 text-center bg-cover bg-center" style={{backgroundImage: "url('/assets/world-map.svg')"}}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">STILL HAVENʼT FOUND THE BEST DEAL?</h2>
          <p className="text-brand-orange-light text-xl font-semibold mb-6">Lowest Flight Fares Only On Call</p>
          <a href="tel:+18882172872" className="inline-flex items-center justify-center bg-white text-brand-blue-dark font-extrabold text-2xl py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Phone size={28} className="mr-3" /> +1 888-217-2872
          </a>
        </div>
      </section>
      
      {/* Special Offers */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-8">
            <p className="text-brand-orange font-semibold tracking-widest">TRAVEL OFFER & DISCOUNT</p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2">Special Travel Offer</h2>
            <p className="text-gray-600 mt-2 max-w-3xl mx-auto">Treat yourself to Vacation Tour packages. Whether you’re looking for a Tour package to relax and indulge, special holidays with friends and family.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPECIAL_OFFERS.map((offer, i) => (
                <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden group">
                    <div className="relative">
                        <img src={offer.image} alt="Destination" className="w-full h-48 object-cover" loading="lazy" decoding="async" referrerPolicy="no-referrer" crossOrigin="anonymous"/>
                        <div className="absolute top-0 right-0 bg-brand-orange text-white font-bold px-4 py-1 rounded-bl-lg">${offer.price}*</div>
                    </div>
                    <div className="p-5">
                        <div className="flex items-center justify-between text-gray-800">
                            <div className="text-center">
                                <p className="font-bold text-2xl">{offer.fromCode}</p>
                                <p className="text-sm">{offer.fromCity}</p>
                            </div>
                            <ArrowRight size={24} className="text-brand-blue-light" />
                             <div className="text-center">
                                <p className="font-bold text-2xl">{offer.toCode}</p>
                                <p className="text-sm">{offer.toCity}</p>
                            </div>
                        </div>
                        <button
                          onClick={() => handleBookNow(`${offer.fromCity} (${offer.fromCode}) → ${offer.toCity} (${offer.toCode}) — Special $${offer.price}`)}
                          className="mt-4 w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                        >
                          Book Now
                        </button>
                    </div>
                </div>
            ))}
        </div>

        {showPopup && (
          <Suspense fallback={<div className="p-6 text-center text-gray-500">Loading…</div>}>
            <BookingPopup
              onClose={() => setShowPopup(false)}
              dealInfo={selectedDeal}
            />
          </Suspense>
        )}
      </section>
      
      {/* Why Choose Us */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark">Why Book With Us?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <InfoCard icon={<ShieldCheck size={40}/>} title="Certified Company" />
            <InfoCard icon={<CreditCard size={40}/>} title="Secure Payment Methods" />
            <InfoCard icon={<Clock size={40}/>} title="Quick Response To Queries" />
            <InfoCard icon={<NoHiddenFeeIcon />} title="No Hidden Charges" />
          </div>
          <div className="mt-6 text-center bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg text-gray-700">If you are looking for flight trips to India, Flight desk india can help you book tickets at the best prices.</p>
          </div>
        </div>
      </section>

      {/* Partners Logos (vector strip) */}
      <PartnersStrip />

    </div>
  );
};

const StarIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.614D1 7.84006L12.0006 0.5L15.3872 7.84006L23.4143 8.7918L17.4797 14.2799L19.055 22.2082L12.0006 18.26Z" />
    </svg>
);

const InfoCard: React.FC<{icon: React.ReactNode, title: string}> = ({icon, title}) => (
  <div className="bg-white p-6 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
      <div className="text-brand-orange mx-auto mb-4 w-16 h-16 flex items-center justify-center bg-orange-100 rounded-full">{icon}</div>
      <h3 className="text-lg font-semibold text-brand-blue-dark">{title}</h3>
  </div>
);

const NoHiddenFeeIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
        <path d="M12 8 a2 2 0 0 1 2 2" />
        <path d="M12 14 a2 2 0 0 1 -2 -2" />
    </svg>
);

export default Home;
