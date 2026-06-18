"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    stars: 5,
    text: "Jared was incredibly professional and responsive. He fixed our panel issue quickly and explained everything clearly. Highly recommend Salty's Electric!",
    name: "Mike T.",
    city: "Battle Ground",
  },
  {
    stars: 5,
    text: "Called during a power outage emergency and Jared came out right away. Had us up and running in no time. Amazing service!",
    name: "Sarah K.",
    city: "Vancouver",
  },
  {
    stars: 5,
    text: "Excellent communication from start to finish. The work was clean, safe, and done right. Will absolutely use again.",
    name: "David R.",
    city: "Ridgefield",
  },
  {
    stars: 5,
    text: "Installed our EV charger and did a panel upgrade. Fair pricing, quality workmanship, and very punctual.",
    name: "Jennifer M.",
    city: "Camas",
  },
  {
    stars: 5,
    text: "Owner-operated means Jared himself shows up and takes pride in his work. Couldn't be happier.",
    name: "Tom B.",
    city: "Washougal",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Reviews() {
  return (
    <section
      className="py-16 md:py-24 px-4"
      style={{ backgroundColor: "var(--off-white)" }}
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
            Customer Reviews
          </p>
          <h2
            className="font-extrabold uppercase mb-4"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 text-gray-600 font-semibold">5.0 Google Rating</span>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="relative rounded-2xl p-6 bg-white flex flex-col gap-4"
              style={{
                border: "1px solid rgba(13,43,69,0.08)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="absolute top-4 right-4 opacity-10"
                style={{ color: "var(--navy)" }}
              />

              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm leading-relaxed flex-1">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm" style={{ color: "var(--navy)" }}>
                    {review.name}
                  </p>
                  <p className="text-xs text-gray-500">{review.city}, WA</p>
                </div>
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "rgba(66,133,244,0.1)", color: "#4285F4" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google Review
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA to more reviews */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-base transition-all hover:opacity-90"
            style={{
              backgroundColor: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            Read All Reviews on Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
