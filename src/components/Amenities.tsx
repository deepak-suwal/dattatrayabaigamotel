import { AMENITIES } from "@/lib/constants";

// Helper function to render SVG icons based on key
function getIcon(iconName: string) {
  const props = {
    className: "text-green w-7 h-7",
    strokeWidth: "2",
    stroke: "currentColor",
    fill: "none",
    viewBox: "0 0 24 24",
  };

  switch (iconName) {
    case "wifi":
      return (
        <svg {...props}>
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" strokeLinecap="round" />
        </svg>
      );
    case "shower":
      return (
        <svg {...props}>
          <path d="M4 4h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V4z" />
          <path d="M12 10v10" />
          <path d="M12 20a3 3 0 0 0 3-3" />
          <path d="M7 14h.01" strokeLinecap="round" strokeWidth="3" />
          <path d="M17 14h.01" strokeLinecap="round" strokeWidth="3" />
          <path d="M9 17h.01" strokeLinecap="round" strokeWidth="3" />
          <path d="M15 17h.01" strokeLinecap="round" strokeWidth="3" />
        </svg>
      );
    case "mountain":
      return (
        <svg {...props}>
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
      );
    case "utensils":
      return (
        <svg {...props}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v4" />
          <path d="M17 22V2" />
          <path d="M12 11h5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-5" />
        </svg>
      );
    case "car":
      return (
        <svg {...props}>
          <rect x="1" y="3" width="22" height="13" rx="2" ry="2" />
          <path d="M17 9h.01" />
          <path d="M7 9h.01" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
    case "map":
      return (
        <svg {...props}>
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...props}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z" />
          <path d="M9 22v-4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
  }
}

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-bold uppercase tracking-widest text-sm mb-3 block">
            Our Services
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-4">
            Designed for Your Comfort
          </h2>
          <div className="ornament" />
          <p className="text-brown-light text-sm sm:text-base mt-4">
            We provide a broad range of high-quality services and amenities to ensure your stay is fully relaxing, safe, and memorable.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {AMENITIES.map((amenity, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 border border-cream hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-green/10 flex items-center justify-center mb-6 group-hover:bg-green group-hover:text-white transition-colors duration-300 shrink-0">
                <span className="group-hover:text-white text-green transition-colors">
                  {getIcon(amenity.icon)}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-heading text-xl font-bold text-brown mb-2 group-hover:text-green transition-colors">
                {amenity.title}
              </h3>
              <p className="text-brown-light text-sm leading-relaxed">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
