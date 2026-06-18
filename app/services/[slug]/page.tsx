import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getServiceBySlug } from "@/lib/data/services";
import { CheckCircle2, Phone, MessageSquare, ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.name} | Salty's Electric`,
    description: `${service.description} Salty's Electric — licensed, bonded, insured electrician serving Southwest Washington. Call (564) 888-0500.`,
    alternates: {
      canonical: `https://saltyselectric.com/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.longDescription,
    provider: {
      "@type": "ElectricalContractor",
      name: "Salty's Electric",
      telephone: "+15648880500",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Battle Ground",
        addressRegion: "WA",
        postalCode: "98604",
      },
    },
    areaServed: "Southwest Washington",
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
            href="/services"
            className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-5 transition-colors"
          >
            <ArrowLeft size={14} />
            All Services
          </Link>
          <h1
            className="font-extrabold uppercase text-white mb-3"
            style={{
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
            }}
          >
            {service.name}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">{service.description}</p>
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
              About This Service
            </h2>
            <p className="text-gray-700 leading-relaxed text-base">{service.longDescription}</p>
          </div>

          <div>
            <h2
              className="font-extrabold text-2xl uppercase mb-4"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
            >
              What&apos;s Included
            </h2>
            <ul className="space-y-2.5">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: "var(--orange)" }} />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl p-6"
            style={{ backgroundColor: "rgba(13,43,69,0.05)", border: "1px solid rgba(13,43,69,0.1)" }}
          >
            <h3
              className="font-bold text-xl uppercase mb-2"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
            >
              Why Salty&apos;s Electric?
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Owner-operated by Jared Bolsoy, Salty&apos;s Electric is licensed, bonded, and insured to handle all
              your {service.name.toLowerCase()} needs. You get direct communication with the person doing the work
              — no middlemen, no surprises.
            </p>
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
              Get a Free Estimate
            </h3>
            <p className="text-white/70 text-sm mb-5">
              Call or text Jared directly for a no-obligation estimate on your project.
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
              <Link
                href="/#estimate"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm uppercase transition-all hover:opacity-90 border"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "white" }}
              >
                Request Online
              </Link>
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
              Other Services
            </h4>
            <ul className="space-y-1.5">
              {services
                .filter((s) => s.slug !== service.slug)
                .slice(0, 5)
                .map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-1 text-sm text-gray-600 hover:text-orange-500 transition-colors"
                    >
                      <ArrowRight size={12} />
                      {s.name}
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/services"
                  className="flex items-center gap-1 text-sm font-semibold hover:opacity-80 transition-colors"
                  style={{ color: "var(--orange)" }}
                >
                  <ArrowRight size={12} />
                  View All Services
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
