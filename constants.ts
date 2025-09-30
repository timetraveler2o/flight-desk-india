
import { Review, FlightDeal, SpecialOffer, FlightRoute, FAQ, PackageDeal } from './types';
import { getImageUrl } from './images';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Flight', path: '/flights' },
  { name: 'Great Deals', path: '/great-deals' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'About Us', path: '/about' },
];

export const REVIEWS: Review[] = [
  {
    name: 'Jasmine L.',
    title: 'Best service at a very competitive…',
    text: 'Best service at a very competitive rates. The agent was very patient, clearly understood the needs, clearly communicated the limitations of tickets, cancelation policy etc…',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D1',
  },
  {
    name: 'Sahil Kalia',
    title: 'Commendable work by the team',
    text: 'It was a great experience working with the team to do my bookings. They are very knowledgeable, patient and professional. I had to go back and forth multiple times before finalizing the itinerary.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D2',
  },
  {
    name: 'Sourav M.',
    title: 'Sourav made my first trip to India…',
    text: 'Sourav made my first trip to India after a long time memorable. He was very kind, courteous and patient throughout the whole process. Also, he made recommendations to get my money’s worth.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D3',
  },
  {
    name: 'Priya S.',
    title: 'Amazing experience, highly recommended',
    text: 'Booked my family tickets through Flight Desk India and had a seamless experience. Great prices and quick responses.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D4',
  },
  {
    name: 'Arjun P.',
    title: 'Smooth booking and great prices',
    text: 'Very happy with the support and the final fare. Will definitely use them again for my next trip.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D5',
  },
  {
    name: 'Meera K.',
    title: 'Quick support and flexible options',
    text: 'They helped me with multiple itinerary changes without any hassle. Super professional team.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D6',
  },
  {
    name: 'Daniel R.',
    title: 'Outstanding service for last-minute travel',
    text: 'Booked last minute and still got a great deal. The agent was very patient and efficient.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D7',
  },
  {
    name: 'Ananya S.',
    title: 'Best deals to India, saved a lot',
    text: 'Found fares much lower than other sites. Trustworthy and responsive team.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D8',
  },
  {
    name: 'Rahul B.',
    title: 'Friendly agents and clear communication',
    text: 'Agents explained all ticket rules clearly and helped with date changes. Great experience.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D9',
  },
  {
    name: 'Olivia T.',
    title: 'Superfast booking and helpful guidance',
    text: 'They guided me through options and made booking quick and easy. Highly recommend.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D10',
  },
  {
    name: 'Trustpilot User — Emily R.',
    title: 'Excellent experience, very professional',
    text: 'Found them via Trustpilot. Great communication, transparent pricing, and smooth booking to Mumbai.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D11',
  },
  {
    name: 'Google Reviewer — Amit S.',
    title: 'Quick turnaround and best fare',
    text: 'Spotted their Google reviews and tried them. Got the best fare for HYD in minutes.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D12',
  },
  {
    name: 'Trustpilot User — Neha P.',
    title: 'Very patient and helpful agents',
    text: 'Agents patiently handled multiple date changes and still found a great deal. Highly recommended.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D13',
  },
  {
    name: 'Google Reviewer — Carlos M.',
    title: 'Best India fares I could find',
    text: 'Came from Google Reviews. Prices beat big OTAs and support was top-notch.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D14',
  },
  {
    name: 'Trustpilot User — Priyanka D.',
    title: 'Transparent and responsive',
    text: 'They explained ticket rules clearly and responded fast. Will book again.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D15',
  },
  {
    name: 'Google Reviewer — Kevin L.',
    title: 'Last-minute rescue for my trip',
    text: 'Needed urgent travel. They found a great option and handled everything seamlessly.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D16',
  },
  {
    name: 'Trustpilot User — Aisha H.',
    title: 'Superb value and service',
    text: 'Value was excellent for a family booking. Agents were friendly and professional.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D17',
  },
  {
    name: 'Google Reviewer — Rohan G.',
    title: 'Smooth from inquiry to ticket',
    text: 'Very smooth process from inquiry to ticketing. Will recommend to friends.',
    avatar: 'http://localhost:4000/proxy-image?url=https%3A%2F%2Fi.pravatar.cc%2F150%3Fimg%3D18',
  },
];

