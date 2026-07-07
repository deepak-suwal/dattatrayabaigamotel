export const HOTEL = {
  name: "Dattatraya Baiga Motel",
  tagline: "Where Heritage Meets Comfort",
  description:
    "Experience the charm of ancient Bhaktapur from the heart of Dattatraya Square. A boutique motel offering warm hospitality, modern comforts, and authentic Newari heritage.",
  address: "Maco Gali, Dattatraya, Bhaktapur, Nepal",
  phone: "+977-1-6610000",
  whatsapp: "+9771-6610000",
  email: "info@baigamotel.com",
  checkIn: "2:00 PM",
  checkOut: "11:00 AM",
  priceRange: "NPR 1,500 – NPR 2,500",
  googleMapsUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.123456!2d85.4282!3d27.6726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDattatraya+Square!5e0!3m2!1sen!2snp!4v1234567890",
  coordinates: {
    lat: 27.6726,
    lng: 85.4282,
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/baigamotel",
  instagram: "https://instagram.com/baigamotel",
  tripadvisor: "https://tripadvisor.com/baigamotel",
} as const;

export const AMENITIES = [
  {
    icon: "wifi",
    title: "Free Wi-Fi",
    description: "High-speed internet throughout the property",
  },
  {
    icon: "shower",
    title: "Hot Water",
    description: "24/7 hot water supply in all rooms",
  },
  {
    icon: "mountain",
    title: "Rooftop Terrace",
    description: "Stunning views of Dattatraya Square and mountains",
  },
  {
    icon: "utensils",
    title: "Restaurant",
    description: "Authentic Newari and international cuisine",
  },
  {
    icon: "car",
    title: "Airport Transfer",
    description: "Convenient pickup and drop-off service",
  },
  {
    icon: "map",
    title: "Tour Assistance",
    description: "Guided tours of Bhaktapur heritage sites",
  },
  {
    icon: "shield",
    title: "24/7 Security",
    description: "Round-the-clock security for your peace of mind",
  },
  {
    icon: "leaf",
    title: "Garden Courtyard",
    description: "Peaceful green space for relaxation",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    country: "Australia",
    rating: 5,
    text: "An absolute gem in the heart of Bhaktapur! The rooftop views of Dattatraya Square at sunset were unforgettable. The staff went above and beyond to make our stay special.",
    avatar: "SM",
  },
  {
    name: "Marco Rossi",
    country: "Italy",
    rating: 5,
    text: "Perfect location for exploring Bhaktapur's ancient architecture. The rooms are clean and comfortable, and the Newari food at the restaurant was the best we had in Nepal.",
    avatar: "MR",
  },
  {
    name: "Yuki Tanaka",
    country: "Japan",
    rating: 4,
    text: "Wonderful hospitality and such a beautiful heritage building. Waking up to the sounds of temple bells and the view of pagoda rooftops was magical. Highly recommended!",
    avatar: "YT",
  },
  {
    name: "David Chen",
    country: "Canada",
    rating: 5,
    text: "Best value hotel in Bhaktapur! The location right at Dattatraya Square is unbeatable. The staff helped arrange a pottery workshop which was the highlight of our trip.",
    avatar: "DC",
  },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    alt: "Temple square in Nepal",
    span: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    alt: "Cozy hotel room interior",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80",
    alt: "Hotel room with comfortable bedding",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",
    alt: "Rooftop terrace with mountain views",
    span: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Restaurant dining area",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    alt: "Hotel exterior at dusk",
    span: "normal",
  },
] as const;

export const LANDMARKS = [
  { name: "Dattatraya Temple", distance: "1 min walk" },
  { name: "Bhaktapur Durbar Square", distance: "10 min walk" },
  { name: "Pottery Square", distance: "5 min walk" },
  { name: "Nyatapola Temple", distance: "12 min walk" },
  { name: "Peacock Window", distance: "3 min walk" },
  { name: "Tribhuvan International Airport", distance: "30 min drive" },
] as const;
