import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Phone } from "lucide-react";
import { posts } from "../page";

interface Props {
  params: Promise<{ slug: string }>;
}

const postContent: Record<string, string[]> = {
  "signs-your-electrical-panel-needs-upgrading": [
    "Your home's electrical panel — also called a breaker box or load center — is responsible for safely distributing power throughout your home. Most modern panels are designed to last 25–40 years, but age alone isn't the only reason to consider an upgrade.",
    "Here are five signs that your electrical panel may be due for replacement or upgrade:",
    "1. **Breakers that frequently trip.** If you're constantly resetting tripped breakers, your panel may not be able to handle your home's electrical demand. This is especially common in older homes where demand has outgrown the original panel capacity.",
    "2. **A panel rated at 100 amps or less.** Modern homes typically require 200-amp service to safely power today's appliances, HVAC systems, EV chargers, and more. If you have a 100-amp panel, an upgrade is often necessary.",
    "3. **Burning smell or scorch marks.** A burning smell near your panel or visible scorch marks on breakers or wiring is a serious warning sign. This could indicate overheating or arcing — a potential fire hazard. Call a licensed electrician immediately.",
    "4. **Lights that flicker when appliances run.** If turning on a microwave or vacuum causes your lights to dim or flicker, it's a sign that circuits are overloaded — a common issue in older homes that weren't wired for modern electrical loads.",
    "5. **You have a Federal Pacific or Zinsco panel.** These panel brands have well-documented safety issues and have been involved in numerous house fires. If your home still has one, replacement is strongly recommended.",
    "If you're experiencing any of these issues, don't wait. Contact Salty's Electric for a free assessment of your electrical panel. Jared will give you an honest recommendation and a no-obligation estimate.",
  ],
  "benefits-of-ev-charger-installation": [
    "Electric vehicles are rapidly becoming mainstream, and for good reason — they're cleaner, quieter, and often cheaper to operate than gas-powered vehicles. But one thing many new EV owners discover quickly is that charging on a standard 120V household outlet is painfully slow.",
    "A standard Level 1 charge (using a regular outlet) delivers about 4–5 miles of range per hour. If you drive 30–40 miles a day, that means you'll need 6–10 hours of charging every night just to recover what you used. And during busy weeks, that may not be enough.",
    "**What is a Level 2 EV Charger?**",
    "A Level 2 charger operates on 240 volts — the same voltage as your dryer or stove. These chargers deliver 20–30 miles of range per hour of charging, meaning most drivers can fully charge overnight with ease.",
    "Level 2 chargers require a dedicated 240V circuit and a compatible outlet or hardwired connection. This is a job for a licensed electrician — not a DIY project.",
    "**Benefits of a Professional Level 2 Installation:**",
    "Faster charging — 5x faster than Level 1 in most cases. Safety — a properly installed dedicated circuit prevents overloading. Compatibility — works with all modern EVs including Tesla, Ford, GM, and more. Home value — EV chargers are increasingly considered a home amenity that adds resale value.",
    "Salty's Electric installs Level 2 EV chargers throughout Southwest Washington. We assess your panel capacity, install the dedicated circuit, and mount your charger in the ideal location. Call (564) 888-0500 for a free estimate.",
  ],
  "electrical-safety-tips-homeowners": [
    "Electrical safety might not be top of mind when everything is working properly — but a few simple precautions can protect your family and home from potential hazards. Here are the most important electrical safety tips every Southwest Washington homeowner should follow.",
    "**1. Test your GFCI outlets regularly.** Ground Fault Circuit Interrupter (GFCI) outlets are required by code in bathrooms, kitchens, garages, and outdoor areas. They protect against shock by cutting power when they detect a ground fault. Test them monthly using the test/reset buttons.",
    "**2. Don't overload outlets or power strips.** Plugging too many high-wattage devices into a single outlet or power strip can cause overheating and fires. If you need more outlets, have an electrician add them — don't chain power strips.",
    "**3. Replace damaged extension cords immediately.** Frayed, cracked, or pinched extension cords are a fire and shock hazard. Never run cords under rugs, through doorways, or in areas where they'll be stepped on regularly.",
    "**4. Install arc fault circuit interrupters (AFCIs).** AFCIs are a type of circuit breaker that detects dangerous arcing — a common cause of home fires. Modern electrical codes require them in bedrooms and living spaces. If your home is older, ask your electrician about upgrading.",
    "**5. Know where your electrical panel is.** In an emergency, you need to be able to quickly cut power to your home. Make sure everyone in your household knows where the panel is and how to turn off breakers.",
    "**6. Call a professional for any electrical work.** DIY electrical work is dangerous and often illegal without proper permits and inspections. If something seems wrong with your electrical system, call a licensed electrician.",
    "Questions about your home's electrical safety? Salty's Electric offers electrical safety inspections throughout Southwest Washington. Call Jared at (564) 888-0500.",
  ],
};

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Salty's Electric Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `https://saltyselectric.com/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = postContent[slug] ?? [];

  return (
    <div>
      {/* Hero */}
      <div
        className="py-14 px-4 text-white"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-5 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Blog
          </Link>
          <div className="mb-3">
            <span
              className="text-xs font-semibold uppercase px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "rgba(244,123,32,0.2)", color: "var(--orange)" }}
            >
              {post.category}
            </span>
          </div>
          <h1
            className="font-extrabold text-white mb-4"
            style={{
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
            }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {post.readTime}
            </span>
            <span>By Jared Bolsoy, Salty&apos;s Electric</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="prose prose-lg max-w-none space-y-5">
          {content.map((paragraph, i) => (
            <p key={i} className="text-gray-700 leading-relaxed text-base">
              {paragraph}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div
          className="mt-14 rounded-2xl p-8 text-white text-center"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <h3
            className="font-extrabold text-2xl uppercase mb-3"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Have Questions? Call Jared.
          </h3>
          <p className="text-white/70 mb-5 text-sm">
            Salty&apos;s Electric — licensed, bonded, insured electrician in Battle Ground, WA.
          </p>
          <a
            href="tel:+15648880500"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white uppercase transition-all hover:opacity-90"
            style={{ backgroundColor: "var(--orange)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            <Phone size={18} />
            (564) 888-0500
          </a>
        </div>

        {/* More posts */}
        <div className="mt-10">
          <h3
            className="font-bold text-lg uppercase mb-4"
            style={{ color: "var(--navy)", fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            More Articles
          </h3>
          <div className="space-y-3">
            {posts
              .filter((p) => p.slug !== slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="flex items-start gap-3 p-4 rounded-xl border hover:bg-orange-50 transition-colors"
                  style={{ borderColor: "rgba(13,43,69,0.08)" }}
                >
                  <ArrowLeft size={14} className="rotate-180 mt-0.5 shrink-0" style={{ color: "var(--orange)" }} />
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--navy)" }}>{p.title}</p>
                    <p className="text-xs text-gray-500">{p.date}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
