
import React from 'react';
import { X, Phone, MessageCircle } from 'lucide-react';

interface BookingPopupProps {
  onClose: () => void;
  dealInfo: string;
}

const BookingPopup: React.FC<BookingPopupProps> = ({ onClose, dealInfo }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative transform transition-all scale-95 animate-popup-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors">
          <X size={24} />
        </button>
        <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-brand-blue-dark mb-2">Book This Deal!</h2>
            <p className="text-gray-600 mb-6">Contact us now to get this amazing deal for <span className="font-semibold">{dealInfo}</span>.</p>
            <div className="space-y-4">
                <a href="tel:+13232845558" className="flex items-center justify-center w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-4 rounded-lg text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                    <Phone size={20} className="mr-3" />
                    Call +1 3232 845 558
                </a>
                <a href="https://wa.me/13232845558" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                    <MessageCircle size={20} className="mr-3" />
                    WhatsApp +1 (323) 284-5558
                </a>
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

export default BookingPopup;
