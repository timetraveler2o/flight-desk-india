
import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollToTop from './components/ScrollToTop';
import InitialPopup from './components/InitialPopup';

// Route-level code splitting to reduce initial bundle size
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Flights = lazy(() => import('./pages/Flights'));
const Contact = lazy(() => import('./pages/Contact'));
const GreatDeals = lazy(() => import('./pages/GreatDeals'));
const Booking = lazy(() => import('./pages/Booking'));
const USAToIndia = lazy(() => import('./pages/USAToIndia'));
const IndiaToUSA = lazy(() => import('./pages/IndiaToUSA'));
const CanadaToIndia = lazy(() => import('./pages/CanadaToIndia'));
const IndiaToCanada = lazy(() => import('./pages/IndiaToCanada'));
const AustraliaToIndia = lazy(() => import('./pages/AustraliaToIndia'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const CancellationPolicy = lazy(() => import('./pages/CancellationPolicy'));

const App: React.FC = () => {
  const location = useLocation();
  const [showInitialPopup, setShowInitialPopup] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem('initialPopupDismissed');
      if (!dismissed) setShowInitialPopup(true);
    } catch {}
  }, []);

  const handleCloseInitialPopup = () => {
    try { localStorage.setItem('initialPopupDismissed', '1'); } catch {}
    setShowInitialPopup(false);
  };

  return (
    <>
      <ScrollToTop />
      <div className="bg-gray-50 text-gray-800 font-sans">
        <Header />
        <main className="min-h-screen">
          <Suspense fallback={<div className="p-10 text-center text-gray-500">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/flights" element={<Flights />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/great-deals" element={<GreatDeals />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/flights/usa-to-india" element={<USAToIndia />} />
              <Route path="/flights/india-to-usa" element={<IndiaToUSA />} />
              <Route path="/flights/canada-to-india" element={<CanadaToIndia />} />
              <Route path="/flights/india-to-canada" element={<IndiaToCanada />} />
              <Route path="/flights/australia-to-india" element={<AustraliaToIndia />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/terms-conditions" element={<TermsConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/cancellation-policy" element={<CancellationPolicy />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloat />
        {showInitialPopup && (
          <InitialPopup onClose={handleCloseInitialPopup} />
        )}
      </div>
    </>
  );
};

export default App;
