
export interface Review {
  name: string;
  title: string;
  text: string;
  avatar: string;
}

export interface FlightDeal {
  id: number;
  from: string;
  to: string;
  discount: string;
  image: string;
  images?: string[];
  price?: string;
  originalPrice?: string;
  savings?: string;
  duration?: string;
  stops?: string;
  airline?: string;
}

export interface SpecialOffer {
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  price: number;
  image: string;
}

export interface FlightRoute {
  from: string;
  to: string;
  price: string;
  distance: string;
  time: string;
  fromImg: string;
  toImg: string;
}

export interface FAQ {
  question: string;
  answer: string[];
}

export interface PackageDeal {
  destination: string;
  images: string[];
  places: string[];
  from: string;
  time: string;
  distance: string;
  price: string;
}
