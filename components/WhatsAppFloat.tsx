import React from 'react';

const WhatsAppFloat: React.FC = () => {
  return (
    <>
      <a
        href="https://wa.me/13232845558"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 md:bottom-6 md:left-6 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl relative"
        aria-label="Chat on WhatsApp"
        style={{ position: 'fixed', zIndex: 2147483647, width: 'clamp(44px, 5vw, 58px)', height: 'clamp(44px, 5vw, 58px)' }}
      >
        <span className="absolute inset-0 rounded-full pointer-events-none" aria-hidden="true"></span>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          className="text-white"
          aria-hidden="true"
        >
          <path d="M12.004 2c-5.514 0-9.999 4.484-9.999 9.999 0 1.762.467 3.403 1.286 4.838L2 22l5.289-1.386c1.395.76 2.985 1.195 4.715 1.195 5.514 0 9.999-4.484 9.999-9.999 0-5.514-4.485-9.999-9.999-9.999zm0 18.29c-1.52 0-3.004-.41-4.297-1.188l-.308-.183-3.14.822.842-3.06-.199-.314c-.822-1.298-1.257-2.79-1.257-4.368 0-4.397 3.579-7.976 7.976-7.976 4.397 0 7.976 3.579 7.976 7.976 0 4.397-3.579 7.976-7.976 7.976z" />
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.671.149-.198.297-.767.967-.94 1.166-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.474-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.298-.496.099-.198.05-.372-.025-.521-.074-.149-.671-1.621-.919-2.221-.242-.583-.487-.503-.671-.512l-.573-.01c-.198 0-.521.074-.795.372-.273.297-1.043 1.019-1.043 2.486 0 1.468 1.068 2.885 1.216 3.083.149.198 2.103 3.213 5.095 4.506.712.307 1.27.491 1.702.629.714.227 1.366.195 1.88.118.574-.086 1.758-.719 2.005-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.569-.347z" />
        </svg>
        <span className="absolute -top-1 -left-1 bg-red-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow">1</span>
      </a>
      <style>{``}</style>
    </>
  );
};

export default WhatsAppFloat;