export const FLIGHT_DEALS: FlightDeal[] = [
  {
    id: 1,
    from: "New York",
    to: "Hyderabad",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$643",
    originalPrice: "$1,072",
    savings: "$429",
    duration: "16h 15m",
    stops: "1 Stop",
    airline: "Emirates"
  },
  {
    id: 2,
    from: "Dallas",
    to: "Delhi",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1599661046827-dacde645ed05?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$698",
    originalPrice: "$1,163",
    savings: "$465",
    duration: "16h 40m",
    stops: "1 Stop",
    airline: "Air India"
  },
  {
    id: 3,
    from: "Boston",
    to: "Ahmedabad",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$725",
    originalPrice: "$1,208",
    savings: "$483",
    duration: "17h 30m",
    stops: "1 Stop",
    airline: "Qatar Airways"
  },
  {
    id: 4,
    from: "Miami",
    to: "Chennai",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$780",
    originalPrice: "$1,300",
    savings: "$520",
    duration: "18h 20m",
    stops: "1 Stop",
    airline: "Emirates"
  },
  {
    id: 5,
    from: "Toronto",
    to: "Pune",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "C$899",
    originalPrice: "C$1,498",
    savings: "C$599",
    duration: "15h 50m",
    stops: "1 Stop",
    airline: "Air Canada"
  },
  {
    id: 6,
    from: "Vancouver",
    to: "Amritsar",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1599661046827-dacde645ed05?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "C$798",
    originalPrice: "C$1,330",
    savings: "C$532",
    duration: "13h 30m",
    stops: "1 Stop",
    airline: "Air Canada"
  },
  {
    id: 7,
    from: "Chicago",
    to: "Mumbai",
    discount: "42%",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$675",
    originalPrice: "$1,164",
    savings: "$489",
    duration: "16h 0m",
    stops: "1 Stop",
    airline: "United Airlines"
  },
  {
    id: 8,
    from: "Seattle",
    to: "Bangalore",
    discount: "38%",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$799",
    originalPrice: "$1,289",
    savings: "$490",
    duration: "17h 45m",
    stops: "1 Stop",
    airline: "Emirates"
  },
  {
    id: 9,
    from: "San Francisco",
    to: "Kolkata",
    discount: "41%",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$749",
    originalPrice: "$1,270",
    savings: "$521",
    duration: "18h 15m",
    stops: "1 Stop",
    airline: "Air India"
  },
  {
    id: 10,
    from: "Los Angeles",
    to: "Kochi",
    discount: "39%",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$825",
    originalPrice: "$1,352",
    savings: "$527",
    duration: "19h 30m",
    stops: "1 Stop",
    airline: "Qatar Airways"
  },
  {
    id: 11,
    from: "Washington DC",
    to: "Jaipur",
    discount: "43%",
    image: "https://images.unsplash.com/photo-1599661046827-dacde645ed05?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1599661046827-dacde645ed05?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$689",
    originalPrice: "$1,209",
    savings: "$520",
    duration: "16h 25m",
    stops: "1 Stop",
    airline: "Emirates"
  },
  {
    id: 12,
    from: "Atlanta",
    to: "Lucknow",
    discount: "40%",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1599661046827-dacde645ed05?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&h=300&fit=crop&crop=center&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop&crop=center&q=80"
    ],
    price: "$759",
    originalPrice: "$1,265",
    savings: "$506",
    duration: "17h 10m",
    stops: "1 Stop",
    airline: "Air India"
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
    { fromCode: 'IAD', fromCity: 'Washington', toCode: 'BOM', toCity: 'Mumbai', price: 552, image: getImageUrl('home.special.iad-bom') },
    { fromCode: 'DFW', fromCity: 'Dallas', toCode: 'DEL', toCity: 'Delhi', price: 552, image: getImageUrl('home.special.dfw-del') },
    { fromCode: 'ORD', fromCity: 'Chicago', toCode: 'BLR', toCity: 'Bangalore', price: 552, image: getImageUrl('home.special.ord-blr') },
]

export const TOP_AIRLINES = [
    'Air Canada Flights',
    'Air India Flights',
    'American Airlines',
    'British Airways',
    'Emirates Flights',
    'United Airlines',
    'Air India Toronto to Delhi',
];

export const QUICK_LINKS = [
    'USA to Delhi Flights',
    'USA to Mumbai Flights',
    'USA to Chennai-Flights',
    'USA to Bangalore Flights',
    'USA to Hyderabad Flights',
    'USA to Ahmedabad Flights',
    'USA to Amritsar Flights',
];

export const LEGAL_LINKS = [
    'Privacy Policy',
    'Disclaimer',
    'Terms Conditions',
    'Refund Policy',
    'Cancellation'
];


export const FLIGHT_ROUTES: FlightRoute[] = [
  { from: 'New York', to: 'Hyderabad', price: '$1099', distance: '12,980 km', time: '16h 15m', fromImg: 'https://flagcdn.com/w320/us.png', toImg: 'https://flagcdn.com/w320/in.png' },
  { from: 'Dallas', to: 'Delhi', price: '$998', distance: '13,350 km', time: '16h 40m', fromImg: 'https://flagcdn.com/w320/us.png', toImg: 'https://flagcdn.com/w320/in.png' },
  { from: 'Toronto', to: 'Pune', price: 'C$ 1199', distance: '12,450 km', time: '15h 50m', fromImg: 'https://flagcdn.com/w320/ca.png', toImg: 'https://flagcdn.com/w320/in.png' },
  { from: 'Vancouver', to: 'Amritsar', price: 'C$ 998', distance: '10,500 km', time: '13h 30m', fromImg: 'https://flagcdn.com/w320/ca.png', toImg: 'https://flagcdn.com/w320/in.png' },
  { from: 'Miami', to: 'Chennai', price: '$980', distance: '14,800 km', time: '18h 20m', fromImg: 'https://flagcdn.com/w320/us.png', toImg: 'https://flagcdn.com/w320/in.png' },
  { from: 'Chicago', to: 'Ahmedabad', price: '$980', distance: '12,700 km', time: '16h 0m', fromImg: 'https://flagcdn.com/w320/us.png', toImg: 'https://flagcdn.com/w320/in.png' },
];

