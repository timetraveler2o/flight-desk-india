
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
    const [isChecked, setIsChecked] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you shortly.');
    };

    return (
        <div className="bg-white">
             {/* Page Header */}
            <section className="bg-brand-blue-dark py-20 text-white text-center bg-cover bg-center" style={{backgroundImage: "linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.8)), url('https://picsum.photos/id/1007/1260/750')"}}>
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold">Get In Touch</h1>
                    <p className="text-lg mt-4 max-w-3xl mx-auto">We're here to help you with all your travel needs. Contact us anytime.</p>
                </div>
            </section>
            
            {/* Main Content */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold text-brand-blue-dark mb-8">Our Offices</h2>
                        <div className="space-y-8">
                            <AddressCard title="USA Address" address="Explore Wisely LLC 7260AZURE SR STE 140 4082 Las Vegas NV 81930" />
                            <AddressCard title="Australia Address" address="Five associations PTY LTD, 43 Strickland Avenue Mill park, Victoria 3082" />
                            <AddressCard title="Canada Address" address="Five Association Consulting INC. 8332 Mayday link SW Edmonton AB T6X2K9" />
                            <AddressCard title="India Address" address="Unit 1, 4th floor, Sushma Infinium, opposite Best Price, Zirakpur, Punjab 140603" />
                        </div>
                        <div className="mt-12">
                             <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">Contact Details</h3>
                             <div className="space-y-3 text-lg text-gray-700">
                    <p className="flex items-center"><Phone size={20} className="mr-3 text-brand-orange" /> <a href="tel:+13232845558" className="hover:text-brand-orange">+1 888 217 2872</a></p>
                                 <p className="flex items-center"><Phone size={20} className="mr-3 text-brand-orange" /> <a href="tel:+3232845558" className="hover:text-brand-orange">+1 3232 845 558</a></p>
                                 <p className="flex items-center"><Phone size={20} className="mr-3 text-brand-orange" /> <a href="tel:+917986319193" className="hover:text-brand-orange">+91 79863 19193</a></p>
                                 <p className="flex items-center"><Mail size={20} className="mr-3 text-brand-orange" /> <a href="mailto:info@flightdeskindia.com" className="hover:text-brand-orange">info@flightdeskindia.com</a></p>
                             </div>
                        </div>
                         <div className="mt-12">
                             <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">Follow Us</h3>
                            <div className="flex space-x-4">
                                <a
                                    href="https://www.facebook.com/flightdeskindiadotcom"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Visit FlightDeskIndia on Facebook"
                                    className="text-brand-blue hover:text-brand-orange transition-colors duration-200"
                                >
                                    <Facebook size={32} />
                                </a>
                                <a
                                    href="https://www.instagram.com/flightdeskindia/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Visit FlightDeskIndia on Instagram"
                                    className="text-brand-blue hover:text-brand-orange transition-colors duration-200"
                                >
                                    <Instagram size={32} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/company/flight-desk-india"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Visit FlightDeskIndia on LinkedIn"
                                    className="text-brand-blue hover:text-brand-orange transition-colors duration-200"
                                >
                                    <Linkedin size={32} />
                                </a>
                            </div>
                         </div>
                    </div>
                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-200">
                        <h2 className="text-3xl font-bold text-brand-blue-dark mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <InputField label="Name" name="name" type="text" placeholder="Your Full Name" />
                            <InputField label="Email" name="email" type="email" placeholder="your.email@example.com" />
                            <InputField label="Phone Number" name="phone" type="tel" placeholder="+1 (555) 123-4567" />
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea id="message" name="message" rows={4} placeholder="How can we help you?" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue-light focus:border-transparent transition"></textarea>
                            </div>
                            <div className="flex items-start">
                                <input id="sms-opt-in" type="checkbox" checked={isChecked} onChange={() => setIsChecked(!isChecked)} className="h-4 w-4 text-brand-blue focus:ring-brand-blue-light border-gray-300 rounded mt-1" />
                                <label htmlFor="sms-opt-in" className="ml-3 text-xs text-gray-500">
                                By checking this box, you agree to receive text messages related to Flight Booking from (Explore wisely). Reply STOP to opt-out at any time. Text HELP to (+1888-2172-872) for assistance. Messages and data rates may apply. Message frequency may vary. For more information, please refer to our privacy policy and SMS Terms and Conditions on our website.
                                </label>
                            </div>
                             <button type="submit" className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold py-3 px-4 rounded-lg text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

const AddressCard: React.FC<{title: string; address: string}> = ({title, address}) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-orange-100 rounded-full">
            <MapPin className="h-6 w-6 text-brand-orange" />
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="text-gray-600">{address}</p>
        </div>
    </div>
);

const InputField: React.FC<{label: string; name: string; type: string; placeholder: string}> = ({label, name, type, placeholder}) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input type={type} id={name} name={name} placeholder={placeholder} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue-light focus:border-transparent transition" />
    </div>
);

export default Contact;
