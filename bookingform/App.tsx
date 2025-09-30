import React, { useState, useMemo } from 'react';
import { TripType, FareType, Airport, CabinClass } from './types';
import { SwapHorizontalIcon, ChevronDownIcon, CloseIcon } from './components/Icons';
import { useFlightSearch } from './hooks/useFlightSearch';
import { airports } from './data/airports';
import Modal from './components/Modal';
import LocationSelector from './components/LocationSelector';
import DateSelector from './components/DateSelector';
import PassengerSelector from './components/PassengerSelector';


const SearchField: React.FC<{ label: string; value: string; subValue: string; hasDropdown?: boolean; align?: 'left' | 'right', onClick?: () => void }> = ({ label, value, subValue, hasDropdown = true, align = 'left', onClick }) => (
  <div className={`cursor-pointer group h-full flex flex-col justify-center text-${align} p-2`} onClick={onClick}>
    <p className={`text-sm text-gray-500 flex items-center ${align === 'right' ? 'justify-end' : ''}`}>
      {label}
      {hasDropdown && <ChevronDownIcon className="w-4 h-4 ml-1 opacity-70" />}
    </p>
    <p className="text-3xl font-bold text-black truncate">{value}</p>
    <p className="text-sm text-gray-600 truncate">{subValue}</p>
  </div>
);

