"use client";

import { Phone, MessageSquare, AlertTriangle, ClipboardList } from "lucide-react";
import Link from "next/link";

const ctaItems = [
  {
    label: "CALL NOW",
    subLabel: "(564) 888-0500",
    href: "tel:+15648880500",
    icon: Phone,
    navy: true,
  },
  {
    label: "TEXT US",
    subLabel: "Quick Response",
    href: "sms:+15648880500",
    icon: MessageSquare,
    navy: false,
  },
  {
    label: "24/7 EMERGENCY",
    subLabel: "We Answer Every Call",
    href: "/emergency",
    icon: AlertTriangle,
    navy: true,
  },
  {
    label: "FREE ESTIMATE",
    subLabel: "No Obligation Quote",
    href: "#estimate",
    icon: ClipboardList,
    navy: false,
  },
];

export function CTABar() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 w-full">
      {ctaItems.map((item) => {
        const Icon = item.icon;
        const Tag = item.href.startsWith("#") || item.href.startsWith("/") ? Link : "a";
        return (
          <Tag
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1 py-5 px-4 text-white text-center transition-all hover:opacity-90 hover:scale-[1.02] active:scale-100"
            style={{
              backgroundColor: item.navy ? "var(--navy)" : "var(--orange)",
            }}
          >
            <Icon size={26} className="mb-1" />
            <span
              className="font-extrabold text-base md:text-lg tracking-wider uppercase"
              style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              {item.label}
            </span>
            <span className="text-xs text-white/80">{item.subLabel}</span>
          </Tag>
        );
      })}
    </div>
  );
}
