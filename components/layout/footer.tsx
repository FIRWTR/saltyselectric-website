import Link from "next/link";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Star,
  AlertTriangle,
  Zap,
  Shield,
} from "lucide-react";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--navy)" }}>
      {/* Emergency Banner */}
      <div
        className="w-full py-4 px-4 text-center"
        style={{ backgroundColor: "var(--orange)" }}
      >
        <a
          href="tel:+15648880500"
          className="inline-flex items-center gap-3 text-white font-bold text-lg hover:opacity-90 transition-opacity"
          style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
        >
          <AlertTriangle size={22} />
          24/7 ELECTRICAL EMERGENCY — CALL NOW: (564) 888-0500
          <AlertTriangle size={22} />
        </a>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-lg"
              style={{ backgroundColor: "var(--orange)" }}
            >
              <Zap size={22} className="text-white" fill="white" />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-extrabold text-white tracking-wider text-xl uppercase"
                style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
              >
                Salty&apos;s Electric
              </span>
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Clean, Safe, and Reliable Electrical Work Done Right the First Time.
          </p>
          <div className="flex items-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-white/70 text-xs ml-1">5.0 Google Reviews</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white/60 hover:text-white transition-colors"
            >
              <FacebookIcon size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/60 hover:text-white transition-colors"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        {/* Contact Column */}
        <div>
          <h3
            className="text-white font-bold text-lg uppercase tracking-wide mb-5"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Contact Us
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href="tel:+15648880500"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Phone size={16} style={{ color: "var(--orange)" }} />
                (564) 888-0500
              </a>
            </li>
            <li>
              <a
                href="sms:+15648880500"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <MessageSquare size={16} style={{ color: "var(--orange)" }} />
                Text Us
              </a>
            </li>
            <li>
              <a
                href="mailto:jared@saltyselectric.com"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Mail size={16} style={{ color: "var(--orange)" }} />
                jared@saltyselectric.com
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "var(--orange)" }} />
                <span>
                  Battle Ground, WA 98604
                  <br />
                  Serving Southwest Washington
                </span>
              </div>
            </li>
            <li>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <Shield size={16} style={{ color: "var(--orange)" }} />
                <span>WA Lic #SALTYELL001</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3
            className="text-white font-bold text-lg uppercase tracking-wide mb-5"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Quick Links
          </h3>
          <ul className="space-y-2">
            {[
              { href: "/services", label: "Services" },
              { href: "/about", label: "About Jared" },
              { href: "/contact", label: "Contact Us" },
              { href: "/service-areas", label: "Service Areas" },
              { href: "/emergency", label: "Emergency Service" },
              { href: "/reviews", label: "Reviews" },
              { href: "/blog", label: "Blog" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h3
            className="text-white font-bold text-lg uppercase tracking-wide mb-5"
            style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
          >
            Our Services
          </h3>
          <ul className="space-y-2">
            {[
              { href: "/services/troubleshooting-repairs", label: "Troubleshooting & Repairs" },
              { href: "/services/service-panel-upgrades", label: "Panel Upgrades" },
              { href: "/services/residential-electrical", label: "Residential Electrical" },
              { href: "/services/commercial-electrical", label: "Commercial Electrical" },
              { href: "/services/ev-chargers", label: "EV Chargers" },
              { href: "/services/generators", label: "Generators" },
              { href: "/services/lighting", label: "Lighting" },
              { href: "/services/hot-tubs-spas", label: "Hot Tubs & Spas" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t px-4 py-5"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <span>© 2026 Salty&apos;s Electric. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white/80 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
