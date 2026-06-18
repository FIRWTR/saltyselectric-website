import type { Metadata } from "next";
import { Phone, AlertTriangle, Zap, ZapOff, CloudLightning, Flame, CircuitBoard } from "lucide-react";

export const metadata: Metadata = {
  title: "24/7 Emergency Electrician | Salty's Electric",
  description:
    "24/7 emergency electrical service in Southwest Washington. Power outages, sparking outlets, burning smell, breaker problems — call Salty's Electric now: (564) 888-0500.",
};

const emergencies = [
  { icon: ZapOff, label: "Power Outages", description: "Complete or partial power loss to your home or business." },
  { icon: CloudLightning, label: "Storm Damage", description: "Lightning strikes, downed lines, or storm-related electrical damage." },
  { icon: Flame, label: "Burning Smell", description: "Electrical burning odor from outlets, panels, or walls." },
  { icon: Zap, label: "Sparking Outlets", description: "Visible sparks, arcing, or popping from electrical outlets or switches." },
  { icon: CircuitBoard, label: "Breaker Problems", description: "Repeatedly tripping breakers or breakers that won't reset." },
  { icon: AlertTriangle, label: "Failed Panels", description: "Electrical panel failures, hot panels, or signs of overheating." },
];

export default function EmergencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EmergencyService",
    name: "Salty's Electric — 24/7 Emergency Electrical Service",
    telephone: "+15648880500",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: "Southwest Washington",
  };

  return (
    <div style={{ backgroundColor: "#050d16" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden px-4 pt-20 pb-12 text-center">
        {/* Background zap */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Zap style={{ width: 500, height: 500, color: "var(--orange)" }} />
        </div>

        <div className="relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-bold text-sm mb-6 animate-pulse"
            style={{ backgroundColor: "rgba(244,123,32,0.3)", border: "1px solid rgba(244,123,32,0.5)" }}
          >
            <AlertTriangle size={16} style={{ color: "var(--orange)" }} />
            AVAILABLE 24 HOURS / 7 DAYS A WEEK
          </div>

          <h1
            className="font-extrabold uppercase leading-none mb-4"
            style={{
              color: "var(--orange)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(3.5rem, 12vw, 8rem)",
            }}
          >
            Electrical
            <br />
            <span className="text-white">Emergency?</span>
          </h1>

          <p
            className="text-white text-2xl md:text-3xl font-semibold mb-4"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Don&apos;t Wait. Call Salty&apos;s Electric Now.
          </p>

          <p className="text-white/60 text-base mb-10 max-w-xl mx-auto">
            Jared personally answers every emergency call. Fast response times throughout Southwest Washington.
          </p>

          {/* Big Call Button */}
          <a
            href="tel:+15648880500"
            className="inline-flex items-center gap-4 px-12 py-6 rounded-2xl text-white font-extrabold text-2xl md:text-3xl uppercase tracking-wide shadow-2xl transition-all hover:scale-105"
            style={{
              backgroundColor: "var(--orange)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              animation: "pulse-orange 2s infinite",
            }}
          >
            <Phone size={34} />
            (564) 888-0500
          </a>

          <p className="text-white/40 text-sm mt-4">Tap to call — we answer 24/7</p>
        </div>
      </div>

      {/* Emergency Types */}
      <div className="max-w-5xl mx-auto px-4 py-14">
        <h2
          className="text-white font-extrabold text-3xl uppercase text-center mb-10"
          style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
        >
          We Handle These Emergencies
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {emergencies.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex gap-4 p-6 rounded-2xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(244,123,32,0.2)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(244,123,32,0.15)" }}
                >
                  <Icon size={24} style={{ color: "var(--orange)" }} />
                </div>
                <div>
                  <h3
                    className="font-bold text-white text-lg mb-1"
                    style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
                  >
                    {item.label}
                  </h3>
                  <p className="text-white/60 text-sm">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety Warning */}
      <div
        className="max-w-3xl mx-auto px-4 pb-10"
      >
        <div
          className="rounded-2xl p-8 text-center"
          style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <h3
            className="text-white font-extrabold text-xl uppercase mb-3"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            ⚠️ Electrical Safety First
          </h3>
          <p className="text-white/70 text-sm leading-relaxed">
            If you smell burning, see sparks, or suspect an electrical fire — <strong className="text-white">evacuate immediately</strong> and{" "}
            <strong className="text-white">call 911</strong>. Once you&apos;re safe, call Salty&apos;s Electric to assess and repair the damage.
          </p>
          <a
            href="tel:+15648880500"
            className="inline-flex items-center gap-2 mt-5 px-7 py-3.5 rounded-xl font-bold text-white uppercase transition-all hover:opacity-90"
            style={{
              backgroundColor: "var(--orange)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            <Phone size={18} />
            Call Now: (564) 888-0500
          </a>
        </div>
      </div>
    </div>
  );
}
