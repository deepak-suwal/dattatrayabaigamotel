import Link from "next/link";
import { Room } from "@/data/rooms";

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-cream hover:shadow-2xl transition-all duration-300 flex flex-col h-full group">
      {/* Image container */}
      <div className="relative overflow-hidden img-zoom" style={{ height: "240px" }}>
        <img
          src={room.image}
          width={1400}
          height={900}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Price tag */}
        <div className="absolute top-4 right-4 bg-brown/95 backdrop-blur-md text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-1 border border-white/10">
          <span className="text-gold-dark font-bold text-base">{room.priceFormatted}</span>
          <span className="text-white/60 text-xs">/ night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-gold-dark font-semibold text-xs uppercase tracking-widest mb-1.5 block">
          {room.subtitle}
        </span>
        <h3 className="font-heading text-2xl font-bold text-brown mb-3 group-hover:text-clay transition-colors">
          {room.name}
        </h3>

        <p className="text-brown-light text-sm line-clamp-3 mb-6 leading-relaxed flex-grow">
          {room.shortDescription}
        </p>

        {/* Room specs */}
        <div className="grid grid-cols-3 gap-2 border-t border-b border-beige py-4 mb-6 text-center text-xs text-brown-light">
          <div className="flex flex-col items-center gap-1 border-r border-beige">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-dark">
              <path d="M2 20h20M2 14v6M22 14v6M2 14h20M2 14V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6" />
            </svg>
            <span className="font-medium mt-1">{room.bedType}</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-r border-beige">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-dark">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            <span className="font-medium mt-1">{room.size}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-dark">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span className="font-medium mt-1">Max {room.maxGuests} guests</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <Link
            href={`/rooms/${room.slug}`}
            className="text-center border border-brown/30 text-brown px-4 py-2.5 rounded-full text-xs font-semibold hover:bg-brown/5 transition-colors flex items-center justify-center"
          >
            Details
          </Link>
          <a
            href="#contact"
            className="btn-glow text-center bg-gold text-brown px-4 py-2.5 rounded-full text-xs font-semibold hover:bg-gold-light transition-colors flex items-center justify-center"
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
}