const FareTypeRadio: React.FC<{ id: string; name: string; value: FareType; label: string; subLabel: string; checked: boolean; onChange: (value: FareType) => void; }> = ({ id, name, value, label, subLabel, checked, onChange }) => (
  <label htmlFor={id} className={`flex items-center space-x-2 p-2.5 pr-4 border rounded-lg cursor-pointer transition-colors ${checked ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'}`}>
    <input
      type="radio"
      id={id}
      name={name}
      value={value}
      checked={checked}
      onChange={() => onChange(value)}
      className="hidden"
    />
    <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${checked ? 'border-red-500' : 'border-gray-400'}`}>
      {checked && <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>}
    </span>
    <div>
      <p className="text-sm font-medium text-gray-800">{label}</p>
      <p className="text-xs text-gray-500">{subLabel}</p>
    </div>
  </label>
);


const App: React.FC = () => {
  const { state, dispatch } = useFlightSearch();
  const { from, to, departureDate, returnDate, passengers, cabinClass, tripType, fareType, nonStop, name, email, phone } = state;

  const [activeModal, setActiveModal] = useState<'from' | 'to' | 'date' | 'passenger' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatDate = (date: Date | null) => {
    if (!date) return { main: 'Select Date', sub: 'Tap to select' };
    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear().toString().slice(-2);
    return {
      main: `${day} ${month}'${year}`,
      sub: date.toLocaleString('en-US', { weekday: 'long' })
    };
  };

  const passengerSummary = useMemo(() => {
    const total = passengers.adults + passengers.children + passengers.infants;
    return `${total} Traveller${total > 1 ? 's' : ''}`;
  }, [passengers]);

  const handleInquiry = async () => {
    if (!from || !to || !name || !email || !phone) {
      setError('Please fill in all required fields: departure, destination, name, email, and phone number.');
      return;
    }
    setIsLoading(true);
    setError(null);

    // Simulate inquiry submission
    try {
      // In a real application, this would send the inquiry to your backend
      const inquiryData = {
        from: from,
        to: to,
        departureDate: departureDate,
        returnDate: returnDate,
        passengers: passengers,
        cabinClass: cabinClass,
        tripType: tripType,
        fareType: fareType,
        nonStop: nonStop,
        customerDetails: {
          name: name,
          email: email,
          phone: phone
        },
        timestamp: new Date().toISOString()
      };

      console.log('Inquiry submitted:', inquiryData);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      alert('Thank you for your inquiry! We will contact you shortly with the best flight options and pricing.');
      
      // Reset form after successful submission
      dispatch({ type: 'RESET_FORM' });
      
    } catch (e) {
      console.error(e);
      setError('Sorry, we couldn\'t submit your inquiry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-4 font-sans">
      <div className="w-full max-w-6xl mx-auto bg-[#fdf2f2] rounded-2xl shadow-lg p-6 space-y-5">
        
        <div className="flex items-center space-x-6">
          {[
            { id: TripType.OneWay, label: 'One Way' },
            { id: TripType.RoundTrip, label: 'Round Trip' },
            { id: TripType.MultiCity, label: 'Multi City' },
          ].map((item) => (
            <label key={item.id} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tripType"
                value={item.id}
                checked={tripType === item.id}
                onChange={() => dispatch({ type: 'SET_TRIP_TYPE', payload: item.id })}
                className="hidden peer"
              />
              <span className={`w-4 h-4 border-2 rounded-full flex items-center justify-center transition-colors ${tripType === item.id ? 'border-red-600' : 'border-gray-400'}`}>
                 <span className="w-2 h-2 rounded-full bg-red-600 transform scale-0 peer-checked:scale-100 transition-transform"></span>
              </span>
              <span className={`font-medium ${tripType === item.id ? 'text-red-600' : 'text-gray-700'}`}>{item.label}</span>
            </label>
          ))}
        </div>
        
        <div className="flex items-stretch shadow-lg rounded-xl">
            <div className="flex-grow bg-white rounded-l-xl p-2 flex flex-col lg:flex-row items-stretch divide-x divide-gray-200">
                <div className="flex-1 flex items-center relative px-4">
                    <div className="w-full flex-1" onClick={() => setActiveModal('from')}>
                        <SearchField label="Departure From" value={from?.city || 'Select'} subValue={from ? `${from.code}, ${from.name}` : 'Select departure city'} hasDropdown={false} />
                    </div>
                    <button 
                        className="w-9 h-9 bg-white border border-gray-300 rounded-full flex items-center justify-center text-red-500 hover:shadow-md transition-shadow shrink-0 absolute left-1/2 -translate-x-1/2 z-10"
                        aria-label="Swap locations"
                        onClick={() => dispatch({type: 'SWAP_LOCATIONS'})}
                    >
                        <SwapHorizontalIcon className="w-5 h-5" />
                    </button>
                    <div className="w-full flex-1" onClick={() => setActiveModal('to')}>
                        <SearchField label="Going To" value={to?.city || 'Select'} subValue={to ? `${to.code}, ${to.name}` : 'Select arrival city'} hasDropdown={false} align="right"/>
                    </div>
                </div>
                
                <div className="flex-[1.5] flex items-stretch divide-x divide-gray-200">
                    <div className="flex-1 px-4" onClick={() => setActiveModal('date')}>
                        <SearchField label="Departure Date" value={formatDate(departureDate).main} subValue={formatDate(departureDate).sub} />
                    </div>
                    <div className="flex-1 px-4" onClick={() => setActiveModal('date')}>
                        {tripType === TripType.OneWay ? (
                            <div className="h-full flex flex-col items-start justify-center cursor-pointer p-2">
                                    <p className="text-sm text-gray-500 flex items-center">Return Date <ChevronDownIcon className="w-4 h-4 ml-1 opacity-70" /></p>
                                    <p className="text-sm text-blue-600 font-medium leading-tight mt-1">Book Round Trip<br/>to save extra</p>
                            </div>
                        ) : (
                            <SearchField label="Return Date" value={formatDate(returnDate).main} subValue={formatDate(returnDate).sub} />
                        )}
                    </div>
                    <div className="flex-1 px-4" onClick={() => setActiveModal('passenger')}>
                        <SearchField label="Travellers & Class" value={passengerSummary} subValue={cabinClass} />
                    </div>
                </div>
            </div>
            <button 
              className="bg-red-600 text-white font-bold px-10 rounded-r-xl hover:bg-red-700 transition-colors text-xl disabled:bg-red-400"
              onClick={handleInquiry}
              disabled={isLoading}
            >
                {isLoading ? 'Submitting...' : 'Submit Inquiry'}
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => dispatch({ type: 'SET_USER_DETAILS', payload: { field: 'name', value: e.target.value } })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => dispatch({ type: 'SET_USER_DETAILS', payload: { field: 'email', value: e.target.value } })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => dispatch({ type: 'SET_USER_DETAILS', payload: { field: 'phone', value: e.target.value } })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
           {[
             {id: FareType.Regular, label: "Regular", sub: "Regular Fares"},
             {id: FareType.Student, label: "Student", sub: "Extra Baggage"},
             {id: FareType.ArmedForces, label: "Armed Forces", sub: "Extra Discount"},
             {id: FareType.SeniorCitizen, label: "Senior Citizen", sub: "Extra Discount"},
           ].map(fare => (
             <FareTypeRadio
                key={fare.id}
                id={fare.id}
                name="fareType"
                value={fare.id}
                label={fare.label}
                checked={fareType === fare.id}
                onChange={(payload) => dispatch({type: 'SET_FARE_TYPE', payload})}
                subLabel={fare.sub}
             />
           ))}
           <div className="flex-grow"></div>
           <label className="flex items-center space-x-2 cursor-pointer">
             <input type="checkbox" checked={nonStop} onChange={() => dispatch({type: 'TOGGLE_NON_STOP'})} className="w-4 h-4 rounded border-gray-400 text-red-600 focus:ring-red-500" />
             <span className="text-gray-700 font-medium">Non-Stop Flights</span>
           </label>
        </div>
      </div>

      {error && <div className="mt-6 text-red-600 font-semibold bg-red-100 p-4 rounded-lg">{error}</div>}
      
      {isLoading && <div className="mt-8 text-lg font-semibold">Submitting your inquiry...</div>}
      
      <Modal isOpen={!!activeModal} onClose={() => setActiveModal(null)}>
        {activeModal === 'from' && (
          <LocationSelector
            airports={airports}
            onSelect={(airport) => {
              dispatch({ type: 'SET_FROM', payload: airport });
              setActiveModal(null);
            }}
            title="Departure From"
          />
        )}
        {activeModal === 'to' && (
          <LocationSelector
            airports={airports}
            onSelect={(airport) => {
              dispatch({ type: 'SET_TO', payload: airport });
              setActiveModal(null);
            }}
            title="Going To"
          />
        )}
        {activeModal === 'date' && (
          <DateSelector
            departureDate={departureDate}
            returnDate={returnDate}
            isRoundTrip={tripType === TripType.RoundTrip}
            onDepartureChange={(date) => dispatch({ type: 'SET_DEPARTURE_DATE', payload: date })}
            onReturnChange={(date) => dispatch({ type: 'SET_RETURN_DATE', payload: date })}
            onDone={() => setActiveModal(null)}
          />
        )}
        {activeModal === 'passenger' && (
          <PassengerSelector 
            passengers={passengers}
            cabinClass={cabinClass}
            onPassengerChange={(type, value) => dispatch({type: 'SET_PASSENGERS', payload: { ...passengers, [type]: value }})}
            onCabinClassChange={(value) => dispatch({type: 'SET_CABIN_CLASS', payload: value})}
            onDone={() => setActiveModal(null)}
          />
        )}
      </Modal>

    </div>
  );
};

export default App;