"use client";

import { useState } from "react";
import { HOTEL } from "@/lib/constants";
import { rooms } from "@/data/rooms";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    room: "",
    checkIn: "",
    checkOut: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Construct message for direct WhatsApp booking
  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello Dattatraya Baiga Motel! I would like to make a booking enquiry.\n\nName: ${formData.name || "Guest"}\nRoom: ${formData.room || "Any"}\nCheck-in: ${formData.checkIn || "TBD"}\nCheck-out: ${formData.checkOut || "TBD"}\nMessage: ${formData.message || "No custom message"}`
    );
    return `https://wa.me/97716610000?text=${text}`;
  };

  return (
    <section id="contact" className="py-24 bg-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info Column (LHS) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-gold font-bold uppercase tracking-widest text-sm mb-3 block">
              Reservations
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-6 leading-tight">
              Plan Your <span className="text-green">Bhaktapur</span> Stay
            </h2>
            
            <p className="text-brown-light leading-relaxed mb-8">
              We look forward to welcoming you to the historic town of Bhaktapur. Send us a booking inquiry or reach out directly on WhatsApp to coordinate your check-in, special room requests, or airport pickup.
            </p>

            {/* Quick Contact Info */}
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-cream text-green flex items-center justify-center shrink-0 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gold">Call or WhatsApp</h4>
                  <a href={`tel:${HOTEL.phone}`} className="text-brown font-semibold hover:underline block">
                    {HOTEL.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-cream text-green flex items-center justify-center shrink-0 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gold">Email Us</h4>
                  <a href={`mailto:${HOTEL.email}`} className="text-brown font-semibold hover:underline block">
                    {HOTEL.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-cream text-green flex items-center justify-center shrink-0 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-gold">Policy</h4>
                  <p className="text-brown text-sm">Check-in: {HOTEL.checkIn} | Check-out: {HOTEL.checkOut}</p>
                </div>
              </div>
            </div>

            {/* Price Guarantee Badge */}
            <div className="bg-white border border-cream rounded-3xl p-6 shadow-sm">
              <span className="font-heading text-lg font-bold text-brown block mb-1">
                Direct Booking Perks
              </span>
              <p className="text-xs text-brown-light leading-relaxed">
                Book directly via WhatsApp or our email form to receive the guaranteed lowest rates, free early check-in (subject to availability), and complimentary welcome milk tea.
              </p>
            </div>
          </div>

          {/* Form Column (RHS) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-cream shadow-xl">
            {submitted ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-green/10 rounded-full flex items-center justify-center text-green mx-auto mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-bold text-brown mb-3">
                  Inquiry Received!
                </h3>
                <p className="text-brown-light text-sm max-w-md mx-auto mb-8">
                  Thank you for contacting us. We will verify room availability and get back to you within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="border border-brown/30 text-brown px-6 py-3 rounded-full text-sm font-semibold hover:bg-brown/5 transition-colors"
                  >
                    Send Another Message
                  </button>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-green-light transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider font-bold text-brown mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full bg-beige border border-cream rounded-xl px-4 py-3 text-sm text-brown focus:bg-white focus:outline-green transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-wider font-bold text-brown mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-beige border border-cream rounded-xl px-4 py-3 text-sm text-brown focus:bg-white focus:outline-green transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="room" className="block text-xs uppercase tracking-wider font-bold text-brown mb-2">
                      Preferred Room
                    </label>
                    <select
                      id="room"
                      value={formData.room}
                      onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                      className="w-full bg-beige border border-cream rounded-xl px-4 py-3 text-sm text-brown focus:bg-white focus:outline-green transition-all"
                    >
                      <option value="">Select Room...</option>
                      {rooms.map((r) => (
                        <option key={r.slug} value={r.name}>
                          {r.name} ({r.priceFormatted})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="check-in" className="block text-xs uppercase tracking-wider font-bold text-brown mb-2">
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      id="check-in"
                      value={formData.checkIn}
                      onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                      className="w-full bg-beige border border-cream rounded-xl px-4 py-3 text-sm text-brown focus:bg-white focus:outline-green transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="check-out" className="block text-xs uppercase tracking-wider font-bold text-brown mb-2">
                      Check-Out Date
                    </label>
                    <input
                      type="date"
                      id="check-out"
                      value={formData.checkOut}
                      onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                      className="w-full bg-beige border border-cream rounded-xl px-4 py-3 text-sm text-brown focus:bg-white focus:outline-green transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider font-bold text-brown mb-2">
                    Special Requests or Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g. Airport shuttle required, dietary preferences..."
                    className="w-full bg-beige border border-cream rounded-xl px-4 py-3 text-sm text-brown focus:bg-white focus:outline-green transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-glow w-full bg-brown text-white py-3.5 rounded-full font-semibold hover:bg-brown-light transition-colors text-sm shadow-md"
                  >
                    Submit Booking Inquiry
                  </button>
                  
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green text-white py-3.5 rounded-full font-semibold hover:bg-green-light transition-colors text-sm flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Instant WhatsApp Book</span>
                  </a>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
