import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-dark font-bold uppercase tracking-widest text-sm mb-3 block">
            Visual Journey
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-4">
            Capturing the Experience
          </h2>
          <div className="ornament" />
          <p className="text-brown-light text-sm sm:text-base mt-4">
            Take a virtual tour of our rooms, lounges, and the breathtaking historic surroundings of Dattatreya Square, Bhaktapur.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {GALLERY_IMAGES.map((image, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden img-zoom shadow-md ${
                image.span === "large" ? "gallery-item-large" : ""
              }`}
              style={{ height: "280px" }}
            >
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />

              {/* Overlay with info on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-gold font-semibold text-xs uppercase tracking-widest mb-1">
                  Dattatreya Baiga
                </span>
                <p className="text-white text-base font-medium">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
