import { HOTEL } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="py-24 bg-beige relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cream/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cream/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Column: Images */}
          <div className="relative grid grid-cols-2 gap-4">
            {/* Main large image */}
            <div className="col-span-2 img-zoom rounded-2xl shadow-xl overflow-hidden" style={{ height: "320px" }}>
              <img
                src="/images/exterior-night.jpg"
                width={900}
                height={1200}
                alt="The red-brick facade of Dattatreya Baiga Hotel on Mako Gali"
                className="w-full h-full object-cover object-[center_38%]"
                loading="eager"
              />
            </div>

            {/* Secondary images */}
            <div className="img-zoom rounded-2xl shadow-lg overflow-hidden" style={{ height: "200px" }}>
              <img
                src="/images/reception.jpg"
                width={1200}
                height={900}
                alt="Reception desk and welcome lounge"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="img-zoom rounded-2xl shadow-lg overflow-hidden" style={{ height: "200px" }}>
              <img
                src="/images/room-deluxe.jpg"
                width={1400}
                height={900}
                alt="Deluxe Room with queen bed and writing desk"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-6 bg-clay text-white p-6 rounded-2xl shadow-2xl hidden sm:block max-w-[180px] text-center">
              <span className="block font-heading text-4xl font-bold text-gold-light">5★</span>
              <span className="text-xs uppercase tracking-widest font-semibold text-white/90">
                Hospitality Experience
              </span>
            </div>
          </div>

          {/* Right Column: Text */}
          <div className="flex flex-col justify-center">
            <span className="text-gold-dark font-bold uppercase tracking-widest text-sm mb-3 block">
              Discover Our Story
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-6 leading-tight">
              An Oasis of Culture in <span className="text-clay">Bhaktapur</span>
            </h2>

            <div className="w-20 h-1 bg-gold mb-8" />

            <p className="text-brown-light leading-relaxed mb-6">
              Nestled inside the winding heritage alleys of Mako Gali, a few minutes&rsquo; walk from the iconic Dattatreya Temple, {HOTEL.name} invites you to travel back in time. Bhaktapur, the &ldquo;City of Devotees,&rdquo; is renowned for its preservation of ancient Newari arts, pottery, and breathtaking pagoda architecture.
            </p>

            <p className="text-brown-light leading-relaxed mb-8">
              At Baiga Hotel, we share this rich heritage with you. Our property is designed as a tribute to traditional craftsmanship, showcasing exposed red brick, detailed hand-carved wood windows, and local artifacts. We offer an affordable, serene sanctuary where modern comforts meet the soul of Nepal.
            </p>

            {/* Core Values / Highlights */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-clay/10 flex items-center justify-center text-clay shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-brown text-base">Perfect Location</h3>
                  <p className="text-xs text-brown-light">Mako Gali, Dattatreya Square</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-clay/10 flex items-center justify-center text-clay shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-brown text-base">24/7 Service</h3>
                  <p className="text-xs text-brown-light">Warm, traditional hospitality</p>
                </div>
              </div>
            </div>

            <div>
              <a
                href="#rooms"
                className="btn-glow inline-flex items-center gap-2 bg-brown text-white px-8 py-3.5 rounded-full font-semibold hover:bg-brown-light transition-colors"
              >
                <span>View Our Rooms</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
