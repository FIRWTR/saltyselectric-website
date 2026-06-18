import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/data/services";
import { Wrench, Cpu, Building, HardHat, Home, Building2, Factory, Zap, Power, Lightbulb, Droplets, ClipboardList, Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Electrical Services | Salty's Electric",
  description:
    "Complete electrical services in Southwest Washington — troubleshooting, panel upgrades, new construction, EV chargers, generators, and more. Licensed, bonded, insured. Call (564) 888-0500.",
};

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  Wrench, Cpu, Building, HardHat, Home, Building2, Factory, Zap, Power, Lightbulb, Droplets, ClipboardList,
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 text-white text-center"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--orange)" }}>
          What We Offer
        </p>
        <h1
          className="font-extrabold uppercase mb-4 text-white"
          style={{
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          Our Electrical Services
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto text-lg">
          From quick repairs to full commercial installations — Salty&apos;s Electric handles it all.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Zap;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col gap-4 p-7 rounded-2xl bg-white border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ borderColor: "rgba(13,43,69,0.1)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
                >
                  <Icon size={24} style={{ color: "var(--orange)" }} />
                </div>
                <div>
                  <h2
                    className="font-bold text-xl mb-2"
                    style={{
                      color: "var(--navy)",
                      fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                    }}
                  >
                    {service.name}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
                <div className="mt-auto flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all" style={{ color: "var(--orange)" }}>
                  Learn More <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pb-16 text-center">
        <a
          href="tel:+15648880500"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-lg uppercase tracking-wide transition-all hover:opacity-90"
          style={{
            backgroundColor: "var(--orange)",
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
          }}
        >
          <Phone size={20} />
          Call for a Free Estimate: (564) 888-0500
        </a>
      </div>
    </div>
  );
}
