import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import { HOTEL } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${HOTEL.name}`,
    default: `${HOTEL.name} - Boutique Hotel in Bhaktapur, Nepal`,
  },
  description: HOTEL.description,
  keywords: [
    "Bhaktapur Hotel",
    "Motel in Bhaktapur",
    "Dattatraya Baiga Motel",
    "Bhaktapur Nepal Accommodation",
    "Boutique Hotel Nepal",
    "Maco Gali",
    "Dattatraya Square Hotel",
    "Affordable Hotel Bhaktapur",
    "Newari Heritage Stay",
  ],
  authors: [{ name: "Dattatraya Baiga Motel" }],
  creator: "Dattatraya Baiga Motel",
  publisher: "Dattatraya Baiga Motel",
  metadataBase: new URL("https://baigamotel.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${HOTEL.name} - Boutique Hotel in Bhaktapur, Nepal`,
    description: HOTEL.description,
    url: "https://baigamotel.com",
    siteName: HOTEL.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body text-brown bg-white antialiased min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
