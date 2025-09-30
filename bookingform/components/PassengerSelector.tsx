import React from 'react';
import { Passengers, CabinClass } from '../types';
import { UserIcon, ChildIcon, BabyIcon } from './Icons';


interface PassengerCounterProps {
    label: string;
    description: string;
    count: number;
    onIncrement: () => void;
    onDecrement: () => void;
    icon: React.ReactNode;
    min?: number;
    max?: number;
  }
  
  const PassengerCounter: React.FC<PassengerCounterProps> = ({
    label,
    description,
    count,
    onIncrement,
    onDecrement,
    icon,
    min = 0,
    max = 9,
  }) => {
    return (
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center space-x-3">
            <div className="text-red-500">{icon}</div>
            <div>
                <p className="font-semibold text-gray-800">{label}</p>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onDecrement}
            disabled={count <= min}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            aria-label={`Decrease ${label}`}
          >
            −
          </button>
          <span className="w-8 text-center font-medium text-lg text-gray-900" aria-live="polite">{count}</span>
          <button
            type="button"
            onClick={onIncrement}
            disabled={count >= max}
            className="w-8 h-8 rounded-full border border-red-500 bg-red-50 flex items-center justify-center text-red-600 hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
            aria-label={`Increase ${label}`}
          >
            +
          </button>
        </div>
      </div>
    );
  };


interface PassengerSelectorProps {
  passengers: Passengers;
  cabinClass: CabinClass;
  onPassengerChange: (type: keyof Passengers, value: number) => void;
  onCabinClassChange: (value: CabinClass) => void;
  onDone: () => void;
}

const PassengerSelector: React.FC<PassengerSelectorProps> = ({
  passengers,
  cabinClass,
  onPassengerChange,
  onCabinClassChange,
  onDone,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-base font-semibold text-gray-600 mb-2">Passengers</h4>
        <div className="divide-y divide-gray-200">
            <PassengerCounter 
                label="Adults"
                description="12+ years"
                count={passengers.adults}
                onIncrement={() => onPassengerChange('adults', passengers.adults + 1)}
                onDecrement={() => onPassengerChange('adults', passengers.adults - 1)}
                icon={<UserIcon className="w-6 h-6" />}
                min={1}
            />
            <PassengerCounter 
                label="Children"
                description="2-11 years"
                count={passengers.children}
                onIncrement={() => onPassengerChange('children', passengers.children + 1)}
                onDecrement={() => onPassengerChange('children', passengers.children - 1)}
                icon={<ChildIcon className="w-6 h-6" />}
            />
            <PassengerCounter 
                label="Infants"
                description="Under 2 years"
                count={passengers.infants}
                onIncrement={() => onPassengerChange('infants', passengers.infants + 1)}
                onDecrement={() => onPassengerChange('infants', passengers.infants - 1)}
                icon={<BabyIcon className="w-6 h-6" />}
            />
        </div>
      </div>
      <div>
        <h4 className="text-base font-semibold text-gray-600 mb-2">Cabin Class</h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(CabinClass).map(cc => (
            <label key={cc} className={`p-3 border rounded-lg cursor-pointer text-center transition-colors ${cabinClass === cc ? 'bg-red-50 border-red-500 text-red-600 font-semibold' : 'border-gray-300 hover:border-gray-400'}`}>
              <input
                type="radio"
                name="cabinClass"
                value={cc}
                checked={cabinClass === cc}
                onChange={() => onCabinClassChange(cc)}
                className="sr-only"
              />
              {cc}
            </label>
          ))}
        </div>
      </div>
      <button
        onClick={onDone}
        className="w-full bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
      >
        Done
      </button>
    </div>
  );
};

export default PassengerSelector;
