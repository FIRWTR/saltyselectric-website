"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, MessageSquare, ClipboardList, CheckCircle, Zap } from "lucide-react";

const sparks = [
  { x: "15%", y: "30%", delay: 0, duration: 2.5 },
  { x: "80%", y: "20%", delay: 0.8, duration: 3 },
  { x: "60%", y: "70%", delay: 1.5, duration: 2.2 },
  { x: "25%", y: "65%", delay: 0.4, duration: 2.8 },
  { x: "90%", y: "55%", delay: 2, duration: 2.4 },
  { x: "45%", y: "15%", delay: 1.2, duration: 3.1 },
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden w-full"
      style={{
        background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 50%, #0a2036 100%)",
        minHeight: "600px",
      }}
    >
      {/* Animated spark particles */}
      {sparks.map((spark, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            left: spark.x,
            top: spark.y,
            backgroundColor: "#F47B20",
            boxShadow: "0 0 6px 2px rgba(244,123,32,0.6)",
          }}
          animate={{
            y: [0, -40, -80],
            x: [0, 10, -5],
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0.2],
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Mountain silhouette SVG */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-auto"
          style={{ display: "block" }}
        >
          <path
            d="M0 160L0 110L120 60L200 90L320 30L440 75L540 10L650 65L760 25L870 80L960 40L1060 90L1160 45L1280 85L1360 50L1440 70L1440 160Z"
            fill="rgba(13,43,69,0.6)"
          />
          <path
            d="M0 160L0 130L80 100L160 120L260 70L380 100L480 50L580 85L680 45L800 90L900 55L1000 100L1100 65L1200 105L1300 75L1440 95L1440 160Z"
            fill="rgba(247,245,242,0.05)"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12">
        {/* Left: Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5 text-white/90"
              style={{ backgroundColor: "rgba(244,123,32,0.25)", border: "1px solid rgba(244,123,32,0.4)" }}
            >
              <CheckCircle size={13} style={{ color: "var(--orange)" }} />
              Licensed • Bonded • Insured | Battle Ground, WA
            </div>
          </motion.div>

          <motion.h1
            className="text-white uppercase leading-none mb-4"
            style={{
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.01em",
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Powering
            <br />
            <span style={{ color: "var(--orange)" }}>Southwest</span>
            <br />
            Washington
          </motion.h1>

          <motion.p
            className="text-white/80 text-lg md:text-xl font-medium mb-3"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            With Reliable Electrical Solutions
          </motion.p>

          <motion.p
            className="text-white/65 text-base mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Owner-operated by Jared Bolsoy — delivering clean, safe, and reliable electrical work
            for homes, businesses, and industrial facilities throughout Clark County.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a
              href="tel:+15648880500"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white text-base transition-all hover:opacity-90 hover:scale-105 shadow-lg"
              style={{
                backgroundColor: "var(--orange)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                fontSize: "1.1rem",
                letterSpacing: "0.05em",
              }}
            >
              <Phone size={20} />
              CALL (564) 888-0500
            </a>
            <a
              href="sms:+15648880500"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white text-base transition-all hover:opacity-90 border"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                borderColor: "rgba(255,255,255,0.2)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                fontSize: "1.1rem",
                letterSpacing: "0.05em",
              }}
            >
              <MessageSquare size={20} />
              TEXT US
            </a>
            <Link
              href="#estimate"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white text-base transition-all hover:opacity-90 border"
              style={{
                backgroundColor: "rgba(13,43,69,0.6)",
                borderColor: "rgba(244,123,32,0.4)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                fontSize: "1.1rem",
                letterSpacing: "0.05em",
              }}
            >
              <ClipboardList size={20} />
              FREE ESTIMATE
            </Link>
          </motion.div>
        </div>

        {/* Right: Graphic / Truck Placeholder */}
        <motion.div
          className="hidden lg:flex flex-1 items-center justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div
            className="relative w-full max-w-md aspect-square rounded-3xl flex items-center justify-center overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(244,123,32,0.15) 0%, rgba(13,43,69,0.8) 100%)",
              border: "1px solid rgba(244,123,32,0.25)",
            }}
          >
            {/* Big lightning bolt graphic */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Zap
                className="text-orange-400"
                style={{ width: 180, height: 180, color: "var(--orange)", filter: "drop-shadow(0 0 40px rgba(244,123,32,0.5))" }}
                fill="rgba(244,123,32,0.2)"
              />
            </motion.div>

            {/* Corner sparkles */}
            {[
              { top: "12%", left: "12%" },
              { top: "12%", right: "12%" },
              { bottom: "12%", left: "12%" },
              { bottom: "12%", right: "12%" },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{ ...pos, backgroundColor: "var(--orange)", boxShadow: "0 0 10px 4px rgba(244,123,32,0.4)" }}
                animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
              />
            ))}

            {/* Tagline overlay */}
            <div className="absolute bottom-0 left-0 right-0 px-5 py-4 text-center"
              style={{ background: "linear-gradient(transparent, rgba(6,15,26,0.9))" }}>
              <p className="text-white/90 text-sm font-semibold">
                &ldquo;Clean, Safe, and Reliable Electrical Work<br />Done Right the First Time&rdquo;
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
