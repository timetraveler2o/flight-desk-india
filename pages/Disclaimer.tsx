import React from 'react';
import { AlertTriangle, Shield, Info, User } from 'lucide-react';

const Disclaimer: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <AlertTriangle className="h-12 w-12 mr-4" />
            <h1 className="text-4xl font-bold">Disclaimer</h1>
          </div>
          <p className="text-xl text-center text-orange-100">
            Important information about our services and limitations
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          
          {/* Introduction */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Important Notice</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We shall not be associated or considered as an airline or an ally of any of the airlines. The branding done under our name is only for communicative purposes and does not signify our involvement with any of the airlines or any other organization.
            </p>
          </div>

          {/* Service Limitations */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-orange-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Service Limitations</h3>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg space-y-4">
              <p className="text-gray-700">
                flightdeskindia.com shall not be liable to perform the services, in the case of a failure on the part of the suppliers, including but not restricted to services like airlines, hotels, car rentals, railroads, cruise lines, offered by agencies, tour operators, and consolidators.
              </p>
              <p className="text-gray-700">
                flightdeskindia.com does not ensure the services provided by any of the suppliers, nor does it assure the financial position of such suppliers or refund to be made as a result of their financial positions for any of the losses experienced by customers.
              </p>
              <p className="text-gray-700">
                We do not have a control over and assume no liability for the activities of the suppliers, so cancellation of the already issued tickets may involve a penalty over refunds.
              </p>
            </div>
          </div>

          {/* Liability Limitations */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Shield className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Liability Limitations</h3>
            </div>
            <div className="bg-red-50 p-6 rounded-lg space-y-4">
              <p className="text-gray-700">
                In case that a supplier defaults prior to providing a service to the customer who has made the payment, the sole recourse for reimbursement shall lie with the defaulting supplier or the insurance covering such defaults, if any. Also, in such cases where a supplier defaults before providing the services, a customer can pursue any resort, as permitted by law, for refund from the supplier.
              </p>
              <p className="text-gray-700">
                flightdeskindia.com shoulders no accountability for service actions performed outside the control of Verto Travels or its employees. We shall not be liable for any act of error, injury, omission, damage, loss, accident, delay, irregularity, non-performance or any consequence thereof, which may have arised as a result of neglect or evasion by any of the suppliers of the respective travel products.
              </p>
              <p className="text-gray-700">
                flightdeskindia.com acts merely as a bureau providing value added travel facilities to consumers and retail travel agents, which makes it non-liable for any fluctuation or change in price, booking or schedule for any of the travel services, which may occur following payment for such services.
              </p>
            </div>
          </div>

          {/* Additional Terms */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <User className="h-6 w-6 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Additional Terms</h3>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg space-y-4">
              <p className="text-gray-700">
                Although some tickets might have a Bulk fare or a specific value printed on them, which may be dissimilar (lower or higher) to the fare collected, flightdeskindia.com has no control over the printed prices on the tickets and should not be held responsible for a difference.
              </p>
              <p className="text-gray-700">
                Discounts offered on the website will be subject to factors such as the Airline used, destination, class of service, time of the year, flight load, minimum stay requirements and the advance notice provided.
              </p>
              <p className="text-gray-700">
                flightdeskindia.com does not validate, promote or endorse any external products and services which may or may not be advertised on the website by outside advertisers.
              </p>
              <p className="text-gray-700">
                flightdeskindia.com authorizes that it offers the highest standards of travel products and service in the trade and practices right care in selecting suppliers, so as to ensure maximum safety against such defaults to our customers. Please refer to our Terms and Conditions for more details.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Need Assistance?</h3>
            <p className="mb-2">For any questions regarding this disclaimer, please contact us:</p>
            <p className="font-medium">Email: support@flightdeskindia.com</p>
            <p className="font-medium">Phone: +91-XXXXXXXXXX</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;