
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { Phone, Menu, X, ChevronDown, Plane } from 'lucide-react';
import { getImageUrl } from '../images';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isFlightRoutesOpen, setIsFlightRoutesOpen] = useState(false);

  // Helper to get country flag image URL
  const getFlagUrl = (code: string) => `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

  const contactNumbers = [
    { label: 'Toll Free (US) / (CANADA)', number: '+1 888 217 2872', tel: '+18882172872', countries: ['US', 'CA'] },
    { label: 'USA', number: '+1 3232 845 558', tel: '+13232845558', countries: ['US'] },
    { label: 'India', number: '+91 79863 19193', tel: '+917986319193', countries: ['IN'] },
  ];

  const flightRoutes = [
    { label: 'USA to India', route: 'usa-to-india', flag: '🇺🇸 → 🇮🇳' },
    { label: 'India to USA', route: 'india-to-usa', flag: '🇮🇳 → 🇺🇸' },
    { label: 'Canada to India', route: 'canada-to-india', flag: '🇨🇦 → 🇮🇳' },
    { label: 'India to Canada', route: 'india-to-canada', flag: '🇮🇳 → 🇨🇦' },
    { label: 'Australia to India', route: 'australia-to-india', flag: '🇦🇺 → 🇮🇳' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-22 md:h-28">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img
                src={getImageUrl('brand.logo')}
                alt="Flight Desk India"
                className="h-18 sm:h-22 md:h-28 w-auto object-contain select-none scale-[1.15] md:scale-[1.25] -ml-1 sm:-ml-2"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-7">
            {NAV_LINKS.map((link, index) => (
              <React.Fragment key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-base font-medium transition-colors duration-200 hover:text-brand-orange ${
                      isActive ? 'text-brand-orange' : 'text-gray-700'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
                
                {/* USA & CANADA Flight Routes Dropdown - Show after "Flight" */}
                {link.name === 'Flight' && (
                  <div className="relative dropdown-container">
                    <button
                      onClick={() => setIsFlightRoutesOpen(!isFlightRoutesOpen)}
                      className="flex items-center space-x-2 text-base font-medium text-gray-700 hover:text-brand-orange transition-colors duration-200"
                    >
                      <span>USA & CANADA</span>
                      <ChevronDown size={16} className={`transition-transform ${isFlightRoutesOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isFlightRoutesOpen && (
                      <div className="absolute left-0 mt-2 w-56 origin-top-left bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                        <div className="py-2">
                          <div className="px-4 py-2 text-xs font-semibold text-gray-500">Flight Routes</div>
                          {flightRoutes.map((route) => (
                            <Link
                              key={route.route}
                              to={`/flights/${route.route}`}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-gray-800 transition-colors duration-200"
                              onClick={() => setIsFlightRoutesOpen(false)}
                            >
                              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50">
                                <Plane size={16} className="text-blue-600" />
                              </div>
                              <div className="leading-tight flex-1">
                                <div className="font-medium text-sm">{route.label}</div>
                                <div className="text-xs text-gray-500">{route.flag}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          
          {/* Desktop Contact Dropdown */}
          <div className="hidden md:block relative dropdown-container">
            <button
              onClick={() => setIsContactOpen(!isContactOpen)}
              className="flex items-center space-x-2 bg-brand-orange-light text-white px-4 py-2 rounded-full shadow-lg hover:bg-brand-orange transition-colors duration-200"
            >
              <Phone size={18} />
              <span className="font-semibold text-sm whitespace-nowrap">Contact Us</span>
              <ChevronDown size={16} className={`transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
            </button>

            {isContactOpen && (
              <div className="absolute right-0 mt-2 w-64 origin-top-right bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                <div className="py-2">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-500">Toll Free & Regional Numbers</div>
                  {contactNumbers.map((contact) => (
                    <a
                      key={contact.tel}
                      href={`tel:${contact.tel}`}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-gray-800 transition-colors duration-200"
                      onClick={() => setIsContactOpen(false)}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100">
                        {contact.countries.length === 1 ? (
                          <img
                            src={getFlagUrl(contact.countries[0])}
                            alt={`${contact.countries[0]} flag`}
                            className="w-6 h-6 rounded-sm object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div className="flex items-center gap-0.5">
                            <img
                              src={getFlagUrl(contact.countries[0])}
                              alt={`${contact.countries[0]} flag`}
                              className="w-5 h-5 rounded-sm object-contain"
                              loading="lazy"
                              decoding="async"
                            />
                            <img
                              src={getFlagUrl(contact.countries[1])}
                              alt={`${contact.countries[1]} flag`}
                              className="w-5 h-5 rounded-sm object-contain"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                        )}
                      </div>
                      <div className="leading-tight flex-1">
                        <div className="font-semibold text-sm">{contact.label}</div>
                        <div className="text-sm text-gray-600 font-mono">{contact.number}</div>
                      </div>
                      <Phone size={16} className="text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-1.5 rounded-md text-gray-700 hover:text-brand-orange focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 hover:bg-brand-orange-light hover:text-white ${
                    isActive ? 'bg-brand-blue text-white' : 'text-gray-700'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            
            {/* Mobile Flight Routes */}
            <div className="px-3 pt-4">
              <div className="text-sm font-semibold text-gray-500 mb-2">USA & CANADA Flight Routes</div>
              {flightRoutes.map((route) => (
                <Link
                  key={route.route}
                  to={`/flights/${route.route}`}
                  className="flex items-center gap-3 px-3 py-2 mb-2 bg-blue-50 text-gray-800 rounded-lg shadow hover:bg-blue-100 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100">
                    <Plane size={16} className="text-blue-600" />
                  </div>
                  <div className="leading-tight flex-1">
                    <div className="font-medium text-sm">{route.label}</div>
                    <div className="text-xs text-gray-500">{route.flag}</div>
                  </div>
                </Link>
              ))}
            </div>
            
            {/* Mobile Contact Numbers */}
            <div className="px-3 pt-4">
              <div className="text-sm font-semibold text-gray-500 mb-2">Contact Numbers</div>
              {contactNumbers.map((contact) => (
                <a
                  key={contact.tel}
                  href={`tel:${contact.tel}`}
                  className="flex items-center gap-3 px-3 py-2 mb-2 bg-brand-orange text-white rounded-lg shadow hover:bg-brand-orange-dark transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white bg-opacity-20">
                    {contact.countries.length === 1 ? (
                      <img
                        src={getFlagUrl(contact.countries[0])}
                        alt={`${contact.countries[0]} flag`}
                        className="w-5 h-5 rounded-sm object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="flex items-center gap-0.5">
                        <img
                          src={getFlagUrl(contact.countries[0])}
                          alt={`${contact.countries[0]} flag`}
                          className="w-4 h-4 rounded-sm object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                        <img
                          src={getFlagUrl(contact.countries[1])}
                          alt={`${contact.countries[1]} flag`}
                          className="w-4 h-4 rounded-sm object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                  </div>
                  <div className="leading-tight flex-1">
                    <div className="font-semibold text-sm">{contact.label}</div>
                    <div className="text-xs opacity-90 font-mono">{contact.number}</div>
                  </div>
                  <Phone size={16} className="text-white opacity-80" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
