"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MessageSquare, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* Hero */}
      <div
        className="py-16 md:py-20 px-4 text-white text-center"
        style={{ background: "linear-gradient(135deg, #060f1a 0%, #0D2B45 100%)" }}
      >
        <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--orange)" }}>
          Get in Touch
        </p>
        <h1
          className="font-extrabold uppercase mb-4 text-white"
          style={{
            fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          Contact Us
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto text-lg">
          Questions, estimates, or emergencies — Jared is ready to help.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div>
          <h2
            className="font-extrabold text-2xl uppercase mb-7"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            Contact Information
          </h2>
          <div className="space-y-5">
            <a
              href="tel:+15648880500"
              className="flex items-start gap-4 group"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
              >
                <Phone size={20} style={{ color: "var(--orange)" }} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">Phone</p>
                <p className="font-semibold" style={{ color: "var(--navy)" }}>(564) 888-0500</p>
              </div>
            </a>

            <a
              href="sms:+15648880500"
              className="flex items-start gap-4 group"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
              >
                <MessageSquare size={20} style={{ color: "var(--orange)" }} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">Text</p>
                <p className="font-semibold" style={{ color: "var(--navy)" }}>(564) 888-0500</p>
              </div>
            </a>

            <a
              href="mailto:jared@saltyselectric.com"
              className="flex items-start gap-4 group"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
              >
                <Mail size={20} style={{ color: "var(--orange)" }} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">Email</p>
                <p className="font-semibold" style={{ color: "var(--navy)" }}>jared@saltyselectric.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
              >
                <MapPin size={20} style={{ color: "var(--orange)" }} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">Location</p>
                <p className="font-semibold" style={{ color: "var(--navy)" }}>
                  Battle Ground, WA 98604
                </p>
                <p className="text-sm text-gray-500">Serving Southwest Washington</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: "rgba(244,123,32,0.12)" }}
              >
                <Clock size={20} style={{ color: "var(--orange)" }} />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">Hours</p>
                <p className="font-semibold" style={{ color: "var(--navy)" }}>
                  Mon–Fri: 7am–6pm
                </p>
                <p className="text-sm text-gray-600">Sat: 8am–4pm</p>
                <p className="text-sm font-medium" style={{ color: "var(--orange)" }}>
                  24/7 Emergency Service Available
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div
            className="mt-8 rounded-2xl overflow-hidden aspect-video flex items-center justify-center"
            style={{ backgroundColor: "var(--off-white)", border: "1px solid rgba(13,43,69,0.1)" }}
          >
            <div className="text-center p-6">
              <MapPin size={32} className="mx-auto mb-2" style={{ color: "var(--orange)" }} />
              <p className="font-semibold text-sm" style={{ color: "var(--navy)" }}>
                Battle Ground, WA 98604
              </p>
              <p className="text-xs text-gray-500 mt-1">Serving all of Southwest Washington</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2
            className="font-extrabold text-2xl uppercase mb-7"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
            }}
          >
            Send a Message
          </h2>

          {submitted ? (
            <div
              className="rounded-2xl p-10 text-center flex flex-col items-center gap-4"
              style={{ backgroundColor: "var(--off-white)", border: "1px solid rgba(13,43,69,0.08)" }}
            >
              <CheckCircle2 size={50} style={{ color: "var(--orange)" }} />
              <h3
                className="font-extrabold text-xl uppercase"
                style={{
                  color: "var(--navy)",
                  fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                }}
              >
                Message Sent!
              </h3>
              <p className="text-gray-600 text-sm max-w-xs">
                Thanks for reaching out. Jared will be in touch soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Name <span style={{ color: "var(--orange)" }}>*</span>
                  </label>
                  <Input type="text" placeholder="Your name" required className="h-11" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Phone <span style={{ color: "var(--orange)" }}>*</span>
                  </label>
                  <Input type="tel" placeholder="(xxx) xxx-xxxx" required className="h-11" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Email
                </label>
                <Input type="email" placeholder="your@email.com" className="h-11" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  How Can We Help?
                </label>
                <Textarea
                  placeholder="Tell us about your project or question..."
                  rows={5}
                  className="resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-extrabold text-white text-lg uppercase tracking-wide transition-all hover:opacity-90"
                style={{
                  backgroundColor: "var(--orange)",
                  fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                }}
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
