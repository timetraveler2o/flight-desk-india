
import React from 'react';
import { X, Phone, MessageCircle } from 'lucide-react';

interface InitialPopupProps {
  onClose: () => void;
}

const InitialPopup: React.FC<InitialPopupProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full relative transform transition-all scale-95 animate-popup-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors">
          <X size={24} />
        </button>
        <div className="p-8 text-center">
            <div className="mx-auto mb-4 w-20 h-20">
              <svg className="w-full h-full text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path></svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-blue-dark mb-3">Looking For A Round Trip Flight With Low Price?</h2>
            <p className="text-gray-600 mb-6">Our friendly staff is eager to help you find the best fare.</p>
            <div className="space-y-4">
                <a href="tel:+13232845558" className="flex items-center justify-center w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-4 rounded-lg text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                    <Phone size={20} className="mr-3" />
                    +1 (323) 284-5558
                </a>
                <a href="https://wa.me/13232845558" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                    <MessageCircle size={20} className="mr-3" />
                    WhatsApp Us
                </a>
                 <p className="text-sm text-gray-500">Or email us at <a href="mailto:info@flightdeskindia.com" className="text-brand-blue hover:underline">info@flightdeskindia.com</a></p>
            </div>
        </div>
      </div>
       <style>{`
            @keyframes popup-in {
              from { opacity: 0; transform: scale(0.9); }
              to { opacity: 1; transform: scale(1); }
            }
            .animate-popup-in { animation: popup-in 0.3s ease-out forwards; }
        `}</style>
    </div>
  );
};

export default InitialPopup;
