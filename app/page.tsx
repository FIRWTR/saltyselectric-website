import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { CTABar } from "@/components/sections/cta-bar";
import { ServicesGrid } from "@/components/sections/services-grid";
import { EmergencySection } from "@/components/sections/emergency-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { EstimateForm } from "@/components/sections/estimate-form";
import { ServiceAreas } from "@/components/sections/service-areas";
import { Reviews } from "@/components/sections/reviews";

export const metadata: Metadata = {
  title: "Salty's Electric | Licensed Electrician Battle Ground, WA",
  description:
    "Salty's Electric — Owner-operated, licensed, bonded, and insured electrician in Battle Ground, WA. Residential, commercial, and industrial electrical services across Southwest Washington. Call (564) 888-0500.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CTABar />
      <ServicesGrid />
      <EmergencySection />
      <WhyChooseUs />
      <EstimateForm />
      <ServiceAreas />
      <Reviews />
    </>
  );
}
