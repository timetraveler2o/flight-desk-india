export enum TripType {
  OneWay = 'one-way',
  RoundTrip = 'round-trip',
  MultiCity = 'multi-city',
}

export enum FareType {
  Regular = 'regular',
  Student = 'student',
  ArmedForces = 'armed-forces',
  SeniorCitizen = 'senior-citizen',
}

export type Airport = {
  code: string;
  name: string;
  city: string;
};

export type Passengers = {
  adults: number;
  children: number;
  infants: number;
};

export enum CabinClass {
  Economy = 'Economy',
  PremiumEconomy = 'Premium Economy',
  Business = 'Business',
  First = 'First',
}

export type Flight = {
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: string;
  };
  arrival: {
    airport: string;
    time: string;
  };
  duration: string;
  price: number;
};
