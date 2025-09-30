import React from 'react';
import { Shield, Lock, Users, FileText } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-12 w-12 mr-4" />
            <h1 className="text-4xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-xl text-center text-blue-100">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          
          {/* Introduction */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <FileText className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">Products offered by Flight Desk India</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Flight Desk India collects some of your data in the course of the time that you visit the website. We believe that you have read and agreed upon the below stated privacy policy and approaches that we follow while you use the website.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              The data collection is only on the grounds of having the ability to enhance your internet experience. We gather the data entered by you on the website like your location, name and contact information. In certain cases, we may store charging data including its expiry date, card holder's name, and the debit card / credit card number. Aside from the data, for example your seat choices, dinner choices, successive travel or lodging information, along with other predispositions, we might store your trip inclinations sooner or later. Besides, we might gather data that is sourced in the alluding website which directed you here, internet applications being used and IP addresses.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              This Privacy Policy does not assure a control within the information accumulated by outside organizations serving or promoting advertisements.
            </p>
          </div>

          {/* Data Collection */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Users className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">Getting data from alternate sources</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              In addition, we gather data about your activities on collaborating or partner websites with an end goal to improve your experience with us.
            </p>
          </div>

          {/* Automated Information */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Programmed information</h3>
            <p className="text-gray-600 leading-relaxed">
              Programmed data is gathered by us about your P.C, that's Personal PC or tablet, at whatever stage you visit our organization's website. Programmed data, include Referring site, IP address and Internet program programming.
            </p>
          </div>

          {/* External Links */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Outer Links</h3>
            <p className="text-gray-600 leading-relaxed">
              When directed to a site other than www.flightdeskindia.com that is not under the dominion of this Privacy Policy, we won't be accountable for the entrance or control under their security policies and policies. We therefore, encourage you to examine third party websites for their privacy policies before they are used by you.
            </p>
          </div>

          {/* Data Usage */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Lock className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">How can we use your data?</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We utilize particularly sensitive payment information, to process travel services purchases which you would have produced through our website. Data used and is stored for providing travel affirmations on your own orders and for future travel notices, warnings and offers that might interest you. We may also use it for dealing with your prospect website visits, record reacting to your own questions and regulating your involvement with Flight Desk India Your inclinations.
            </p>
          </div>

          {/* Customer Control */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">How do we use your data?</h3>
            <p className="text-gray-600 leading-relaxed">
              As a customer, you can choose not to share the information which we request and opt out from our services. You could change the data you provide to us or the traveling buys you make on our site. You can find controls and your options in the help section of our website. Nevertheless, once we procure customer information, it's to make sure that they have a fantastic experience with their travel bookings plus they get the Ideal potential, personalized arrangements created against their purchases.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Our website employs some security systems and processes that will help ensure maximum potential protection of personal data provided by you. It is still unlikely to procure 100% of the information we get due to multiple party transactions. However, you can make certain that we have put in the Ideal efforts for the security of your data. Our firewalls and disturbance recognition frameworks that are installed affirm disallowance of unapproved individuals.
            </p>
          </div>

          {/* Information Sharing */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Who do we share your information with?</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Your information may be shared by us only when necessary:
            </p>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>(1)</strong> The service suppliers like those providing carriers, accommodation, auto rentals, travels etc., to make sure your travel prerequisites are taken care of. We hold the manner in which they utilize some of the data shared and no immediate control over our providers. We recommend you to examine the Privacy Policies of the supplier you take services from.
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>(2)</strong> Third-party dealers who supply facilities on the web site for instance, the one which provides payment processing and card handling, customer administration, promotions and others.
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>(3)</strong> Our company collaborators who might be involved in supplying our services and products together with us.
                </p>
              </div>
            </div>
          </div>

          {/* Children Safety */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Safety of Children</h3>
            <p className="text-gray-600 leading-relaxed">
              We do not provide traveling benefits or products to children under the age of 13, with no parental assent. No data is employed for purposes other than for specifically responding to their reservations.
            </p>
          </div>

          {/* Secondary Passengers */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Data about secondary Passengers</h3>
            <p className="text-gray-600 leading-relaxed">
              In scenarios where you pose for another person's travel's service purchases, then you will provide the passenger as well as information about yourself you are currently organizing the travel for.
            </p>
          </div>

          {/* Contact Information */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Contact Us</h3>
            <p className="text-gray-600">
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:info@flightdeskindia.com" className="text-blue-600 hover:underline">
                info@flightdeskindia.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;