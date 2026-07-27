import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms, getRoomBySlug } from "@/data/rooms";
import { HOTEL } from "@/lib/constants";

interface RoomPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return rooms.map((room) => ({
    slug: room.slug,
  }));
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  // Preselected WhatsApp text
  const waEnquiryText = encodeURIComponent(
    `Hello! I would like to book the ${room.name} at ${HOTEL.name}.`
  );

  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Breadcrumb / Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-clay hover:text-clay-light transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="mb-10">
          <span className="text-gold-dark font-bold uppercase tracking-widest text-xs mb-2 block">
            {room.subtitle}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brown">
            {room.name}
          </h1>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Main Large Image */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden shadow-lg" style={{ height: "420px" }}>
            <img
              src={room.image}
              width={1400}
              height={900}
              alt={room.name}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Secondary Grid */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {room.images.slice(1, 3).map((img, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden shadow-md"
                style={{ height: "200px" }}
              >
                <img
                  src={img}
                  width={1200}
                  height={900}
                  alt={`${room.name} detail view`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Description & Amenities */}
          <div className="lg:col-span-8">
            <h2 className="font-heading text-2xl font-bold text-brown mb-4">
              Room Overview
            </h2>
            <p className="text-brown-light leading-relaxed text-base mb-8">
              {room.description}
            </p>

            <h2 className="font-heading text-2xl font-bold text-brown mb-6 pt-6 border-t border-beige">
              Room Amenities
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {room.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2.5 text-brown-light text-sm"
                >
                  <div className="w-5 h-5 rounded-full bg-clay/10 flex items-center justify-center text-clay shrink-0">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Reservation Card */}
          <div className="lg:col-span-4">
            <div className="bg-beige border border-cream rounded-3xl p-8 sticky top-28 shadow-md">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-xs text-brown-light uppercase tracking-wider block">
                    Rate per night
                  </span>
                  <span className="font-heading text-3xl font-bold text-clay">
                    {room.priceFormatted}
                  </span>
                </div>
                <div className="bg-white px-3 py-1.5 rounded-full border border-cream text-xs font-semibold text-brown">
                  NPR / Night
                </div>
              </div>

              {/* Quick info list */}
              <div className="space-y-4 mb-8 border-t border-b border-cream py-6">
                <div className="flex justify-between text-sm">
                  <span className="text-brown-light">Bed Type</span>
                  <span className="font-semibold text-brown">{room.bedType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brown-light">Room Size</span>
                  <span className="font-semibold text-brown">{room.size}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brown-light">Max Guests</span>
                  <span className="font-semibold text-brown">
                    {room.maxGuests} Person(s)
                  </span>
                </div>
              </div>

              {/* Booking Actions */}
              <div className="space-y-4">
                <a
                  href={`https://wa.me/${HOTEL.whatsapp}?text=${waEnquiryText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow w-full text-center bg-gold text-brown py-3.5 rounded-full font-semibold hover:bg-gold-light transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>Book via WhatsApp</span>
                </a>
                
                <Link
                  href="/#contact"
                  className="w-full text-center border-2 border-brown/30 text-brown py-3.5 rounded-full font-semibold hover:bg-brown/5 transition-colors block text-sm bg-white"
                >
                  Call or Email Us
                </Link>
              </div>

              {/* Policies note */}
              <div className="mt-6 text-center">
                <p className="text-xs text-brown-light">
                  Free cancellation up to 24 hours prior to arrival.
                </p>
                <p className="text-xs text-brown-light mt-1">
                  Contact us for corporate or long-stay discounts.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
