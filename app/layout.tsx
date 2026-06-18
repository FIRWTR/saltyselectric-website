import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/top-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingButtons } from "@/components/floating-buttons";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saltyselectric.com"),
  title: {
    default: "Salty's Electric | Licensed Electrician Battle Ground, WA",
    template: "%s | Salty's Electric",
  },
  description:
    "Salty's Electric — Owner-operated, licensed, bonded, and insured electrician in Battle Ground, WA. Serving Southwest Washington with residential, commercial, and industrial electrical services. Call (564) 888-0500.",
  keywords: [
    "electrician Battle Ground WA",
    "electrician Vancouver WA",
    "electrical contractor Southwest Washington",
    "residential electrician",
    "commercial electrician",
    "panel upgrade",
    "EV charger installation",
    "emergency electrician",
    "Salty's Electric",
    "Jared Bolsoy electrician",
    "licensed electrician Clark County",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saltyselectric.com",
    siteName: "Salty's Electric",
    title: "Salty's Electric | Licensed Electrician Battle Ground, WA",
    description:
      "Owner-operated, licensed, bonded, and insured electrician in Battle Ground, WA. Residential, commercial, and industrial electrical services across Southwest Washington.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Salty's Electric — Battle Ground, WA Electrician",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salty's Electric | Licensed Electrician Battle Ground, WA",
    description:
      "Owner-operated electrician in Battle Ground, WA. Licensed, bonded, insured. Serving Southwest Washington.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://saltyselectric.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ElectricalContractor",
  name: "Salty's Electric",
  url: "https://saltyselectric.com",
  telephone: "+15648880500",
  email: "jared@saltyselectric.com",
  description:
    "Owner-operated, licensed, bonded, and insured electrical contractor in Battle Ground, WA serving Southwest Washington.",
  slogan: "Clean, Safe, and Reliable Electrical Work Done Right the First Time",
  founder: {
    "@type": "Person",
    name: "Jared Bolsoy",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Battle Ground",
    addressRegion: "WA",
    postalCode: "98604",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.7804,
    longitude: -122.5296,
  },
  areaServed: [
    "Battle Ground, WA",
    "Vancouver, WA",
    "Ridgefield, WA",
    "Camas, WA",
    "Washougal, WA",
    "La Center, WA",
    "Woodland, WA",
    "Clark County, WA",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  hasCredential: "WA State Electrical Contractor License",
  image: "https://saltyselectric.com/og-image.jpg",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ backgroundColor: "var(--off-white)" }}>
        <TopBar />
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
