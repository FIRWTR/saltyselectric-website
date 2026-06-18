"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Wrench,
  Cpu,
  Building,
  HardHat,
  Home,
  Building2,
  Factory,
  Zap,
  Power,
  Lightbulb,
  Droplets,
  ClipboardList,
} from "lucide-react";
import { services } from "@/lib/data/services";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  Wrench,
  Cpu,
  Building,
  HardHat,
  Home,
  Building2,
  Factory,
  Zap,
  Power,
  Lightbulb,
  Droplets,
  ClipboardList,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ServicesGrid() {
  return (
    <section className="py-16 md:py-24 px-4" style={{ backgroundColor: "var(--off-white)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-2"
            style={{ color: "var(--orange)" }}
          >
            What We Do
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold uppercase mb-4"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              letterSpacing: "-0.01em",
            }}
          >
            Complete Electrical Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            From quick repairs to full commercial buildouts, Salty&apos;s Electric handles every
            aspect of your electrical needs with precision and care.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Zap;
            return (
              <motion.div key={service.slug} variants={cardVariants}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col gap-3 p-5 rounded-xl bg-white border transition-all duration-300 hover:-translate-y-1 h-full"
                  style={{
                    borderColor: "rgba(13,43,69,0.08)",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 8px 32px rgba(244,123,32,0.18), 0 2px 8px rgba(0,0,0,0.08)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(244,123,32,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 1px 4px rgba(0,0,0,0.06)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(13,43,69,0.08)";
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center transition-colors group-hover:scale-110 duration-300"
                    style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
                  >
                    <Icon size={22} style={{ color: "var(--orange)" }} />
                  </div>
                  <div>
                    <h3
                      className="font-bold text-base leading-tight mb-1"
                      style={{
                        color: "var(--navy)",
                        fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                        fontSize: "1rem",
                      }}
                    >
                      {service.name}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                  <div
                    className="mt-auto text-xs font-semibold flex items-center gap-1 transition-colors group-hover:gap-2"
                    style={{ color: "var(--orange)" }}
                  >
                    Learn More →
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-lg uppercase tracking-wide transition-all hover:opacity-90 hover:scale-105"
            style={{
              backgroundColor: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
