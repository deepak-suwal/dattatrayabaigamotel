"use client";

import { useEffect } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import BookingCTA from "@/components/BookingCTA";
import { HOTEL, SITE_URL } from "@/lib/constants";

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

  // Arriving from another page as "/#rooms": the browser's initial hash jump
  // happens before the lazy images settle, so re-run it once layout is stable.
  useEffect(() => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (!target) return;
    const id = window.setTimeout(
      () => target.scrollIntoView({ behavior: "smooth" }),
      100
    );
    return () => window.clearTimeout(id);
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
            "image": [
              `${SITE_URL}/images/exterior-night.jpg`,
              `${SITE_URL}/images/room-deluxe.jpg`,
              `${SITE_URL}/images/reception.jpg`,
            ],
            "logo": `${SITE_URL}/images/logo.jpg`,
            "slogan": HOTEL.tagline,
            "email": HOTEL.email,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Maco Gali, Dattatreya Square",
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
            "url": SITE_URL,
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
