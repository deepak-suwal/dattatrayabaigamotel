"use client";

import { useEffect } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import BookingCTA from "@/components/BookingCTA";
import { HOTEL } from "@/lib/constants";

export default function Home() {
  // Setup Intersection Observer for smooth scroll animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
      ".animate-on-scroll, .stagger-children"
    );
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* JSON-LD Structured Data for Local Business/Hotel SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Hotel",
            "name": HOTEL.name,
            "description": HOTEL.description,
            "image": "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Maco Gali, Dattatraya",
              "addressLocality": "Bhaktapur",
              "addressCountry": "NP",
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": HOTEL.coordinates.lat,
              "longitude": HOTEL.coordinates.lng,
            },
            "telephone": HOTEL.phone,
            "priceRange": HOTEL.priceRange,
            "url": "https://baigamotel.com",
          }),
        }}
      />

      <div className="overflow-x-hidden">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <div className="animate-on-scroll">
          <About />
        </div>

        {/* Rooms Section */}
        <div className="animate-on-scroll">
          <Rooms />
        </div>

        {/* Amenities Section */}
        <div className="animate-on-scroll">
          <Amenities />
        </div>

        {/* Gallery Section */}
        <div className="animate-on-scroll">
          <Gallery />
        </div>

        {/* Location Section */}
        <div className="animate-on-scroll">
          <Location />
        </div>

        {/* Testimonials Section */}
        <div className="animate-on-scroll">
          <Testimonials />
        </div>

        {/* Contact / Booking Section */}
        <div className="animate-on-scroll">
          <Contact />
        </div>

        {/* Final CTA Banner */}
        <BookingCTA />
      </div>
    </>
  );
}
