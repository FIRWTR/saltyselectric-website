import type { Metadata } from "next";
import { Star, Quote, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Customer Reviews | Salty's Electric",
  description:
    "Read what customers say about Salty's Electric in Southwest Washington. 5-star Google reviews for electrician services in Battle Ground, Vancouver, and Clark County, WA.",
};

const reviews = [
  {
    stars: 5,
    text: "Jared was incredibly professional and responsive. He fixed our panel issue quickly and explained everything clearly. Highly recommend Salty's Electric!",
    name: "Mike T.",
    city: "Battle Ground",
    service: "Panel Upgrade",
    date: "March 2026",
  },
  {
    stars: 5,
    text: "Called during a power outage emergency and Jared came out right away. Had us up and running in no time. Amazing service!",
    name: "Sarah K.",
    city: "Vancouver",
    service: "Emergency Service",
    date: "February 2026",
  },
  {
    stars: 5,
    text: "Excellent communication from start to finish. The work was clean, safe, and done right. Will absolutely use again.",
    name: "David R.",
    city: "Ridgefield",
    service: "Residential Wiring",
    date: "January 2026",
  },
  {
    stars: 5,
    text: "Installed our EV charger and did a panel upgrade. Fair pricing, quality workmanship, and very punctual.",
    name: "Jennifer M.",
    city: "Camas",
    service: "EV Charger & Panel",
    date: "December 2025",
  },
  {
    stars: 5,
    text: "Owner-operated means Jared himself shows up and takes pride in his work. Couldn't be happier.",
    name: "Tom B.",
    city: "Washougal",
    service: "Electrical Repairs",
    date: "November 2025",
  },
  {
    stars: 5,
    text: "Jared installed a generator transfer switch for us. Explained the whole process and was incredibly thorough. Professional and reliable.",
    name: "Robert H.",
    city: "Battle Ground",
    service: "Generator Installation",
    date: "October 2025",
  },
];

export default function ReviewsPage() {
  return (
    <div>
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 text-white text-center"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--orange)" }}>
          5-Star Service
        </p>
        <h1
          className="font-extrabold uppercase mb-4 text-white"
          style={{
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          Customer Reviews
        </h1>
        <div className="flex items-center justify-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} size={22} className="fill-yellow-400 text-yellow-400" />
          ))}
          <span className="ml-2 text-white/80 font-semibold text-lg">5.0 Google Rating</span>
        </div>
        <p className="text-white/60 text-sm">Based on verified Google reviews</p>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="relative flex flex-col gap-4 p-7 rounded-2xl bg-white border"
              style={{
                borderColor: "rgba(13,43,69,0.08)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}
            >
              <Quote
                size={36}
                className="absolute top-5 right-5 opacity-10"
                style={{ color: "var(--navy)" }}
              />
              <div className="flex items-center gap-0.5">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed flex-1">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-bold text-sm" style={{ color: "var(--navy)" }}>
                    {review.name}
                  </p>
                  <p className="text-xs text-gray-500">{review.city}, WA · {review.service}</p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "rgba(66,133,244,0.1)", color: "#4285F4" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  Google
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leave a review CTA */}
        <div
          className="mt-14 rounded-3xl p-10 text-white text-center"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <h2
            className="font-extrabold text-3xl uppercase mb-4"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Had a Great Experience?
          </h2>
          <p className="text-white/70 mb-6">
            Your review helps other Southwest Washington residents find reliable electrical service.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white uppercase transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--orange)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              Leave a Google Review
            </a>
            <a
              href="tel:+15648880500"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white uppercase transition-all hover:opacity-90 border"
              style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              <Phone size={18} />
              Call Jared
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
