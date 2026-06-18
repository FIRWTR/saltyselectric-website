import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone, MessageSquare, Shield, Zap, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "About Jared Bolsoy | Salty's Electric",
  description:
    "Learn about Jared Bolsoy, owner of Salty's Electric in Battle Ground, WA. Licensed, bonded, and insured electrical contractor serving Southwest Washington.",
};

const values = [
  {
    title: "Owner-Operated",
    description:
      "Jared personally handles every job. No dispatchers, no subcontractors — just direct, honest service from the owner.",
  },
  {
    title: "Quality Workmanship",
    description:
      "Every project is completed to the highest standards. Clean installs, proper materials, and code-compliant work — every time.",
  },
  {
    title: "Honest Communication",
    description:
      "Clear estimates, no hidden fees, and straight answers. Jared keeps you informed throughout your project.",
  },
  {
    title: "Attention to Detail",
    description:
      "From the initial assessment to the final inspection, Jared takes pride in getting every detail right.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 text-white"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--orange)" }}>
            Owner-Operated Electrician
          </p>
          <h1
            className="font-extrabold uppercase mb-4 text-white"
            style={{
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            }}
          >
            About Salty&apos;s Electric
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Battle Ground, WA&apos;s trusted owner-operated electrical contractor — serving Southwest Washington with
            clean, safe, and reliable electrical work.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* About Jared */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className="font-extrabold text-3xl uppercase mb-5"
              style={{
                color: "var(--navy)",
                fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              }}
            >
              Meet Jared Bolsoy
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Jared Bolsoy is the owner and operator of Salty&apos;s Electric, a licensed electrical contracting
                business based in Battle Ground, Washington. With a passion for quality workmanship and honest
                service, Jared founded Salty&apos;s Electric to provide Southwest Washington with the kind of
                electrical services he&apos;d want in his own home.
              </p>
              <p>
                As an owner-operated business, every project is handled personally by Jared. When you call Salty&apos;s
                Electric, you get Jared — not a dispatcher routing you to an unknown subcontractor. He&apos;s there
                from the estimate to the final inspection.
              </p>
              <p>
                Jared is a WA State Licensed Electrical Contractor, fully bonded and insured. He serves residential,
                commercial, and industrial clients throughout Clark County and surrounding areas.
              </p>
            </div>
          </div>
          <div
            className="rounded-3xl overflow-hidden flex items-center justify-center aspect-square"
            style={{ background: "linear-gradient(135deg, #0D2B45 0%, #060f1a 100%)", border: "1px solid rgba(244,123,32,0.2)" }}
          >
            <div className="text-center p-8">
              <Zap
                style={{ width: 100, height: 100, color: "var(--orange)", margin: "0 auto" }}
                fill="rgba(244,123,32,0.2)"
              />
              <p
                className="text-white font-extrabold text-3xl uppercase mt-4"
                style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
              >
                Jared Bolsoy
              </p>
              <p className="text-white/60 text-sm mt-1">Owner & Electrician</p>
              <p className="text-white/40 text-xs mt-0.5">Battle Ground, WA</p>
              <div className="flex items-center justify-center gap-1 mt-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Credentials */}
        <div>
          <h2
            className="font-extrabold text-3xl uppercase mb-8 text-center"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            Licensed, Bonded & Insured
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: Shield,
                title: "WA State Licensed",
                description: "Fully licensed electrical contractor in Washington State. License #SALTYELL001.",
              },
              {
                icon: Shield,
                title: "Bonded",
                description: "Bonded for your protection. Every project is covered.",
              },
              {
                icon: Shield,
                title: "Fully Insured",
                description: "Comprehensive liability insurance. You&apos;re protected on every job.",
              },
            ].map((cred) => {
              const Icon = cred.icon;
              return (
                <div
                  key={cred.title}
                  className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl"
                  style={{ backgroundColor: "var(--off-white)", border: "1px solid rgba(13,43,69,0.08)" }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
                  >
                    <Icon size={22} style={{ color: "var(--orange)" }} />
                  </div>
                  <h3
                    className="font-bold text-lg uppercase"
                    style={{
                      color: "var(--navy)",
                      fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                    }}
                  >
                    {cred.title}
                  </h3>
                  <p className="text-gray-600 text-sm" dangerouslySetInnerHTML={{ __html: cred.description }} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Values */}
        <div>
          <h2
            className="font-extrabold text-3xl uppercase mb-8 text-center"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex gap-4 p-6 rounded-2xl bg-white border"
                style={{ borderColor: "rgba(13,43,69,0.08)" }}
              >
                <CheckCircle2
                  size={22}
                  className="shrink-0 mt-0.5"
                  style={{ color: "var(--orange)" }}
                />
                <div>
                  <h3
                    className="font-bold text-lg mb-1"
                    style={{
                      color: "var(--navy)",
                      fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                    }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission */}
        <div
          className="rounded-3xl p-10 text-white text-center"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <h2
            className="font-extrabold text-3xl uppercase mb-4"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Our Mission
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            &ldquo;Clean, Safe, and Reliable Electrical Work Done Right the First Time.&rdquo;
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+15648880500"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white uppercase transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--orange)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              <Phone size={18} />
              Call Jared
            </a>
            <Link
              href="/#estimate"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white uppercase transition-all hover:opacity-90 border"
              style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
