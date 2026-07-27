import { HOTEL } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end overflow-hidden bg-brown"
    >
      {/* Backdrop. Anchored to the top so the emblem monument and the peaks
          stay in frame as the viewport gets taller. */}
      <img
        src="/images/hero.jpg"
        width={1920}
        height={1094}
        alt="Dattatreya Baiga Hotel — pool terrace with Himalayan and pagoda views"
        className="absolute inset-0 w-full h-full object-cover object-top"
        loading="eager"
        fetchPriority="high"
      />

      {/* Scrim. Light across the top so the emblem monument and peaks stay
          crisp, deepening only over the terrace where the copy sits. */}
      <div className="absolute inset-0 bg-gradient-to-b from-brown/20 via-transparent to-brown/60" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brown via-brown/75 to-transparent" />

      {/* Content — deliberately lean. The artwork carries the hero; the copy
          stays in the lower band so it never crosses the monument. */}
      <div className="relative z-10 w-full px-6 sm:px-10 pb-12 sm:pb-14 pt-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-white leading-[1.1] mb-4 drop-shadow-xl">
            Dattatreya Baiga <span className="text-gold">Hotel</span>
          </h1>

          {/* Gold rule */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 sm:w-16 bg-gold/60" />
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gold shrink-0"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="h-px w-12 sm:w-16 bg-gold/60" />
          </div>

          <p className="text-white/90 text-base sm:text-lg lg:text-xl font-light tracking-wide mb-7 drop-shadow-md">
            {HOTEL.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <a
              href="#rooms"
              className="btn-glow bg-gold text-brown px-8 py-4 rounded-full text-base font-semibold hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/30 text-center"
            >
              Explore Rooms
            </a>
            <a
              href="#contact"
              className="border border-white/30 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-white/10 hover:border-white/60 transition-all backdrop-blur-sm text-center"
            >
Contact Us
            </a>
          </div>

          {/* Price + landmark strip */}
          <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-white/65 text-xs sm:text-sm max-w-lg mx-auto">
            <span>
              From{" "}
              <span className="text-gold font-semibold text-base">NPR 1,500</span>{" "}
              / night
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>5 min walk to Dattatreya Square</span>
          </div>
        </div>
      </div>
    </section>
  );
}
