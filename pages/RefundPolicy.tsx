import React from 'react';
import { RefreshCw, Clock, AlertTriangle, Info, Phone, CreditCard } from 'lucide-react';

const RefundPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <RefreshCw className="h-12 w-12 mr-4" />
            <h1 className="text-4xl font-bold">Refund Policy</h1>
          </div>
          <p className="text-xl text-center text-green-100">
            Understanding our refund procedures and conditions
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          
          {/* Important Notice */}
          <div className="mb-8 bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <div className="flex items-center mb-3">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
              <h2 className="text-xl font-semibold text-red-800">Important Notice</h2>
            </div>
            <p className="text-red-700 font-medium">
              All Bookings made Through Flight Desk India are Absolutely Non Refundable & Any Cancellation, If Occurs will be Considered Non Refundable, But all reservations will be Amendable so Bookings can be amended by paying a Penalty + Airline Charges + Fare Difference which may vary from booking to booking.
            </p>
          </div>

          {/* Amendment Information */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <CreditCard className="h-6 w-6 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Amendment Process</h3>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-4">
                To amend/cancel your ticket offline, contact Flight Desk India Customer Support Team 24×7 at <strong className="text-blue-600">7347427102 (TOLL FREE)</strong>. Please refer to airline specific amendment and cancellation policy while using Flight Desk India.
              </p>
            </div>
          </div>

          {/* Cancellation/Amendment Charges */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Clock className="h-6 w-6 text-orange-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">What are the cancellation/amendment charges?</h3>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg space-y-4">
              <p className="text-gray-700">
                Cancellation and/or amendment of airline tickets shall at all times be subject to fees/charges/levies/payments as may be levied/payable to the relevant airline/carrier in accordance with such relevant airline/carrier cancellation/refund policy. Prior to booking tickets, you must acquaint yourself with the relevant airline/carrier cancellation/refund policy with respect to the ticket to be booked by you.
              </p>
              
              <p className="text-gray-700">
                Any cancellation/amendment fees/charges/levies/payments levied by/payable to the relevant airline shall be to your account. Except to the extent stated in the individual airline/carrier terms and conditions or otherwise applicable to specific tickets booked/issued, cancellation fee are payable as follows.
              </p>

              <p className="text-gray-700">
                To amend/cancel your ticket offline, contact Flight Desk India Customer Care at <strong className="text-orange-600">7347427102</strong>. For all offline cancellation of flights, over and above the airline's own cancellation charge will apply. While for international flight bookings a standard fee per person would be charged, over and above the airline's own cancellation charge.
              </p>

              <p className="text-gray-700">
                The customer must read individual airline specific terms and conditions in order to find out if the ticket proposed to be booked/purchased is subject to any additional cancellation fee or charge and Flight Desk India assumes no liability whatsoever in this regard.
              </p>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Info className="h-6 w-6 text-purple-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Additional Information</h3>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg space-y-4">
              <p className="text-gray-700">
                Flight Desk India acts as an intermediary between customers and airlines. All bookings are subject to the terms and conditions of the respective airlines and service providers.
              </p>
              
              <p className="text-gray-700">
                While we strive to provide the best service possible, please understand that our non-refundable policy helps us maintain competitive pricing and continue offering quality travel services.
              </p>

              <p className="text-gray-700">
                For any queries regarding amendments or changes to your booking, our customer support team is available 24/7 to assist you with the process.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="flex items-center mb-3">
              <Phone className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Need Help?</h3>
            </div>
            <p className="text-gray-600 mb-4">
              For any queries regarding bookings, amendments, or cancellations, please contact our customer support team:
            </p>
            <div className="space-y-2">
              <p className="text-gray-700">
                <strong>Phone:</strong> <a href="tel:7347427102" className="text-green-600 hover:underline font-semibold">7347427102 (TOLL FREE)</a>
              </p>
              <p className="text-gray-700">
                <strong>Email:</strong> <a href="mailto:info@flightdeskindia.com" className="text-green-600 hover:underline">info@flightdeskindia.com</a>
              </p>
              <p className="text-gray-700">
                <strong>Availability:</strong> 24×7 Customer Support
              </p>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;