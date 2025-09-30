import React from 'react';

interface DateSelectorProps {
  departureDate: Date | null;
  returnDate: Date | null;
  isRoundTrip: boolean;
  onDepartureChange: (date: Date) => void;
  onReturnChange: (date: Date) => void;
  onDone: () => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({
  departureDate,
  returnDate,
  isRoundTrip,
  onDepartureChange,
  onReturnChange,
  onDone,
}) => {

  const toInputString = (date: Date | null) => date ? date.toISOString().split('T')[0] : '';
  
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="departure" className="block text-sm font-medium text-gray-700 mb-1">
          Departure Date
        </label>
        <input
          type="date"
          id="departure"
          value={toInputString(departureDate)}
          onChange={(e) => onDepartureChange(new Date(e.target.value))}
          min={toInputString(new Date())}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>

      {isRoundTrip && (
        <div>
          <label htmlFor="return" className="block text-sm font-medium text-gray-700 mb-1">
            Return Date
          </label>
          <input
            type="date"
            id="return"
            value={toInputString(returnDate)}
            onChange={(e) => onReturnChange(new Date(e.target.value))}
            min={toInputString(departureDate || new Date())}
            disabled={!departureDate}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 disabled:bg-gray-100"
          />
        </div>
      )}

      <button
        onClick={onDone}
        className="w-full bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
      >
        Done
      </button>
    </div>
  );
};

export default DateSelector;
