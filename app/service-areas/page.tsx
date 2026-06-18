import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/lib/data/cities";
import { MapPin, Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Service Areas | Salty's Electric — Southwest Washington",
  description:
    "Salty's Electric serves Battle Ground, Vancouver, Ridgefield, Camas, Washougal, La Center, Woodland, and all of Clark County, WA. Licensed, bonded, insured electrician.",
};

export default function ServiceAreasPage() {
  return (
    <div>
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 text-white text-center"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--orange)" }}>
          Where We Work
        </p>
        <h1
          className="font-extrabold uppercase mb-4 text-white"
          style={{
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          Service Areas
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto text-lg">
          Proudly serving Southwest Washington — from Battle Ground to Vancouver and all of Clark County.
        </p>
      </div>

      {/* Cities Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/service-areas/${city.slug}`}
              className="group flex flex-col gap-3 p-6 rounded-2xl bg-white border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ borderColor: "rgba(13,43,69,0.1)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
                >
                  <MapPin size={20} style={{ color: "var(--orange)" }} />
                </div>
                <div>
                  <h2
                    className="font-bold text-xl"
                    style={{
                      color: "var(--navy)",
                      fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                    }}
                  >
                    {city.name}
                  </h2>
                  <p className="text-xs text-gray-500">{city.county}</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{city.description}</p>
              <div
                className="mt-auto flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all"
                style={{ color: "var(--orange)" }}
              >
                View Service Area <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pb-16 text-center">
        <p className="text-gray-600 mb-5">Don&apos;t see your city? Give us a call — we likely cover your area.</p>
        <a
          href="tel:+15648880500"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-lg uppercase tracking-wide transition-all hover:opacity-90"
          style={{
            backgroundColor: "var(--orange)",
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
          }}
        >
          <Phone size={20} />
          Call (564) 888-0500
        </a>
      </div>
    </div>
  );
}
