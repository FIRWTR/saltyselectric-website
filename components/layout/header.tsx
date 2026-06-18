"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageSquare,
  AlertTriangle,
  Menu,
  X,
  ChevronDown,
  Zap,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { services } from "@/lib/data/services";
import { cities } from "@/lib/data/cities";

const serviceLinks = services.map((s) => ({
  name: s.name,
  href: `/services/${s.slug}`,
}));

const cityLinks = cities.map((c) => ({
  name: c.name,
  href: `/service-areas/${c.slug}`,
}));

function DropdownMenu({
  label,
  items,
}: {
  label: string;
  items: { name: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-white transition-colors py-2"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 z-50 min-w-[220px] rounded-lg shadow-xl overflow-hidden"
            style={{ backgroundColor: "var(--navy)", border: "1px solid rgba(244,123,32,0.2)" }}
          >
            <div className="py-2 max-h-80 overflow-y-auto">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-black/30" : ""
      }`}
      style={{ backgroundColor: "var(--dark-gray)" }}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-lg"
            style={{ backgroundColor: "var(--orange)" }}
          >
            <Zap size={20} className="text-white" fill="white" />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="font-extrabold text-white tracking-wider text-base uppercase"
              style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
            >
              Salty&apos;s Electric
            </span>
            <span className="text-[10px] text-white/60 tracking-widest uppercase">
              Battle Ground, WA
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            Home
          </Link>
          <DropdownMenu label="Services" items={serviceLinks} />
          <Link
            href="/about"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            About
          </Link>
          <DropdownMenu label="Service Areas" items={cityLinks} />
          <Link
            href="/reviews"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            Reviews
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="tel:+15648880500"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: "var(--navy)" }}
          >
            <Phone size={14} />
            Call
          </a>
          <a
            href="sms:+15648880500"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90"
            style={{ backgroundColor: "var(--navy)" }}
          >
            <MessageSquare size={14} />
            Text
          </a>
          <a
            href="/emergency"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90"
            style={{
              backgroundColor: "var(--orange)",
              animation: "pulse-orange 2s infinite",
            }}
          >
            <AlertTriangle size={14} />
            Emergency
          </a>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            className="lg:hidden text-white p-2"
            aria-label="Open navigation menu"
          >
            <Menu size={24} />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] p-0 border-l-0"
            style={{ backgroundColor: "var(--dark-gray)" }}
          >
            <div className="flex flex-col h-full">
              <div
                className="flex items-center justify-between px-4 py-4 border-b"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg"
                    style={{ backgroundColor: "var(--orange)" }}
                  >
                    <Zap size={16} className="text-white" fill="white" />
                  </div>
                  <span
                    className="font-extrabold text-white tracking-wider text-sm uppercase"
                    style={{ fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif" }}
                  >
                    Salty&apos;s Electric
                  </span>
                </div>
                <SheetClose
                  className="text-white/70 hover:text-white"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </SheetClose>
              </div>
              <nav className="flex-1 overflow-y-auto py-4">
                {[
                  { href: "/", label: "Home" },
                  { href: "/services", label: "Services" },
                  { href: "/about", label: "About" },
                  { href: "/service-areas", label: "Service Areas" },
                  { href: "/reviews", label: "Reviews" },
                  { href: "/blog", label: "Blog" },
                  { href: "/contact", label: "Contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-5 py-3 text-white/80 hover:text-white hover:bg-white/5 transition-colors border-b text-sm font-medium"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div
                className="p-4 border-t space-y-2"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <a
                  href="tel:+15648880500"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: "var(--navy)" }}
                >
                  <Phone size={16} />
                  (564) 888-0500
                </a>
                <a
                  href="/emergency"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-bold text-white"
                  style={{ backgroundColor: "var(--orange)" }}
                >
                  <AlertTriangle size={16} />
                  24/7 Emergency
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
