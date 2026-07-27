import type { ReactNode } from "react";

interface LegalPageProps {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}

/** Shared shell for the Privacy Policy and Terms pages. */
export default function LegalPage({
  title,
  updated,
  intro,
  children,
}: LegalPageProps) {
  return (
    <div className="pt-28 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10 pb-8 border-b border-cream">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brown mb-3">
            {title}
          </h1>
          <p className="text-brown-light text-sm">Last updated: {updated}</p>
          <p className="text-brown-light leading-relaxed mt-5">{intro}</p>
        </header>

        <div className="legal-body space-y-8">{children}</div>
      </div>
    </div>
  );
}

export function Section({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-heading text-xl sm:text-2xl font-bold text-brown mb-3">
        {heading}
      </h2>
      <div className="text-brown-light leading-relaxed space-y-3 text-[15px]">
        {children}
      </div>
    </section>
  );
}
