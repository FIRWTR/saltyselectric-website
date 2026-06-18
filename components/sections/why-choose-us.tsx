"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap } from "lucide-react";

const reasons = [
  "Owner-Operated by Jared Bolsoy",
  "Licensed, Bonded & Insured",
  "Residential, Commercial & Industrial",
  "Quality Workmanship",
  "Honest Communication",
  "Attention to Detail",
  "24/7 Emergency Service",
  "Serving Southwest Washington",
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "var(--orange)" }}
            >
              The Salty&apos;s Difference
            </p>
            <h2
              className="font-extrabold uppercase mb-6"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.05,
              }}
            >
              Why Choose
              <br />
              Salty&apos;s Electric?
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              When you call Salty&apos;s Electric, you get Jared — not a dispatcher, not a sub-contractor.
              An owner-operated electrician who takes personal pride in every job and stands behind his work.
            </p>

            <ul className="space-y-3">
              {reasons.map((reason, i) => (
                <motion.li
                  key={reason}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <CheckCircle2
                    size={20}
                    className="shrink-0"
                    style={{ color: "var(--orange)" }}
                    fill="rgba(244,123,32,0.15)"
                  />
                  <span className="text-gray-700 font-medium">{reason}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="tel:+15648880500"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-xl font-bold text-white text-lg uppercase tracking-wide transition-all hover:opacity-90"
              style={{
                backgroundColor: "var(--orange)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.04 }}
            >
              Call Jared Today
            </motion.a>
          </motion.div>

          {/* Right: Graphic */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #0D2B45 0%, #060f1a 100%)",
                border: "1px solid rgba(244,123,32,0.2)",
              }}
            >
              {/* Animated background glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                style={{ background: "radial-gradient(circle at 50% 50%, rgba(244,123,32,0.12) 0%, transparent 70%)" }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Central lightning graphic */}
              <div className="flex flex-col items-center gap-6 relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Zap
                    style={{ width: 120, height: 120, color: "var(--orange)", filter: "drop-shadow(0 0 30px rgba(244,123,32,0.6))" }}
                    fill="rgba(244,123,32,0.3)"
                  />
                </motion.div>
                <div className="text-center px-6">
                  <p
                    className="text-white font-extrabold text-2xl uppercase mb-1"
                    style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
                  >
                    Jared Bolsoy
                  </p>
                  <p className="text-white/60 text-sm">Owner & Master Electrician</p>
                  <p className="text-white/50 text-xs mt-1">Battle Ground, WA</p>
                </div>
              </div>

              {/* Corner stats */}
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3">
                {[
                  { label: "Owner-Operated", value: "100%" },
                  { label: "Emergency Ready", value: "24/7" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl px-3 py-2.5 text-center"
                    style={{ backgroundColor: "rgba(244,123,32,0.15)", border: "1px solid rgba(244,123,32,0.25)" }}
                  >
                    <div
                      className="text-xl font-extrabold"
                      style={{ color: "var(--orange)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-white/60 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
