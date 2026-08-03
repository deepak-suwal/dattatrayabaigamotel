import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";
import { HOTEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you book a room or use the website of ${HOTEL.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="27 July 2026"
      intro={`These terms apply when you use this website or stay at ${HOTEL.name}. Please read them before making a booking.`}
    >
      <Section heading="Bookings and confirmation">
        <p>
          Enquiries made through this website, by WhatsApp, by phone or by email
          are requests, not confirmed reservations. A booking exists only once we
          have confirmed it to you directly and stated the room, the dates and
          the rate.
        </p>
        <p>
          Rooms are subject to availability. We may decline a booking request at
          our discretion.
        </p>
      </Section>

      <Section heading="Rates">
        <p>
          Room rates are quoted in Nepali Rupees, per room per night, and are
          currently {HOTEL.priceRange}. Rates shown on this website are
          indicative and may change; the rate that applies to your stay is the
          one we confirm to you when we accept your booking.
        </p>
        <p>
          Any applicable taxes and government levies are as notified at the time
          of booking. Extra services such as airport transfers are charged
          separately.
        </p>
      </Section>

      <Section heading="Payment, cancellation and no-show">
        <p>
          Accepted payment methods, any deposit requirement, and the cancellation
          and no-show terms that apply to your stay will be confirmed to you in
          writing when we accept your booking. Please make sure you have received
          and understood those terms before you travel.
        </p>
      </Section>

      <Section heading="Check-in and check-out">
        <p>
          Check-out is by {HOTEL.checkOut}. Please contact us to arrange your
          arrival time. Late check-out may be possible on request and is subject
          to availability; departure after the check-out time without prior
          agreement may be charged as an additional night.
        </p>
        <p>
          All guests must present valid identification at check-in, as required
          by Nepali law.
        </p>
      </Section>

      <Section heading="Occupancy">
        <p>
          Each room has a stated maximum occupancy and may not be occupied by
          more people than that number. Please tell us in advance if you are
          travelling with children so we can advise on suitable arrangements.
        </p>
      </Section>

      <Section heading="Guest conduct and damage">
        <p>
          We ask guests to respect other guests, our staff, our neighbours and
          the historic surroundings of the property. We may ask a guest to leave,
          without refund, for behaviour that is unsafe, unlawful or seriously
          disruptive.
        </p>
        <p>
          Guests are responsible for loss or damage they cause to the property or
          its contents.
        </p>
      </Section>

      <Section heading="Personal belongings">
        <p>
          Please look after your belongings. Except where we are at fault, we are
          not responsible for loss of or damage to items you bring to the
          property or leave in it.
        </p>
      </Section>

      <Section heading="Website content">
        <p>
          We try to keep the information on this website accurate and current,
          but we do not guarantee that it is free of errors. Photographs and
          illustrations are for general presentation and individual rooms may
          differ. Nothing on this website forms part of your booking unless we
          have confirmed it to you directly.
        </p>
      </Section>

      <Section heading="Governing law">
        <p>
          These terms are governed by the laws of Nepal, and the courts of Nepal
          have jurisdiction over any dispute arising from them.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <a href={`mailto:${HOTEL.email}`} className="text-clay hover:underline">
            {HOTEL.email}
          </a>{" "}
          or{" "}
          <a
            href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
            className="text-clay hover:underline"
          >
            {HOTEL.phone}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
