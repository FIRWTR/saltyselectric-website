"use client";

import { motion } from "framer-motion";
import { Phone, ZapOff, CloudLightning, Flame, Zap, CircuitBoard, AlertTriangle } from "lucide-react";

const emergencyTypes = [
  { icon: ZapOff, label: "Power Outages" },
  { icon: CloudLightning, label: "Storm Damage" },
  { icon: Flame, label: "Burning Smell" },
  { icon: Zap, label: "Sparking Outlets" },
  { icon: CircuitBoard, label: "Breaker Problems" },
  { icon: AlertTriangle, label: "Failed Panels" },
];

export function EmergencySection() {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-24 px-4"
      style={{ background: "linear-gradient(135deg, #050d16 0%, #0a1825 100%)" }}
    >
      {/* Animated background lightning bolt */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Zap
          style={{ width: 600, height: 600, color: "var(--orange)" }}
          className="rotate-12"
        />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/50 text-sm font-semibold uppercase tracking-widest mb-2">
            Available 24 Hours, 7 Days a Week
          </p>
          <h2
            className="font-extrabold uppercase leading-none mb-3"
            style={{
              color: "var(--orange)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(3rem, 9vw, 6rem)",
            }}
          >
            Electrical
            <br />
            Emergency?
          </h2>
          <p
            className="text-white text-xl md:text-2xl font-semibold mb-10"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Call Salty&apos;s Electric Now.
          </p>
        </motion.div>

        {/* Emergency Types Grid */}
        <motion.div
          className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {emergencyTypes.map((type) => {
            const Icon = type.icon;
            return (
              <div key={type.label} className="flex flex-col items-center gap-2">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(244,123,32,0.15)",
                    border: "1px solid rgba(244,123,32,0.3)",
                  }}
                >
                  <Icon size={26} style={{ color: "var(--orange)" }} />
                </div>
                <span className="text-white/70 text-xs text-center leading-tight">{type.label}</span>
              </div>
            );
          })}
        </motion.div>

        {/* Big CTA Button */}
        <motion.a
          href="tel:+15648880500"
          className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-extrabold text-xl md:text-2xl uppercase tracking-wide shadow-2xl"
          style={{
            backgroundColor: "var(--orange)",
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            animation: "pulse-orange 2s infinite",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <Phone size={28} />
          24/7 Emergency Service — (564) 888-0500
        </motion.a>

        <motion.p
          className="text-white/40 text-sm mt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          Jared personally answers every emergency call
        </motion.p>
      </div>
    </section>
  );
}
