export type ImageEntry = {
  url: string;
  alt?: string;
  position?: string; // brief hint of where it shows
  enabled?: boolean;
};

// Central image registry: edit URLs here to change images site-wide.
// If you want to disable an image, set enabled=false or leave url empty.
export const IMAGES: Record<string, ImageEntry> = {
  // Brand logo for header
  'brand.logo': {
    url: '/logo.svg',
    alt: 'Flight Desk India logo',
    position: 'Header brand',
  },
  // Home hero background
  'home.hero.background': {
    url: 'https://img.freepik.com/premium-vector/paper-cut-india-landmark-travel-tourism-concept_112554-115.jpg',
    alt: 'Paper cut of India landmark, travel and tourism concept',
    position: 'Home top hero banner',
  },

  // Home carousel slides (USA → India)
  'home.carousel.tajMahal': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Taj_Mahal_in_March_2004.jpg',
    alt: 'Taj Mahal, Agra',
    position: 'Home USA→India carousel',
  },
  'home.carousel.gatewayOfIndia': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Gateway_of_India_%28Mumbai%29.jpg',
    alt: 'Gateway of India, Mumbai',
    position: 'Home USA→India carousel',
  },
  'home.carousel.charminar': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Charminar_Hyderabad.jpg',
    alt: 'Charminar, Hyderabad',
    position: 'Home USA→India carousel',
  },
  'home.carousel.hawaMahal': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Hawa_Mahal_2011.jpg',
    alt: 'Hawa Mahal, Jaipur',
    position: 'Home USA→India carousel',
  },
  'home.carousel.varanasiGhats': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Varanasi_Ghats.jpg',
    alt: 'Varanasi Ghats',
    position: 'Home USA→India carousel',
  },
  'home.carousel.indiaGate': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/df/India_Gate_in_New_Delhi_03-2016.jpg',
    alt: 'India Gate, New Delhi',
    position: 'Home USA→India carousel',
  },

  // Home deals cards
  'home.deals.nyc-hyd': { url: 'https://picsum.photos/id/1011/1260/750', alt: 'New York ↔ Hyderabad', position: 'Home deals' },
  'home.deals.dallas-del': { url: 'https://picsum.photos/id/1015/1260/750', alt: 'Dallas ↔ Delhi', position: 'Home deals' },
  'home.deals.boston-amd': { url: 'https://picsum.photos/id/1016/1260/750', alt: 'Boston ↔ Ahmedabad', position: 'Home deals' },
  'home.deals.miami-maa': { url: 'https://picsum.photos/id/1018/1260/750', alt: 'Miami ↔ Chennai', position: 'Home deals' },
  'home.deals.toronto-pune': { url: 'https://picsum.photos/id/1020/1260/750', alt: 'Toronto ↔ Pune', position: 'Home deals' },
  'home.deals.vancouver-atq': { url: 'https://picsum.photos/id/1024/1260/750', alt: 'Vancouver ↔ Amritsar', position: 'Home deals' },

  // Special offers images
  'home.special.iad-bom': { url: 'https://picsum.photos/id/1035/1260/750', alt: 'Washington → Mumbai', position: 'Home special offers' },
  'home.special.dfw-del': { url: 'https://picsum.photos/id/1043/1260/750', alt: 'Dallas → Delhi', position: 'Home special offers' },
  'home.special.ord-blr': { url: 'https://picsum.photos/id/1050/1260/750', alt: 'Chicago → Bangalore', position: 'Home special offers' },

  // USA/Canada page hero backgrounds
  'usaToIndia.hero.background': { url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&h=1080&fit=crop&auto=format', alt: 'USA skyline hero background', position: 'USA→India hero' },
  'indiaToUSA.hero.background': { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&auto=format', alt: 'San Francisco Golden Gate hero background', position: 'India→USA hero' },
  'canadaToIndia.hero.background': { url: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1920&h=1080&fit=crop&auto=format', alt: 'Toronto skyline hero background', position: 'Canada→India hero' },
  'indiaToCanada.hero.background': { url: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=1920&h=1080&fit=crop&auto=format', alt: 'Vancouver skyline hero background', position: 'India→Canada hero' },

  // Partners logos
  'partners.visa': { url: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg', alt: 'Visa logo', position: 'Partners strip' },
  'partners.mastercard': { url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg', alt: 'Mastercard logo', position: 'Partners strip' },
  'partners.amex': { url: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg', alt: 'American Express logo', position: 'Partners strip' },
  'partners.discover': { url: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Discover_Card_logo.svg', alt: 'Discover logo', position: 'Partners strip' },
  'partners.iata': { url: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/IATA_logo.svg', alt: 'IATA logo', position: 'Partners strip' },
  'partners.taai': { url: '/taai.svg', alt: 'TAAI logo', position: 'Partners strip' },
  // Review badges / brand logos
  'partners.trustpilot': { url: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Trustpilot_logo_2022.svg', alt: 'Trustpilot logo', position: 'Home trust strip' },
  'partners.googleG': { url: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_Logo.svg', alt: 'Google G logo', position: 'Home trust strip' },
};

export const getImageUrl = (key: string): string => {
  const entry = IMAGES[key];
  if (!entry || entry.enabled === false || !entry.url) {
    return 'https://picsum.photos/id/1015/1260/750'; // fallback placeholder
  }
  return entry.url;
};