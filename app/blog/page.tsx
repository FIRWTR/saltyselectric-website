import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Electrical Tips & News | Salty's Electric Blog",
  description:
    "Electrical tips, safety advice, and industry news from Salty's Electric — your licensed electrician in Battle Ground, WA.",
};

export const posts = [
  {
    slug: "signs-your-electrical-panel-needs-upgrading",
    title: "5 Signs Your Electrical Panel Needs an Upgrade",
    excerpt:
      "Your electrical panel is the heart of your home's electrical system. Here are five warning signs that it may be time for an upgrade — and why you shouldn't wait.",
    date: "June 10, 2026",
    readTime: "4 min read",
    category: "Panel Upgrades",
    image: null,
  },
  {
    slug: "benefits-of-ev-charger-installation",
    title: "Why Every EV Owner Should Have a Level 2 Home Charger",
    excerpt:
      "Relying on a standard 120V outlet to charge your electric vehicle is slow and can strain your home's wiring. Discover the benefits of a professionally installed Level 2 EV charger.",
    date: "May 28, 2026",
    readTime: "5 min read",
    category: "EV Chargers",
    image: null,
  },
  {
    slug: "electrical-safety-tips-homeowners",
    title: "Electrical Safety Tips Every Southwest Washington Homeowner Should Know",
    excerpt:
      "From GFCI outlets to surge protection, learn the practical steps you can take to keep your family safe and your home's electrical system running properly.",
    date: "May 14, 2026",
    readTime: "6 min read",
    category: "Safety Tips",
    image: null,
  },
];

export default function BlogPage() {
  return (
    <div>
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 text-white text-center"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--orange)" }}>
          Tips & Resources
        </p>
        <h1
          className="font-extrabold uppercase mb-4 text-white"
          style={{
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          Electrical Blog
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto">
          Practical electrical tips, safety advice, and updates from Salty&apos;s Electric.
        </p>
      </div>

      {/* Posts */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="space-y-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col md:flex-row gap-6 p-7 rounded-2xl bg-white border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              style={{ borderColor: "rgba(13,43,69,0.1)" }}
            >
              {/* Image Placeholder */}
              <div
                className="w-full md:w-48 h-40 rounded-xl shrink-0 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #0D2B45 0%, #1E293B 100%)" }}
              >
                <span
                  className="font-extrabold text-xs uppercase text-white/60 px-2 text-center"
                  style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
                >
                  {post.category}
                </span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="text-xs font-semibold uppercase px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: "rgba(244,123,32,0.12)", color: "var(--orange)" }}
                  >
                    {post.category}
                  </span>
                </div>
                <h2
                  className="font-bold text-xl mb-2 group-hover:opacity-80 transition-opacity"
                  style={{
                    color: "var(--navy)",
                    fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                  }}
                >
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                  <span
                    className="flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all"
                    style={{ color: "var(--orange)" }}
                  >
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
