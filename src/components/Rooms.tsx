import { rooms } from "@/data/rooms";
import RoomCard from "./RoomCard";

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-bold uppercase tracking-widest text-sm mb-3 block">
            Our Accommodations
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-4">
            Luxurious Rooms & Suites
          </h2>
          <div className="ornament" />
          <p className="text-brown-light text-sm sm:text-base mt-4">
            Discover a perfect sanctuary tailored to your needs. Each of our rooms features authentic Newari craftsmanship blended with modern amenities for a cozy, memorable stay in Bhaktapur.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div key={room.slug} className="h-full">
              <RoomCard room={room} />
            </div>
          ))}
        </div>

        {/* Pricing notice */}
        <div className="mt-16 text-center text-sm text-brown-light bg-beige rounded-2xl p-6 max-w-2xl mx-auto border border-cream">
          <p className="font-semibold text-brown mb-1">
            Need customized accommodation or group booking?
          </p>
          <p>
            Please contact us directly at <span className="text-green font-bold">+977-1-6610000</span> or email us at <span className="text-green font-bold">info@baigamotel.com</span>. We provide customized packages and special rates for long-term stays.
          </p>
        </div>

      </div>
    </section>
  );
}
