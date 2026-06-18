"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { services } from "@/lib/data/services";
import { CheckCircle2, Paperclip, Send } from "lucide-react";

export function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);
  const [contact, setContact] = useState<"call" | "text">("call");
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="estimate"
      className="py-16 md:py-24 px-4"
      style={{ backgroundColor: "var(--off-white)" }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-2"
            style={{ color: "var(--orange)" }}
          >
            No Obligation
          </p>
          <h2
            className="font-extrabold uppercase mb-4"
            style={{
              color: "var(--navy)",
              fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            Get a Free Estimate
          </h2>
          <p className="text-gray-600">
            Fill out the form below and Jared will get back to you quickly to discuss your project.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {submitted ? (
            <div
              className="rounded-2xl p-12 text-center flex flex-col items-center gap-4"
              style={{ backgroundColor: "white", border: "1px solid rgba(13,43,69,0.08)" }}
            >
              <CheckCircle2 size={60} style={{ color: "var(--orange)" }} />
              <h3
                className="font-extrabold text-2xl uppercase"
                style={{
                  color: "var(--navy)",
                  fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                }}
              >
                Request Received!
              </h3>
              <p className="text-gray-600 max-w-sm">
                Thank you! Jared will review your request and reach out shortly. For immediate
                service, call{" "}
                <a href="tel:+15648880500" className="font-semibold" style={{ color: "var(--orange)" }}>
                  (564) 888-0500
                </a>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-8 space-y-5"
              style={{ backgroundColor: "white", border: "1px solid rgba(13,43,69,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Name <span style={{ color: "var(--orange)" }}>*</span>
                  </label>
                  <Input
                    type="text"
                    placeholder="Your full name"
                    required
                    className="h-11 text-base"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Phone <span style={{ color: "var(--orange)" }}>*</span>
                  </label>
                  <Input
                    type="tel"
                    placeholder="(xxx) xxx-xxxx"
                    required
                    className="h-11 text-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    className="h-11 text-base"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Address
                  </label>
                  <Input
                    type="text"
                    placeholder="Service address or city"
                    className="h-11 text-base"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Service Needed
                </label>
                <Select>
                  <SelectTrigger className="h-11 w-full text-base">
                    <SelectValue placeholder="Select a service..." />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.slug} value={service.slug}>
                        {service.name}
                      </SelectItem>
                    ))}
                    <SelectItem value="other">Other / Not Sure</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Project Details
                </label>
                <Textarea
                  placeholder="Describe your project or issue in as much detail as possible..."
                  rows={4}
                  className="text-base resize-none"
                />
              </div>

              {/* File Upload */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Photos (Optional)
                </label>
                <input
                  type="file"
                  ref={fileRef}
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files && files.length > 0) {
                      setFileName(
                        files.length === 1 ? files[0].name : `${files.length} files selected`
                      );
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors hover:bg-gray-50 w-full"
                  style={{ borderColor: "rgba(13,43,69,0.15)", color: "var(--navy)" }}
                >
                  <Paperclip size={16} style={{ color: "var(--orange)" }} />
                  {fileName ?? "Attach photos of the job..."}
                </button>
              </div>

              {/* Preferred Contact */}
              <div className="space-y-2">
                <label className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Preferred Contact Method
                </label>
                <div className="flex gap-4">
                  {(["call", "text"] as const).map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contact"
                        value={option}
                        checked={contact === option}
                        onChange={() => setContact(option)}
                        className="accent-orange-500"
                        style={{ accentColor: "var(--orange)" }}
                      />
                      <span className="text-sm font-medium capitalize text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-extrabold text-white text-lg uppercase tracking-wide transition-all hover:opacity-90 hover:scale-[1.01] shadow-lg"
                style={{
                  backgroundColor: "var(--orange)",
                  fontFamily: "var(--font-barlow), 'Barlow Condensed', sans-serif",
                }}
              >
                <Send size={20} />
                Send Request
              </button>

              <p className="text-center text-xs text-gray-400">
                By submitting this form you agree to be contacted by Salty&apos;s Electric regarding your project.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
