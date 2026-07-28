import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";
import { HOTEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${HOTEL.name} collects, uses, and protects the personal information of guests and website visitors.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="27 July 2026"
      intro={`This policy explains what personal information ${HOTEL.name} collects when you visit this website or make a booking enquiry, how we use it, and the choices you have.`}
    >
      <Section heading="Who we are">
        <p>
          {HOTEL.name} is a guest house located at {HOTEL.address}. For any
          question about this policy or about your personal information, contact
          us at{" "}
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

      <Section heading="Information we collect">
        <p>
          This website does not use analytics, advertising, or tracking cookies,
          and it does not host a contact form. We only receive personal
          information when you choose to contact us directly.
        </p>
        <p>When you enquire or book, we typically receive:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>your name and the contact detail you used (phone or email);</li>
          <li>your intended arrival and departure dates and room preference;</li>
          <li>anything else you choose to tell us, such as special requests.</li>
        </ul>
        <p>
          At check-in, Nepali law requires us to record guest identification
          details, including passport or citizenship information for each guest.
        </p>
      </Section>

      <Section heading="How we use it">
        <p>
          We use your information only to respond to your enquiry, manage your
          reservation and stay, meet our legal record-keeping obligations, and
          arrange any extra service you request such as an airport transfer.
        </p>
        <p>
          We do not sell your personal information, and we do not use it to send
          marketing messages unless you have asked us to.
        </p>
      </Section>

      <Section heading="Messaging services">
        <p>
          Our booking buttons open a conversation in WhatsApp. Messages you send
          that way are handled under WhatsApp&rsquo;s own privacy terms as well
          as this policy. If you would rather not use WhatsApp, please call or
          email us instead.
        </p>
      </Section>

      <Section heading="Sharing">
        <p>
          We share personal information only where it is necessary: with a
          transport provider if you ask us to arrange a transfer, with the
          authorities where the law requires it, and with service providers who
          help us operate the property. We do not transfer guest data to third
          parties for their own marketing.
        </p>
      </Section>

      <Section heading="How long we keep it">
        <p>
          Enquiry messages are kept only as long as needed to deal with the
          enquiry. Reservation and guest registration records are kept for as
          long as Nepali law requires, and then deleted or destroyed.
        </p>
      </Section>

      <Section heading="Your choices">
        <p>
          You may ask us what personal information we hold about you, ask us to
          correct it if it is wrong, or ask us to delete it where we are not
          legally required to keep it. Contact us using the details above and we
          will respond as soon as we reasonably can.
        </p>
      </Section>

      <Section heading="External links">
        <p>
          This site links to Google Maps and may link to social media profiles.
          Those services are operated by other companies and have their own
          privacy policies; we are not responsible for their practices.
        </p>
      </Section>

      <Section heading="Changes">
        <p>
          If we change this policy we will update the date shown at the top of
          this page.
        </p>
      </Section>
    </LegalPage>
  );
}
