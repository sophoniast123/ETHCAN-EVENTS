import type { Metadata } from "next";
import { Fraunces, Manrope, Noto_Serif_Ethiopic } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"],
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const ethiopic = Noto_Serif_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "600"],
  variable: "--font-ethiopic",
  display: "swap",
});

const SITE_URL = "https://www.ethcanevents.ca";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ETHCAN Events — Premium Ethiopian-Canadian Events in Toronto",
    template: "%s | ETHCAN Events",
  },
  description:
    "ETHCAN Events produces premium Ethiopian-Canadian weddings, cultural festivals, corporate galas, concerts, and community celebrations in Toronto and across Canada.",
  keywords: [
    "Ethiopian events Toronto",
    "Habesha wedding planner",
    "Ethiopian festival Canada",
    "Enkutatash Toronto",
    "Ethiopian-Canadian events",
    "cultural event planning",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ETHCAN Events",
    title: "ETHCAN Events — Celebrating Culture, Creating Memories",
    description:
      "Premium Ethiopian-Canadian weddings, festivals, concerts, and corporate events in Toronto & beyond.",
    locale: "en_CA",
    images: [
      {
        url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Guests celebrating at an ETHCAN Events production",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ETHCAN Events — Celebrating Culture, Creating Memories",
    description:
      "Premium Ethiopian-Canadian events in Toronto & beyond: weddings, festivals, concerts, galas.",
  },
  robots: { index: true, follow: true },
};

/** JSON-LD structured data for local-business rich results. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  "@id": SITE_URL,
  name: "ETHCAN Events",
  description:
    "Premium Ethiopian-Canadian event production company: weddings, cultural festivals, corporate events, concerts, and community celebrations.",
  url: SITE_URL,
  telephone: "+1-416-555-0192",
  email: "hello@ethcanevents.ca",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1200 Danforth Ave, Suite 204",
    addressLocality: "Toronto",
    addressRegion: "ON",
    postalCode: "M4J 1M6",
    addressCountry: "CA",
  },
  sameAs: [
    "https://www.instagram.com/ethcanevents",
    "https://www.facebook.com/ethcanevents",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply saved theme before paint to avoid a flash of the wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("ethcan-theme")==="light")document.documentElement.classList.add("light")}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${display.variable} ${body.variable} ${ethiopic.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
