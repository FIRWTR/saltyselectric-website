import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cities, getCityBySlug } from "@/lib/data/cities";
import { services } from "@/lib/data/services";
import { CheckCircle2, Phone, MessageSquare, ArrowLeft, ArrowRight, MapPin } from "lucide-react";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return { title: "City Not Found" };
  return {
    title: `Electrician ${city.name}, WA | Salty's Electric`,
    description: `${city.description} Licensed, bonded, and insured. Call (564) 888-0500 for a free estimate.`,
    alternates: {
      canonical: `https://saltyselectric.com/service-areas/${citySlug}`,
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ElectricalContractor",
    name: "Salty's Electric",
    telephone: "+15648880500",
    url: `https://saltyselectric.com/service-areas/${citySlug}`,
    areaServed: {
      "@type": "City",
      name: city.name,
      addressRegion: "WA",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Battle Ground",
      addressRegion: "WA",
      postalCode: "98604",
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <div
        className="py-16 px-4 text-white"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <div className="max-w-4xl mx-auto">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-5 transition-colors"
          >
            <ArrowLeft size={14} />
            All Service Areas
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={20} style={{ color: "var(--orange)" }} />
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--orange)" }}>
              {city.county}
            </span>
          </div>
          <h1
            className="font-extrabold uppercase text-white mb-3"
            style={{
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
            }}
          >
            Electrician in<br />{city.name}, WA
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">{city.description}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <h2
              className="font-extrabold text-2xl uppercase mb-4"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
            >
              Electrical Services in {city.name}
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Salty&apos;s Electric provides comprehensive electrical services to residents and businesses in{" "}
              {city.name}, WA. Owner-operated by Jared Bolsoy, we&apos;re licensed, bonded, and insured to handle
              everything from routine repairs to complete electrical system installations.
            </p>
            <p className="text-gray-700 leading-relaxed">
              When you hire Salty&apos;s Electric, you get Jared himself on every job — not a subcontractor. That
              means consistent quality, honest communication, and electrical work done right the first time.
            </p>
          </div>

          <div>
            <h2
              className="font-extrabold text-xl uppercase mb-4"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
            >
              Services Available in {city.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="flex items-center gap-2 p-3 rounded-lg border text-sm transition-all hover:border-orange-300 hover:bg-orange-50"
                  style={{ borderColor: "rgba(13,43,69,0.08)" }}
                >
                  <CheckCircle2 size={15} style={{ color: "var(--orange)" }} />
                  <span className="text-gray-700 font-medium">{service.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl p-6"
            style={{ backgroundColor: "rgba(13,43,69,0.04)", border: "1px solid rgba(13,43,69,0.1)" }}
          >
            <h3
              className="font-bold text-xl uppercase mb-2"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
            >
              Why Hire Salty&apos;s Electric in {city.name}?
            </h3>
            <ul className="space-y-2 mt-3">
              {[
                "Owner-operated — Jared personally handles every job",
                "WA State Licensed Electrical Contractor",
                "Bonded and fully insured for your protection",
                "24/7 emergency electrical service available",
                "Honest, upfront pricing with no surprises",
                "Clean, safe, code-compliant work guaranteed",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 size={15} className="shrink-0 mt-0.5" style={{ color: "var(--orange)" }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div
            className="rounded-2xl p-6 text-white"
            style={{ backgroundColor: "var(--navy)" }}
          >
            <h3
              className="font-extrabold text-xl uppercase mb-4"
              style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              Call Your Local Electrician
            </h3>
            <p className="text-white/70 text-sm mb-5">
              Serving {city.name} and all of Southwest Washington.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+15648880500"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white text-sm uppercase transition-all hover:opacity-90"
                style={{ backgroundColor: "var(--orange)" }}
              >
                <Phone size={16} />
                (564) 888-0500
              </a>
              <a
                href="sms:+15648880500"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm uppercase transition-all hover:opacity-90 border"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "white" }}
              >
                <MessageSquare size={16} />
                Text Us
              </a>
            </div>
          </div>

          <div
            className="rounded-2xl p-5"
            style={{ backgroundColor: "var(--off-white)", border: "1px solid rgba(13,43,69,0.1)" }}
          >
            <h4
              className="font-bold text-sm uppercase mb-3"
              style={{ color: "var(--navy)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              Nearby Service Areas
            </h4>
            <ul className="space-y-1.5">
              {cities
                .filter((c) => c.slug !== city.slug)
                .slice(0, 5)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/service-areas/${c.slug}`}
                      className="flex items-center gap-1 text-sm text-gray-600 hover:text-orange-500 transition-colors"
                    >
                      <ArrowRight size={12} />
                      {c.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
