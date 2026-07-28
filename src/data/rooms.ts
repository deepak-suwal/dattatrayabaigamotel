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
    image: "/images/room-standard.jpg",
    images: [
      "/images/room-standard.jpg",
      "/images/room-standard-2.jpg",
      "/images/room-standard-3.jpg",
    ],
    amenities: [
      "Free Wi-Fi",
      "Hot Water",
      "Fan / Heater",
      "Private Bathroom",
      "Clean Towels",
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
      "Step into our Deluxe Room and experience a perfect blend of heritage aesthetics and comfort. Larger than our Standard Room, the Deluxe features hand-carved wooden window frames, traditional brick walls, and a seating area where you can relax after a day of exploring. Some rooms offer partial views of the surrounding temples and ancient architecture.",
    shortDescription:
      "Spacious room with heritage aesthetics, carved wooden details, and partial temple views.",
    image: "/images/room-deluxe.jpg",
    images: [
      "/images/room-deluxe.jpg",
      "/images/room-deluxe-2.jpg",
      "/images/room-deluxe-3.jpg",
    ],
    amenities: [
      "Free Wi-Fi",
      "Hot Water",
      "Private Bathroom",
      "Clean Towels",
      "Seating Area",
    ],
    maxGuests: 2,
    bedType: "Queen Bed",
    size: "22 sqm",
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}
