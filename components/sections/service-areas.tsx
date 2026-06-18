"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { cities } from "@/lib/data/cities";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function ServiceAreas() {
  return (
    <section
      className="py-16 md:py-24 px-4 bg-white"
    >
      <div className="max-w-7xl mx-auto">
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
            Where We Work
          </p>
          <h2
            className="font-extrabold uppercase mb-4"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            Service Areas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Proudly serving Southwest Washington — from Battle Ground to Vancouver and beyond.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {cities.map((city) => (
            <motion.div key={city.slug} variants={itemVariants}>
              <Link
                href={`/service-areas/${city.slug}`}
                className="group flex flex-col items-center justify-center gap-2 p-4 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5"
                style={{ borderColor: "rgba(13,43,69,0.1)", backgroundColor: "var(--off-white)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "var(--navy)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--navy)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "var(--off-white)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(13,43,69,0.1)";
                }}
              >
                <MapPin
                  size={18}
                  className="transition-colors group-hover:text-white"
                  style={{ color: "var(--orange)" }}
                />
                <span
                  className="font-bold text-sm transition-colors group-hover:text-white"
                  style={{
                    color: "var(--navy)",
                    fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                  }}
                >
                  {city.name}
                </span>
                <span
                  className="text-xs transition-colors group-hover:text-white/70"
                  style={{ color: "var(--dark-gray)", opacity: 0.6 }}
                >
                  SW Washington
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-gray-500 text-sm mb-4">
            Don&apos;t see your city? We likely serve your area.
          </p>
          <a
            href="tel:+15648880500"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-base transition-all hover:opacity-90"
            style={{
              backgroundColor: "var(--orange)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            Call to Confirm Your Area
          </a>
        </motion.div>
      </div>
    </section>
  );
}
