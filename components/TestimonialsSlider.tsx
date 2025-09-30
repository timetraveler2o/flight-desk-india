import React, { useEffect, useState } from 'react';
import ReviewCard from './ReviewCard';
import { Review } from '../types';

interface Props {
  reviews: Review[];
  autoPlayMs?: number;
}

const TestimonialsSlider: React.FC<Props> = ({ reviews, autoPlayMs = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisible = () => {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCount(3); // lg and above
      else if (w >= 768) setVisibleCount(2); // md
      else setVisibleCount(1); // mobile
    };
    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  useEffect(() => {
    if (!reviews || reviews.length === 0) return;
    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, autoPlayMs);
    return () => clearInterval(id);
  }, [reviews, autoPlayMs]);

  if (!reviews || reviews.length === 0) return null;

  const translatePercent = (currentIndex * 100) / visibleCount;

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${translatePercent}%)` }}
        >
          {reviews.map((review, idx) => (
            <div key={idx} style={{ width: `${100 / visibleCount}%` }} className="flex-shrink-0 p-2">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSlider;