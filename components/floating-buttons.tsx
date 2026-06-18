"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Phone, MessageSquare } from "lucide-react";
import Link from "next/link";

export function FloatingButtons() {
  return (
    <>
      {/* Floating Emergency Button - Right side, always visible */}
      <motion.div
        className="fixed right-0 top-1/2 z-50 -translate-y-1/2"
        initial={{ x: 60 }}
        animate={{ x: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
      >
        <Link
          href="/emergency"
          className="flex flex-col items-center gap-1 px-3 py-4 text-white font-bold text-xs rounded-l-xl shadow-2xl"
          style={{
            backgroundColor: "var(--orange)",
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            animation: "pulse-orange 2s infinite",
          }}
          aria-label="24/7 Emergency Electrical Service"
        >
          <AlertTriangle size={18} className="rotate-0" style={{ writingMode: "horizontal-tb" }} />
          <span style={{ writingMode: "vertical-lr", transform: "rotate(180deg)", letterSpacing: "0.1em" }}>
            EMERGENCY
          </span>
        </Link>
      </motion.div>

      {/* Mobile Bottom Bar - visible on small screens only */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden"
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      >
        <a
          href="tel:+15648880500"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-white text-xs font-bold"
          style={{ backgroundColor: "var(--navy)" }}
          aria-label="Call Salty's Electric"
        >
          <Phone size={20} />
          <span>CALL</span>
        </a>
        <a
          href="sms:+15648880500"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-white text-xs font-bold"
          style={{ backgroundColor: "var(--dark-gray)" }}
          aria-label="Text Salty's Electric"
        >
          <MessageSquare size={20} />
          <span>TEXT</span>
        </a>
        <a
          href="/emergency"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-white text-xs font-bold"
          style={{
            backgroundColor: "var(--orange)",
            animation: "pulse-orange 2s infinite",
          }}
          aria-label="24/7 Emergency Service"
        >
          <AlertTriangle size={20} />
          <span>EMERGENCY</span>
        </a>
      </motion.div>
    </>
  );
}
