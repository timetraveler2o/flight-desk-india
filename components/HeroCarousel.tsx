import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { USA_TO_INDIA_SLIDES } from '../constants';

const AUTO_PLAY_MS = 4000;

const HeroCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const start = () => {
      stop();
      timerRef.current = window.setInterval(() => {
        setIndex((i) => (i + 1) % USA_TO_INDIA_SLIDES.length);
      }, AUTO_PLAY_MS);
    };
    const stop = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
    start();
    return stop;
  }, []);

  const prev = () => setIndex((i) => (i - 1 + USA_TO_INDIA_SLIDES.length) % USA_TO_INDIA_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % USA_TO_INDIA_SLIDES.length);

  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl shadow-lg h-[46vh] sm:h-[60vh] md:h-[70vh] max-h-[800px]">
          {USA_TO_INDIA_SLIDES.map((s, i) => (
            <div
              key={s.title}
              className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            >
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://picsum.photos/id/1015/1260/750'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white drop-shadow">International Flight Tickets: USA to India</h2>
                <p className="mt-2 text-sm sm:text-base md:text-lg text-white/90 drop-shadow">{s.priceLabel} — {s.title}</p>
                <div className="mt-4 flex gap-3">
                  <Link to="/great-deals" className="px-4 py-2 rounded-lg bg-brand-blue text-white hover:bg-brand-blue-dark transition" aria-label="View flight deals">
                    View Deals
                  </Link>
                  <Link to="/flights" className="px-4 py-2 rounded-lg bg-white/90 text-brand-blue hover:bg-white transition" aria-label="Search flights">
                    Search Flights
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Controls */}
          <button
            aria-label="Previous slide"
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-brand-blue-dark rounded-full w-10 h-10 grid place-items-center shadow"
          >
            ‹
          </button>
          <button
            aria-label="Next slide"
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-brand-blue-dark rounded-full w-10 h-10 grid place-items-center shadow"
          >
            ›
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {USA_TO_INDIA_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'} border border-white/70`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;