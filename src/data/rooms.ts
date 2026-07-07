export interface Room {
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  priceFormatted: string;
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  amenities: string[];
  maxGuests: number;
  bedType: string;
  size: string;
}

export const rooms: Room[] = [
  {
    slug: "standard-room",
    name: "Standard Room",
    subtitle: "Comfortable & Cozy",
    price: 1500,
    priceFormatted: "NPR 1,500",
    description:
      "Our Standard Room offers everything you need for a comfortable stay in Bhaktapur. Featuring traditional Newari decor elements with modern comforts, this room is perfect for solo travelers or couples looking for an affordable yet charming base to explore the ancient city. Wake up to the sounds of the neighborhood and enjoy the authentic local atmosphere.",
    shortDescription:
      "A comfortable room with modern amenities and traditional Newari charm. Perfect for solo travelers and couples.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",
    ],
    amenities: [
      "Free Wi-Fi",
      "Hot Water",
      "Fan / Heater",
      "Private Bathroom",
      "Clean Towels",
      "Room Service",
    ],
    maxGuests: 2,
    bedType: "Double Bed",
    size: "16 sqm",
  },
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    subtitle: "Spacious & Elegant",
    price: 2000,
    priceFormatted: "NPR 2,000",
    description:
      "Step into our Deluxe Room and experience a perfect blend of heritage aesthetics and modern luxury. Larger than our Standard Room, the Deluxe features hand-carved wooden window frames, traditional brick walls, and a seating area where you can relax after a day of exploring. Some rooms offer partial views of the surrounding temples and ancient architecture.",
    shortDescription:
      "Spacious room with heritage aesthetics, carved wooden details, and partial temple views.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    ],
    amenities: [
      "Free Wi-Fi",
      "Hot Water",
      "Air Conditioning",
      "Private Bathroom",
      "Clean Towels",
      "Mini Fridge",
      "Seating Area",
      "Room Service",
    ],
    maxGuests: 2,
    bedType: "Queen Bed",
    size: "22 sqm",
  },
  {
    slug: "heritage-suite",
    name: "Heritage Suite",
    subtitle: "Premium Experience",
    price: 2500,
    priceFormatted: "NPR 2,500",
    description:
      "Our flagship Heritage Suite is a celebration of Newari architecture and craftsmanship. This spacious suite features a separate living area, intricately carved wooden windows, exposed brick walls, and a private balcony with stunning views of Dattatraya Square and the surrounding temples. Every detail has been thoughtfully designed to provide an immersive cultural experience with all the comforts of a premium hotel room.",
    shortDescription:
      "Premium suite with private balcony, Dattatraya Square views, and authentic Newari architectural details.",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",
    ],
    amenities: [
      "Free Wi-Fi",
      "Hot Water",
      "Air Conditioning",
      "Private Bathroom",
      "Premium Towels & Toiletries",
      "Mini Fridge",
      "Seating Area",
      "Private Balcony",
      "Temple Views",
      "Room Service",
      "Complimentary Breakfast",
    ],
    maxGuests: 3,
    bedType: "King Bed",
    size: "30 sqm",
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}
