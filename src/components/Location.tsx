import { HOTEL, LANDMARKS } from "@/lib/constants";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-beige relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-bold uppercase tracking-widest text-sm mb-3 block">
            Our Location
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-4">
            In the Heart of Heritage
          </h2>
          <div className="ornament" />
          <p className="text-brown-light text-sm sm:text-base mt-4">
            We are located in Maco Gali, right next to the historic Dattatraya Square in Bhaktapur. Explore temples, pottery markets, and ancient alleys steps from your room.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Map Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-cream shadow-md min-h-[400px] relative">
            <iframe
              src={HOTEL.googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dattatraya Baiga Motel Location Map"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-8 border border-cream shadow-md">
            <div>
              <h3 className="font-heading text-2xl font-bold text-brown mb-6 flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Where to Find Us</span>
              </h3>
              
              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gold mb-1">Address</h4>
                  <p className="text-brown text-base">{HOTEL.address}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gold mb-1">Contact Details</h4>
                  <p className="text-brown text-base font-medium">{HOTEL.phone}</p>
                  <p className="text-brown-light text-sm">{HOTEL.email}</p>
                </div>
              </div>

              <h3 className="font-heading text-xl font-bold text-brown mb-4 border-t border-beige pt-6">
                Nearby Landmarks
              </h3>
              
              <ul className="space-y-3">
                {LANDMARKS.map((landmark, index) => (
                  <li key={index} className="flex justify-between items-center text-sm border-b border-beige/60 pb-2">
                    <span className="text-brown-light font-medium">{landmark.name}</span>
                    <span className="bg-beige text-brown px-3 py-1 rounded-full text-xs font-semibold">
                      {landmark.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-beige">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(HOTEL.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow w-full text-center bg-green text-white py-3.5 rounded-full font-semibold hover:bg-green-light transition-colors block text-sm"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
