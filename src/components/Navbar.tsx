"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOTEL, LOGO, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Only the home page has a dark hero behind the navbar; every other page
  // has a light background, so the bar must stay solid to remain legible.
  const isHome = pathname === "/";
  const isSolid = isHome ? isScrolled || isMobileMenuOpen : true;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Section anchors only exist on the home page; elsewhere let the browser
  // follow "/#section" so it navigates home first.
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      setIsMobileMenuOpen(false);
      if (!href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const sectionHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isSolid ? "navbar-solid" : "navbar-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src={LOGO.mark}
              width={1400}
              height={1400}
              alt=""
              aria-hidden="true"
              className="w-11 h-11 rounded-full object-cover ring-1 ring-gold/40 shadow-sm group-hover:ring-gold transition-all"
            />
            <div className="leading-tight">
              <span
                className={`font-heading text-base sm:text-lg font-bold block transition-colors ${
                  isSolid ? "text-brown" : "text-white"
                }`}
              >
                {HOTEL.name}
              </span>
              <span
                className={`hidden sm:block text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  isSolid ? "text-brown-light/70" : "text-white/70"
                }`}
              >
                Bhaktapur, Nepal
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isSolid
                    ? "text-brown-light hover:text-clay"
                    : "text-white/90 hover:text-gold"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={sectionHref("#contact")}
              onClick={(e) => handleNavClick(e, "#contact")}
              className="btn-glow bg-gold text-brown px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gold-light transition-colors"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isSolid ? "text-brown" : "text-white"
            }`}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-6 pt-2 space-y-3 bg-white/95 backdrop-blur-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={sectionHref(link.href)}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block text-brown-light hover:text-clay font-medium py-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={sectionHref("#contact")}
            onClick={(e) => handleNavClick(e, "#contact")}
            className="block text-center bg-gold text-brown px-6 py-3 rounded-full font-semibold hover:bg-gold-light transition-colors mt-4"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}
