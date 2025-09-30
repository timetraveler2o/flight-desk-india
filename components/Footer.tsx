
import React from 'react';
import { Link } from 'react-router-dom';
import { TOP_AIRLINES, QUICK_LINKS, LEGAL_LINKS } from '../constants';
import { getImageUrl } from '../images';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
    const FooterLinkColumn: React.FC<{title: string; links: string[]}> = ({ title, links }) => {
        const getLinkPath = (link: string, title: string) => {
            if (title.toLowerCase().includes('legal') || title.toLowerCase().includes('privacy')) {
                // Map legal/privacy links to their respective pages
                switch (link.toLowerCase()) {
                    case 'privacy policy':
                        return '/privacy-policy';
                    case 'disclaimer':
                        return '/disclaimer';
                    case 'terms conditions':
                        return '/terms-conditions';
                    case 'refund policy':
                        return '/refund-policy';
                    case 'cancellation':
                        return '/cancellation-policy';
                    default:
                        return '/flights#top-airlines';
                }
            }
            return '/flights#top-airlines';
        };

        return (
            <div className="h-full">
                <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-6">{title}</h3>
                <ul className="space-y-3">
                    {links.map((link, index) => (
                        <li key={index}>
                            <Link
                                to={getLinkPath(link, title)}
                                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                            >
                                {link}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        );
    };
    
    return (
        <footer className="bg-brand-blue-dark text-white pt-16 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
                    {/* About Section */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="inline-block mb-6" aria-label="Flight Desk India home">
                            <img
                                src={getImageUrl('brand.logo')}
                                alt="Flight Desk India"
                                className="h-32 w-auto select-none"
                                loading="eager"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                crossOrigin="anonymous"
                            />
                        </Link>
                        <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                            Flight Desk India provides you with the cheapest airfares with exceptional discounts. We have designed all the best deals that meet the needs of the clients and make their trips budget-friendly.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="https://www.facebook.com/flightdeskindiadotcom"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit FlightDeskIndia on Facebook"
                                className="text-gray-300 hover:text-white hover:scale-110 transition-all duration-200 p-2 rounded-full hover:bg-blue-600"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="https://www.instagram.com/flightdeskindia/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit FlightDeskIndia on Instagram"
                                className="text-gray-300 hover:text-white hover:scale-110 transition-all duration-200 p-2 rounded-full hover:bg-pink-600"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="https://www.linkedin.com/company/flight-desk-india"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit FlightDeskIndia on LinkedIn"
                                className="text-gray-300 hover:text-white hover:scale-110 transition-all duration-200 p-2 rounded-full hover:bg-blue-700"
                            >
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>
                    
                    {/* Links Sections */}
                    <FooterLinkColumn title="Top Airlines" links={TOP_AIRLINES} />
                    <FooterLinkColumn title="Quick Links" links={QUICK_LINKS} />
                    <FooterLinkColumn title="Legal/Privacy" links={LEGAL_LINKS} />
                </div>

                {/* Contact & Newsletter Section */}
                <div className="border-t border-blue-800 pt-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 text-gray-300">
                        {/* Contact Information */}
                        <div>
                            <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-6">Contact Us</h3>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <Mail size={18} className="mt-1 flex-shrink-0 text-brand-orange" />
                                    <a 
                                        href="mailto:info@flightdeskindia.com" 
                                        className="text-sm hover:text-white transition-colors duration-200"
                                    >
                                        info@flightdeskindia.com
                                    </a>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Phone size={18} className="mt-1 flex-shrink-0 text-brand-orange" />
                                    <div className="space-y-2">
                                        <a 
                                            href="tel:+18882172872" 
                                            className="block text-sm hover:text-white transition-colors duration-200"
                                        >
                                            +1 888 217 2872
                                        </a>
                                        <a 
                                            href="tel:+13232845558" 
                                            className="block text-sm hover:text-white transition-colors duration-200"
                                        >
                                            +1 323 284 5558
                                        </a>
                                        <a 
                                            href="tel:+917986319193" 
                                            className="block text-sm hover:text-white transition-colors duration-200"
                                        >
                                            +91 79863 19193
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Address */}
                        <div>
                            <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-6">India Address</h3>
                            <div className="flex items-start space-x-3">
                                <MapPin size={18} className="mt-1 flex-shrink-0 text-brand-orange" />
                                <p className="text-sm leading-relaxed">
                                    Unit 1, 4th floor, Sushma Infinium, opposite Best Price, Zirakpur, Punjab 140603
                                </p>
                            </div>
                        </div>
                        
                        {/* Newsletter */}
                        <div>
                            <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-6">Join Our Newsletter</h3>
                            <p className="mb-4 text-sm text-gray-300">Get the latest deals and updates!</p>
                            <form className="flex flex-col sm:flex-row gap-3">
                                <input 
                                    type="email" 
                                    placeholder="Your Email" 
                                    className="flex-1 rounded-md px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-orange text-sm"
                                />
                                <button 
                                    type="submit"
                                    className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-3 px-6 rounded-md transition-colors duration-300 text-sm whitespace-nowrap"
                                >
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-blue-800 mt-12 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        © Copyright {new Date().getFullYear()} All Rights Reserved | Flight Desk India Technologies
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
