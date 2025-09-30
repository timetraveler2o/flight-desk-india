import React from 'react';
import { XCircle, Clock, AlertTriangle, Info, Phone, Plane, Building, MapPin } from 'lucide-react';

const CancellationPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <XCircle className="h-12 w-12 mr-4" />
            <h1 className="text-4xl font-bold">Cancellation Policy</h1>
          </div>
          <p className="text-xl text-center text-red-100">
            Transparent cancellation procedures to avoid any misunderstanding
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          
          {/* Introduction */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Cancellation Policy Overview</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              To make it transparent and in order to avoid any misunderstanding on the part of customer and Flight Desk India, we present this cancellation policy document which will be applicable on the bookings made with Flight Desk India.
            </p>
            <p className="text-gray-600 leading-relaxed">
              No matter how well we plan, unavoidable circumstances at times make us change/cancel our travel bookings. Though we would like to take a considerate view on rescheduling/cancellation of your booking made with us but given hotel, airline and other supplier limitations, and the kind of industry we operate in, we are obligated to charge the cancellation fees as per the cancellation policy below.
            </p>
          </div>

          {/* General Cancellation Terms */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Info className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">General Cancellation Terms</h2>
            </div>
            
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-800 mb-2">Service Fees</h3>
                    <p className="text-red-700">
                      Flight Desk India service fees are non-refundable and non-transferable under all circumstances.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-800 mb-2">Supplier Terms Apply</h3>
                    <p className="text-red-700">
                      All cancellations are subject to the terms and conditions of the respective service providers (airlines, hotels, etc.).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Flight Tickets Cancellation */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Plane className="h-6 w-6 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Flight Tickets Cancellation Fee</h3>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">(a) Airline Policy Application</h4>
                <p className="text-gray-600">In case of cancellation/date change of flight tickets, respective airline's cancellation policy will apply.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">(b) Service-Specific Policies</h4>
                <p className="text-gray-600">Our Cancellations and Alterations Policies vary by Service and/or Trip sold. They are viewable in writing prior to purchase via email delivered to the purchaser. If those are unclear, please talk to one of our agents at the time of sale or at any other time prior to purchase.</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">(c) Important Terms</h4>
                <p className="text-gray-600 mb-3">All bookings of airline tickets, & vacation packages are non-refundable generally unless specifically described otherwise. Any alteration, transfer, or cancellation relating to airfare, or dynamic packages (flight + hotel) which affect the booked flight(s), will involve charges up to the price of the air tickets bought including, without limitation, all fees, taxes, and charges. All cancellations must be done over the phone only.</p>
                
                <p className="text-gray-600 mb-3">We can accept refund requests only if the following conditions have been met:</p>
                <ul className="space-y-1 text-gray-600 ml-4">
                  <li>(1) Only if the fare rules provide for cancellation and refunds</li>
                  <li>(2) It is not "no show" situation (most "no show" bookings are in-eligible for any waiver from suppliers for refund processing)</li>
                  <li>(3) We are able to receive waivers from suppliers to process the requested cancellation and refund</li>
                </ul>

                <p className="text-gray-600 mt-3">All refund requests are processed in a set format. Once your cancellation request has been submitted with our customer care agent, you will get an email notification acknowledging your request. This acknowledgement does not automatically qualify you for a refund. Based upon the fare rule we work with the airline or other involved suppliers to generate a waiver and process the refund if fare rules allow. Cancellation vary as per fare rules, Refunds may take up to 4-6 business weeks to process.</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">(d) Lowest Fare Promise</h4>
                <p className="text-gray-600">In the unlikely event that you find a lower fare on any other U.S.based website within 4 hours of booking with Flight Desk India, we will credit or refund you the difference. Should you contact us after 4 hours but no later than 24 hours, we will give you a US$50.00 discount on your future booking at Flight Desk India. The Low Fare Promise is strictly subject to availability at the time of the booking.</p>
              </div>
            </div>
          </div>

          {/* Hotel Booking Cancellation */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Building className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Hotel Booking Cancellation Fee</h3>
            </div>
            <div className="bg-green-50 p-6 rounded-lg space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">(a) Hotel Policy Application</h4>
                <p className="text-gray-600">In case of cancellation/date change of hotel booking, respective hotel's cancellation policy will apply.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">(b) Flight Desk India Service Charges</h4>
                <p className="text-gray-600">Apart from the respective hotel's cancellation charges, Flight Desk India charges an amount of $10 per room for domestic and $20 per room for international.</p>
              </div>
            </div>
          </div>

          {/* Holiday Packages Cancellation */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <MapPin className="h-6 w-6 text-purple-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Holiday Packages Cancellation Fee</h3>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-2">25%</div>
                  <div className="text-sm text-gray-600">30 days or more before departure</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-2">50%</div>
                  <div className="text-sm text-gray-600">29 – 20 days before departure</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-2">100%</div>
                  <div className="text-sm text-gray-600">Less than 19 days before departure</div>
                </div>
              </div>
            </div>
          </div>

          {/* Cancellation Process */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Phone className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">How to Cancel Your Booking</h2>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Contact Customer Support</h3>
                    <p className="text-gray-600">Call or email us with your booking reference number</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Verify Booking Details</h3>
                    <p className="text-gray-600">Confirm passenger names, travel dates, and booking information</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Review Cancellation Fees</h3>
                    <p className="text-gray-600">Understand applicable fees and refund amount</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">4</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Confirm Cancellation</h3>
                    <p className="text-gray-600">Receive cancellation confirmation and refund timeline</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Special Circumstances */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Clock className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-800">Special Circumstances</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <h3 className="font-semibold text-yellow-800 mb-3">Medical Emergency</h3>
                <p className="text-yellow-700 mb-2">
                  Cancellations due to medical emergencies may be eligible for waived or reduced fees:
                </p>
                <ul className="text-yellow-700 space-y-1">
                  <li>• Medical certificate required</li>
                  <li>• Must be from registered medical practitioner</li>
                  <li>• Subject to airline/hotel approval</li>
                  <li>• Documentation must be submitted within 48 hours</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-3">Visa Denial</h3>
                <p className="text-blue-700 mb-2">
                  Cancellations due to visa denial may qualify for special consideration:
                </p>
                <ul className="text-blue-700 space-y-1">
                  <li>• Official visa rejection letter required</li>
                  <li>• Must be first-time application</li>
                  <li>• Applicable for international bookings only</li>
                  <li>• Subject to supplier terms and conditions</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Important Notes</h2>
            
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
              <ul className="space-y-3 text-red-800">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Cancellation fees are determined by airlines/hotels, not Flight Desk India
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Group bookings (9+ passengers) have different cancellation terms
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Peak season bookings may have higher cancellation fees
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Promotional fare bookings are typically non-refundable
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Cancellation must be requested before departure/check-in time
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  No-show bookings are not eligible for any refund
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-red-50 p-6 rounded-lg">
            <div className="flex items-center mb-3">
              <Phone className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-xl font-semibold text-gray-800">Need Help with Cancellations?</h3>
            </div>
            <p className="text-gray-600 mb-4">
              For cancellation requests or questions, please contact our customer support team:
            </p>
            <div className="space-y-2">
              <p className="text-gray-700">
                <strong>Phone:</strong> <a href="tel:7347427102" className="text-red-600 hover:underline font-semibold">7347427102 (TOLL FREE)</a>
              </p>
              <p className="text-gray-700">
                <strong>Email:</strong> <a href="mailto:info@flightdeskindia.com" className="text-red-600 hover:underline">info@flightdeskindia.com</a>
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

export default CancellationPolicy;