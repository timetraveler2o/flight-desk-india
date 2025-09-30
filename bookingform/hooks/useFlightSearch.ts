import { useReducer } from 'react';
import { TripType, FareType, Airport, Passengers, CabinClass } from '../types';

type State = {
  from: Airport | null;
  to: Airport | null;
  departureDate: Date | null;
  returnDate: Date | null;
  passengers: Passengers;
  cabinClass: CabinClass;
  tripType: TripType;
  fareType: FareType;
  nonStop: boolean;
  name: string;
  email: string;
  phone: string;
};

type Action =
  | { type: 'SET_FROM'; payload: Airport }
  | { type: 'SET_TO'; payload: Airport }
  | { type: 'SWAP_LOCATIONS' }
  | { type: 'SET_DEPARTURE_DATE'; payload: Date | null }
  | { type: 'SET_RETURN_DATE'; payload: Date | null }
  | { type: 'SET_PASSENGERS'; payload: Passengers }
  | { type: 'SET_CABIN_CLASS'; payload: CabinClass }
  | { type: 'SET_TRIP_TYPE'; payload: TripType }
  | { type: 'SET_FARE_TYPE'; payload: FareType }
  | { type: 'TOGGLE_NON_STOP' }
  | { type: 'SET_USER_DETAILS'; payload: { field: 'name' | 'email' | 'phone'; value: string } }
  | { type: 'RESET_FORM' };

const initialState: State = {
  from: { code: 'DEL', name: 'Indira Gandhi International Airport', city: 'New Delhi' },
  to: { code: 'BOM', name: 'Chhatrapati Shivaji Maharaj International Airport', city: 'Mumbai' },
  departureDate: new Date('2025-10-01'),
  returnDate: null,
  passengers: {
    adults: 1,
    children: 0,
    infants: 0,
  },
  cabinClass: CabinClass.Economy,
  tripType: TripType.OneWay,
  fareType: FareType.Regular,
  nonStop: false,
  name: '',
  email: '',
  phone: '',
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_FROM':
      return { ...state, from: action.payload };
    case 'SET_TO':
      return { ...state, to: action.payload };
    case 'SWAP_LOCATIONS':
      return { ...state, from: state.to, to: state.from };
    case 'SET_DEPARTURE_DATE':
      return { ...state, departureDate: action.payload };
    case 'SET_RETURN_DATE':
      return { ...state, returnDate: action.payload };
    case 'SET_PASSENGERS':
      return { ...state, passengers: action.payload };
    case 'SET_CABIN_CLASS':
      return { ...state, cabinClass: action.payload };
    case 'SET_TRIP_TYPE':
      const newTripType = action.payload;
      return { 
        ...state, 
        tripType: newTripType,
        // Reset return date if switching to one-way
        returnDate: newTripType === TripType.OneWay ? null : state.returnDate 
      };
    case 'SET_FARE_TYPE':
      return { ...state, fareType: action.payload };
    case 'TOGGLE_NON_STOP':
        return { ...state, nonStop: !state.nonStop };
    case 'SET_USER_DETAILS':
        return { ...state, [action.payload.field]: action.payload.value };
    case 'RESET_FORM':
        return { ...initialState };
    default:
      return state;
  }
}

export const useFlightSearch = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return { state, dispatch };
};