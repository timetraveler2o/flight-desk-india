import React from 'react';
import { FileText, Users, CreditCard, Calendar, Shield } from 'lucide-react';

const TermsConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <FileText className="h-12 w-12 mr-4" />
            <h1 className="text-4xl font-bold">Terms & Conditions</h1>
          </div>
          <p className="text-xl text-center text-green-100">
            Please read these terms carefully before using our services
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          
          {/* Introduction */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing and using Flight Desk India's website and services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
            </p>
          </div>

          {/* Service Description */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Users className="h-6 w-6 text-green-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">Service Description</h2>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed">
                Flight Desk India operates as a travel booking platform that connects customers with various travel service providers including airlines, hotels, car rental companies, and other travel-related services. We act as an intermediary and do not directly provide travel services.
              </p>
            </div>
          </div>

          {/* Booking Terms */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Calendar className="h-6 w-6 text-green-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">Booking Terms</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Booking Confirmation</h3>
                <p className="text-gray-600">
                  All bookings are subject to availability and confirmation by the respective service providers. A booking is only confirmed when you receive a confirmation email from us.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Accuracy of Information</h3>
                <p className="text-gray-600">
                  You are responsible for ensuring that all information provided during booking is accurate and complete. Any errors may result in booking cancellation or additional charges.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Age Requirements</h3>
                <p className="text-gray-600">
                  You must be at least 18 years old to make a booking. Bookings for minors must be made by a parent or legal guardian.
                </p>
              </div>
            </div>
          </div>

          {/* Payment Terms */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <CreditCard className="h-6 w-6 text-green-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">Payment Terms</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Payment Methods</h3>
                <p className="text-gray-600">
                  We accept major credit cards, debit cards, and other payment methods as displayed on our website. All payments must be made in the currency specified at the time of booking.
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Service Fees</h3>
                <p className="text-gray-600">
                  Service fees and charges will be clearly displayed before payment. These fees are non-refundable unless otherwise specified.
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Price Changes</h3>
                <p className="text-gray-600">
                  Prices are subject to change until payment is completed. We reserve the right to correct pricing errors even after booking confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* User Responsibilities */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Shield className="h-6 w-6 text-green-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">User Responsibilities</h2>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  Ensure all travel documents (passport, visa, etc.) are valid and up-to-date
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  Arrive at airports and other departure points with adequate time
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  Comply with all applicable laws and regulations
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  Review and understand the terms and conditions of service providers
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">•</span>
                  Maintain the confidentiality of your booking information
                </li>
              </ul>
            </div>
          </div>

          {/* Limitations of Liability */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Limitations of Liability</h2>
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed mb-4">
                Flight Desk India's liability is limited to the service fees paid to us. We are not liable for:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Delays, cancellations, or changes made by service providers
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Loss or damage to personal belongings
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Medical emergencies or health-related issues during travel
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Acts of nature, terrorism, or other force majeure events
                </li>
              </ul>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Intellectual Property</h2>
            <p className="text-gray-600 leading-relaxed">
              All content on this website, including text, graphics, logos, and software, is the property of Flight Desk India or its licensors and is protected by copyright and other intellectual property laws.
            </p>
          </div>

          {/* Governing Law */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These terms and conditions are governed by the laws of India. Any disputes arising from these terms will be subject to the exclusive jurisdiction of Indian courts.
            </p>
          </div>

          {/* Changes to Terms */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately upon posting on our website. Continued use of our services constitutes acceptance of the modified terms.
            </p>
          </div>

          {/* Contact Information */}
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Contact Us</h3>
            <p className="text-gray-600">
              If you have any questions about these Terms & Conditions, please contact us at{' '}
              <a href="mailto:info@flightdeskindia.com" className="text-green-600 hover:underline">
                info@flightdeskindia.com
              </a>
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;