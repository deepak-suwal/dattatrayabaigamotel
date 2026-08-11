export const HOTEL = {
  name: "Dattatreya Baiga Hotel",
  shortName: "Dattatreya Baiga",
  tagline: "Heritage Roots. Modern Comfort. Warm Hospitality.",
  description:
    "Experience the charm of ancient Bhaktapur from a quiet lane near Dattatreya Square. A boutique hotel offering warm hospitality, modern comforts, and authentic Newari heritage.",
  address: "Mako Gali, Dattatreya Square, Bhaktapur, Nepal",
  phone: "+977 9860335861",
  phoneAlt: "+977 9849576997",
  phoneAlt2: "+977 9761807724",
  whatsapp: "9779860335861",
  email: "basukaladilip439@gmail.com",
  checkOut: "12:00 noon",
  priceRange: "NPR 1,500 – NPR 2,000",
  // Embedded map centred on the hotel's verified Google Maps listing
  googleMapsUrl:
    "https://maps.google.com/maps?q=27.672872,85.4353302&hl=en&z=17&output=embed",
  // Short link to the Google Maps listing (used for "Get Directions")
  googleMapsPlaceUrl: "https://maps.app.goo.gl/wUHDcXGhx1geHKvt5",
  coordinates: {
    lat: 27.672872,
    lng: 85.4353302,
  },
} as const;

// Single source of truth for absolute URLs (canonical tags, OpenGraph,
// JSON-LD, sitemap, robots). CHANGE THIS to the real domain before launch —
// it is currently a placeholder and does not resolve.
export const SITE_URL = "https://dattatreyabaiga.com";

export const LOGO = {
  full: "/images/logo.jpg",
  mark: "/images/logo-mark.jpg",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/dattatreyabaigahotel",
  instagram: "https://instagram.com/dattatreyabaigahotel",
  tripadvisor: "https://tripadvisor.com/dattatreyabaigahotel",
} as const;

export const TESTIMONIALS = [
  {
    name: "Krishna Ram Prajapati",
    country: "Nepal",
    rating: 5,
    text: "An absolute gem in the heart of Bhaktapur! The rooftop views of Dattatreya Square at sunset were unforgettable. The staff went above and beyond to make our stay special.",
    avatar: "KP",
  },
  {
    name: "Prajwal Chhusbaga",
    country: "Nepal",
    rating: 5,
    text: "Perfect location for exploring Bhaktapur's ancient architecture. The rooms are clean and comfortable, and the staff are genuinely welcoming.",
    avatar: "PC",
  },
  {
    name: "Niroj Bati",
    country: "Nepal",
    rating: 4,
    text: "Wonderful hospitality and such a beautiful heritage building. Waking up to the sounds of temple bells and the view of pagoda rooftops was magical. Highly recommended!",
    avatar: "NB",
  },
  {
    name: "Amar Krishna Basi",
    country: "Nepal",
    rating: 5,
    text: "Best value hotel in Bhaktapur! An easy walk to Dattatreya Square and the old town. The staff helped arrange a pottery workshop which was the highlight of our trip.",
    avatar: "AB",
  },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "/images/entrance.jpg",
    width: 1400,
    height: 700,
    alt: "The hotel entrance on Mako Gali at dusk",
    span: "large",
  },
  {
    src: "/images/room-deluxe.jpg",
    width: 1400,
    height: 900,
    alt: "Deluxe Room with queen bed",
    span: "normal",
  },
  {
    src: "/images/reception.jpg",
    width: 1200,
    height: 900,
    alt: "Reception desk and welcome lounge",
    span: "normal",
  },
  {
    src: "/images/room-standard.jpg",
    width: 1400,
    height: 900,
    alt: "Standard Room with warm red walls",
    span: "large",
  },
  {
    src: "/images/lounge-blue.jpg",
    width: 1200,
    height: 900,
    alt: "Quiet seating corner on the ground floor",
    span: "normal",
  },
  {
    src: "/images/exterior.jpg",
    width: 1000,
    height: 1400,
    alt: "The red-brick facade of Dattatreya Baiga Hotel",
    span: "normal",
  },
  {
    src: "/images/lounge.jpg",
    width: 1200,
    height: 900,
    alt: "Guest lounge with sofa seating",
    span: "normal",
  },
  {
    src: "/images/towel-styling.jpg",
    width: 1200,
    height: 900,
    alt: "Housekeeping's signature towel styling",
    span: "normal",
  },
  {
    src: "/images/bed-detail.jpg",
    width: 1000,
    height: 1200,
    alt: "Freshly made bed with pressed linen",
    span: "normal",
  },
] as const;

// Ordered nearest-first. The two nearest times are confirmed by the owner;
// the rest are estimates and should be checked on the ground.
export const LANDMARKS = [
  { name: "Peacock Window", distance: "2 min walk" },
  { name: "Dattatreya Temple", distance: "2 min walk" },
  { name: "Nyatapola Temple", distance: "10 min walk" },
  { name: "Pottery Square", distance: "12 min walk" },
  { name: "Bhaktapur Durbar Square", distance: "12 min walk" },
  { name: "Tribhuvan International Airport", distance: "40 min drive" },
] as const;
