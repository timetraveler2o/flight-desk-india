
import React from 'react';
import { Handshake, Shield, Rocket, Phone } from 'lucide-react';
import { PARTNER_LOGOS } from '../constants';

const About: React.FC = () => {
    return (
        <div className="bg-white">
            {/* Page Header */}
            <section className="bg-brand-blue-dark py-14 text-white text-center bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.8)), url('https://picsum.photos/id/1006/1260/750')"}}>
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold">About Flight Desk India</h1>
                    <p className="text-lg mt-3 max-w-3xl mx-auto">Your trusted partner for budget-friendly travel experiences.</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 md:py-16">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mb-4">Cheapest Airfares, Exceptional Discounts</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Flight Desk India provides you with the cheapest airfares with exceptional discounts. We have designed all the best deals that meet the needs of the clients and make their trips budget-friendly.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            With years of hard work and a team of experts in the trade and travel specialists, we have grown into a reputed and trustworthy company assisting you in the best possible ways by providing you with affordable and pocket-friendly airfare deals.
                        </p>
                    </div>
                    <div className="order-1 md:order-2">
                     <img
                        src={`http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-photo/people-making-payments-with-debit-credit-cards-computer-app-financial-transactions-fintech-business-investment-concept_48369-49527.jpg')}`}
                        srcSet={`http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-photo/people-making-payments-with-debit-credit-cards-computer-app-financial-transactions-fintech-business-investment-concept_48369-49527.jpg?w=360')} 360w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-photo/people-making-payments-with-debit-credit-cards-computer-app-financial-transactions-fintech-business-investment-concept_48369-49527.jpg?w=740')} 740w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-photo/people-making-payments-with-debit-credit-cards-computer-app-financial-transactions-fintech-business-investment-concept_48369-49527.jpg?w=1060')} 1060w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-photo/people-making-payments-with-debit-credit-cards-computer-app-financial-transactions-fintech-business-investment-concept_48369-49527.jpg?w=1480')} 1480w, http://localhost:4000/proxy-image?url=${encodeURIComponent('https://img.freepik.com/premium-photo/people-making-payments-with-debit-credit-cards-computer-app-financial-transactions-fintech-business-investment-concept_48369-49527.jpg?w=2000')} 2000w`}
                        width={626}
                        height={355}
                        alt="people making payments with debit or credit cards in computer app financial transactions fintech business investment concept"
                        fetchPriority="high"
                        sizes="(max-width: 480px) 100vw, (min-aspect-ratio: 626/355) 100%, (max-width: 1096px) calc(100vw - 40px), calc(100vw - 540px)"
                        className="w-full object-contain sm:rounded-xl shadow-2xl"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        crossOrigin="anonymous"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://picsum.photos/id/1011/1260/750'; }}
                     />
                    </div>
                </div>
            </section>
            
             {/* Call to Action */}
             <section className="bg-gray-100">
                <div className="container mx-auto px-4 py-8">
                    <div className="bg-brand-orange text-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                      <div>
                        <h2 className="text-3xl font-bold mb-2">Phone only Flight Deals</h2>
                        <p className="text-lg opacity-90">Get a Quote: UNDER 1 MINUTE</p>
                      </div>
                    <a href="tel:+13232845558" className="mt-3 md:mt-0 inline-flex items-center justify-center bg-white text-brand-orange font-extrabold text-xl py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
                        <Phone size={24} className="mr-3" /> Call Now: 1-888-217-2872
                      </a>
                    </div>
                </div>
             </section>

            {/* Our Values */}
            <section className="py-12 md:py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark">Our Values</h2>
                        <p className="text-gray-600 mt-2">The principles that guide our work.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <ValueCard
                            icon={<Handshake size={32} />}
                            title="Commitment"
                            description="We prioritize the needs and preferences of our customers above all else, striving to provide them with personalized, attentive service and exceptional experiences."
                        />
                        <ValueCard
                            icon={<Shield size={32} />}
                            title="Trust"
                            description="We operate with transparency, honesty, and ethical principles, maintaining the trust of our customers, partners, and team members."
                        />
                        <ValueCard
                            icon={<Rocket size={32} />}
                            title="Courage"
                            description="We are committed to staying ahead of the curve, continuously improving our services, and embracing new technologies and trends to enhance the travel experience."
                        />
                    </div>
                </div>
            </section>
            
            {/* Our Partners */}
            <section className="py-12 bg-blue-50">
                <div className="container mx-auto px-4">
                     <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark">Our Partners</h2>
                        <p className="text-gray-600 mt-2">We work with the most trusted names in the industry.</p>
                    </div>
                    <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
                        {PARTNER_LOGOS.map(partner => (
                            <img
                                key={partner.name}
                                src={partner.logo}
                                alt={partner.name}
                                className="h-10 md:h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 object-contain"
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                crossOrigin="anonymous"
                                onError={(e) => {
                                    e.currentTarget.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='48'><rect width='100%' height='100%' rx='8' fill='%23f3f4f6'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%231e3a8a'>${encodeURIComponent(partner.name)}</text></svg>`;
                                    e.currentTarget.onerror = null;
                                }}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

interface ValueCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="text-white bg-brand-blue inline-block p-3 rounded-full mb-3">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

export default About;
