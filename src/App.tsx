/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import GlowCursor from "./components/GlowCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustMarquee from "./components/TrustMarquee";
import Services from "./components/Services";
import BentoWork from "./components/BentoWork";
import ProcessTimeline from "./components/ProcessTimeline";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQAccordion from "./components/FAQAccordion";
import Insights from "./components/Insights";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const handleOpenBooking = () => {
    setPreselectedService(undefined);
    setBookingOpen(true);
  };

  const handleOpenWithService = (serviceName: string) => {
    setPreselectedService(serviceName);
    setBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-slate-900 overflow-x-hidden selection:bg-brand-accent/10 selection:text-brand-accent subpixel-text">
      
      {/* 1. Mouse Follow Glow Spotlight Layer */}
      <GlowCursor />

      {/* 2. Frosted Sticky Navigation Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* 3. Main Sections Layout */}
      <main className="relative z-10">
        
        {/* Hero Section + live reactive sandbox */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenBookingWithService={handleOpenWithService}
        />

        {/* Brand logo scrolling track and rating statistics */}
        <TrustMarquee />

        {/* Dynamic Services Catalog */}
        <Services onSelectService={handleOpenWithService} />

        {/* Premium Bento work grids */}
        <BentoWork onOpenBooking={handleOpenBooking} />

        {/* Clickable chronological timeline steps */}
        <ProcessTimeline onOpenBooking={handleOpenBooking} />

        {/* Performance & Speeds speed test benchmark simulator */}
        <WhyUs />

        {/* Client endorsement sliders with performance checklists */}
        <Testimonials />

        {/* Costing tables with and without annual discount toggle */}
        <Pricing onSelectPlan={handleOpenWithService} />

        {/* Latest high-fidelity technology insights */}
        <Insights />

        {/* Custom FAQ Disclosure Accordions */}
        <FAQAccordion />

      </main>

      {/* 4. Complete Footer with final Call to Action */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* 5. Custom Client Configurator Booking Portal Overlay */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectedService={preselectedService}
      />

    </div>
  );
}
