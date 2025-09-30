
import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { Review } from '../types';

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-full flex flex-col transform hover:scale-105 transition-transform duration-300">
      <div className="flex items-center mb-4">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-12 h-12 rounded-full mr-4 border-2 border-brand-orange-light object-cover"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const initials = (review.name || '?')
              .split(' ')
              .map((n) => n[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();
            e.currentTarget.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23fde68a'/><stop offset='100%' stop-color='%23fb923c'/></linearGradient></defs><rect width='100%' height='100%' rx='24' fill='url(%23g)'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='18' fill='%231e293b'>${encodeURIComponent(initials)}</text></svg>`;
            e.currentTarget.onerror = null;
          }}
        />
        <div>
          <h4 className="font-bold text-gray-800">{review.name}</h4>
          <div className="flex text-yellow-400">
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <StarHalf size={16} fill="currentColor" />
          </div>
        </div>
      </div>
      <h5 className="font-semibold text-brand-blue-dark mb-2">{review.title}</h5>
      <p className="text-gray-600 text-sm flex-grow">"{review.text}"</p>
    </div>
  );
};

export default ReviewCard;
