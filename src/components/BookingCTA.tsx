import { HOTEL } from "@/lib/constants";

export default function BookingCTA() {
  return (
    <section className="bg-brown text-white py-16 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-clay/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/15 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-gold font-bold uppercase tracking-widest text-sm mb-4 block">
          Best Rate Guarantee
        </span>
        
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to Experience the Magic of Bhaktapur?
        </h2>
        
        <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Book your room directly with us today to receive the lowest prices, flexible check-in, and local guidance from our team on exploring Bhaktapur.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="btn-glow w-full sm:w-auto bg-gold text-brown px-8 py-4 rounded-full text-base font-bold hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20"
          >
            Contact the Hotel
          </a>
          <a
            href={`https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(
              `Hello! I would like to enquire about booking a room at ${HOTEL.name}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-white text-clay px-8 py-4 rounded-full text-base font-bold hover:bg-beige transition-colors flex items-center justify-center gap-2 border border-cream"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>Book via WhatsApp</span>
          </a>
        </div>

        {/* Small details */}
        <div className="mt-8 flex justify-center items-center gap-6 text-xs text-white/60">
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 14 14" />
            </svg>
            <span>Instant confirmation</span>
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>No booking fees</span>
          </span>
        </div>
      </div>
    </section>
  );
}
