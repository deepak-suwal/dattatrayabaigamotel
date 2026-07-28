import { HOTEL } from "@/lib/constants";

// Booking runs entirely through WhatsApp / phone / email — there is no server
// to receive a form submission, so no form is offered.
const whatsAppLink = `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(
  `Hello ${HOTEL.name}! I would like to check availability.\n\nCheck-in:\nCheck-out:\nGuests:\nRoom preference:`
)}`;

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Info Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-gold-dark font-bold uppercase tracking-widest text-sm mb-3 block">
              Reservations
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-6 leading-tight">
              Plan Your <span className="text-clay">Bhaktapur</span> Stay
            </h2>

            <p className="text-brown-light leading-relaxed mb-8">
              We look forward to welcoming you to the historic town of
              Bhaktapur. Message us on WhatsApp, call, or email to check
              availability and coordinate your check-in, special room requests,
              or airport pickup.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-cream text-clay flex items-center justify-center shrink-0 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider font-bold text-gold-dark">
                    Call or WhatsApp
                  </h3>
                  <a href={`tel:${HOTEL.phone.replace(/\s/g, "")}`} className="text-brown font-semibold hover:underline block">
                    {HOTEL.phone}
                  </a>
                  <a href={`tel:${HOTEL.phoneAlt.replace(/\s/g, "")}`} className="text-brown-light text-sm hover:underline block">
                    {HOTEL.phoneAlt}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-cream text-clay flex items-center justify-center shrink-0 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider font-bold text-gold-dark">
                    Email Us
                  </h3>
                  <a href={`mailto:${HOTEL.email}`} className="text-brown font-semibold hover:underline block break-all">
                    {HOTEL.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-cream text-clay flex items-center justify-center shrink-0 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider font-bold text-gold-dark">
                    Find Us
                  </h3>
                  <p className="text-brown text-sm">{HOTEL.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Column */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-cream shadow-xl">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-brown mb-3">
                Book direct on WhatsApp
              </h3>
              <p className="text-brown-light text-sm leading-relaxed mb-8">
                The fastest way to reserve a room. Message us with your dates and
                we will confirm availability and the rate — usually within a few
                hours.
              </p>

              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow w-full bg-gold text-brown py-4 rounded-full font-semibold hover:bg-gold-light transition-colors flex items-center justify-center gap-2.5 shadow-md mb-4"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Message us on WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
                  className="text-center border-2 border-brown/20 text-brown py-3.5 rounded-full font-semibold text-sm hover:bg-brown/5 transition-colors"
                >
                  Call the hotel
                </a>
                <a
                  href={`mailto:${HOTEL.email}?subject=${encodeURIComponent("Room availability enquiry")}`}
                  className="text-center border-2 border-brown/20 text-brown py-3.5 rounded-full font-semibold text-sm hover:bg-brown/5 transition-colors"
                >
                  Email us
                </a>
              </div>

              {/* Stay details */}
              <dl className="mt-8 pt-7 border-t border-cream space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-brown-light">Check-in</dt>
                  <dd className="font-semibold text-brown">{HOTEL.checkIn}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-brown-light">Check-out</dt>
                  <dd className="font-semibold text-brown">{HOTEL.checkOut}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-brown-light">Rates</dt>
                  <dd className="font-semibold text-brown">{HOTEL.priceRange}</dd>
                </div>
              </dl>

              <p className="mt-7 pt-6 border-t border-cream text-xs text-brown-light leading-relaxed">
                <span className="font-semibold text-brown">
                  Booking direct
                </span>{" "}
                gets you our lowest rates, free early check-in subject to
                availability, and help arranging airport transfers and heritage
                tours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
