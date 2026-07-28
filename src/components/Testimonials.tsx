import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-dark font-bold uppercase tracking-widest text-sm mb-3 block">
            Guest Reviews
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-4">
            Loved by Travelers
          </h2>
          <div className="ornament" />
          <p className="text-brown-light text-sm sm:text-base mt-4">
            Hear from our wonderful guests who have experienced our hospitality and the historic charm of Bhaktapur.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card bg-beige rounded-3xl p-8 border border-cream flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-6 text-gold-dark">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg
                      key={i}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-brown-light italic text-sm leading-relaxed mb-8">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>

              {/* Guest Profile */}
              <div className="flex items-center gap-4 mt-auto border-t border-cream pt-6">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-clay text-white font-bold flex items-center justify-center text-sm shrink-0">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-brown">
                    {testimonial.name}
                  </h4>
                  <span className="text-xs text-brown-light">
                    {testimonial.country}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