export const FAQS: FAQ[] = [
    {
        question: 'How to book cheap flight tickets?',
        answer: [
            'Book your flight tickets from FlightDeskIndia in advance to get the cheapest deals.',
            'Be flexible and consider flying during off-peak hours to get cheaper flight tickets.',
            'Submit for FlightDeskIndia fare alerts feature to get notified when tickets go cheaper.',
            'If you got time, try stopover flights as flights with multiple stops are often cheaper.',
            'Avoid traveling on weekends, as air tickets are usually higher during this time.',
            'Try budget airlines to book cheap flight tickets.',
        ],
    },
    {
        question: 'Why should you consider low-cost carriers for your flight tickets?',
        answer: ['Low-cost carriers, also known as budget airlines, offer flight tickets at significantly lower airfare than full-service airlines.'],
    },
    {
        question: 'Flight Ticket Booking',
        answer: ['FlightDeskIndia has a database of all flights and airlines in the world with its user-friendly interface that makes it easy to search and make a flight booking. Earn FlightDeskIndia money on every flight booking. Redeem money on future bookings to get cheaper flight tickets.'],
    },
];

export const PACKAGE_DEALS: PackageDeal[] = [
    {
        destination: 'Maldives',
        images: [
            'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/28859943/pexels-photo-28859943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
        ],
        places: ['Male Atoll', 'Baa Atoll', 'Ari Atoll'],
        from: 'USA', time: '20h+', distance: '15,000 km', price: '$1200'
    },
    {
        destination: 'Vietnam',
        images: [
            'https://images.pexels.com/photos/4737488/pexels-photo-4737488.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/2402507/pexels-photo-2402507.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/247469/pexels-photo-247469.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
        ],
        places: ['Ha Long Bay', 'Hoi An', 'Hanoi'],
        from: 'USA', time: '19h+', distance: '13,500 km', price: '$950'
    },
    {
        destination: 'Dubai',
        images: [
            'https://images.pexels.com/photos/2403251/pexels-photo-2403251.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/2832085/pexels-photo-2832085.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
        ],
        places: ['Burj Khalifa', 'The Dubai Mall', 'Palm Jumeirah'],
        from: 'USA', time: '14h+', distance: '12,000 km', price: '$850'
    },
    {
        destination: 'Thailand',
        images: [
            'https://images.pexels.com/photos/1888146/pexels-photo-1888146.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/1739014/pexels-photo-1739014.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
            'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
        ],
        places: ['Bangkok', 'Phuket', 'Chiang Mai'],
        from: 'USA', time: '18h+', distance: '14,000 km', price: '$900'
    }
];

export const PARTNER_LOGOS = [
  { name: 'Visa', logo: getImageUrl('partners.visa') },
  { name: 'Mastercard', logo: getImageUrl('partners.mastercard') },
  { name: 'American Express', logo: getImageUrl('partners.amex') },
  { name: 'Discover', logo: getImageUrl('partners.discover') },
  { name: 'IATA', logo: getImageUrl('partners.iata') },
  { name: 'TAAI', logo: getImageUrl('partners.taai') },
];

// USA to India promotional slider slides with real destination images
export const USA_TO_INDIA_SLIDES = [
  {
    title: 'USA → India: Taj Mahal, Agra',
    priceLabel: 'Starting from $643',
    image: getImageUrl('home.carousel.tajMahal')
  },
  {
    title: 'USA → India: Gateway of India, Mumbai',
    priceLabel: 'Unbeatable Discounts',
    image: getImageUrl('home.carousel.gatewayOfIndia')
  },
  {
    title: 'USA → India: Charminar, Hyderabad',
    priceLabel: 'Save Big on Tickets',
    image: getImageUrl('home.carousel.charminar')
  },
  {
    title: 'USA → India: Hawa Mahal, Jaipur',
    priceLabel: 'Limited-Time Offers',
    image: getImageUrl('home.carousel.hawaMahal')
  },
  {
    title: 'USA → India: Varanasi Ghats',
    priceLabel: 'Exclusive Deals',
    image: getImageUrl('home.carousel.varanasiGhats')
  },
  {
    title: 'USA → India: India Gate, New Delhi',
    priceLabel: 'Book with Confidence',
    image: getImageUrl('home.carousel.indiaGate')
  }
];
