import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Plus, Minus, MessageSquare } from "lucide-react";

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does a premium customized website take to build?",
      answer: "Standard Starter configurations generally compile within 14 days. Growth projects featuring complex database pipelines or custom sliders require 3 to 4 weeks. We coordinate milestones using secure sandbox links, ensuring you inspect the build live as it evolves.",
    },
    {
      question: "Do we own the full Figma layouts and React code repositories?",
      answer: "Absolutely. Upon milestone clearance, absolute design and codebase intellectual ownership transitions to your company directory forever. We deliver pristine Figma file structures, organized Tailwind token libraries, and verified modular React GitHub repositories.",
    },
    {
      question: "Will my digital site genuinely load under 1 second on mobile?",
      answer: "Yes, guaranteed. We bypass heavy, slow page templates entirely. By compiling our sites using modern, lightweight React + Vite architectures with clean global CSS arrays, we secure 99% Lighthouse rankings and sub-second edge loads worldwide.",
    },
    {
      question: "What CMS frameworks do you configure? Do you support headless?",
      answer: "Yes. We support custom headless integrations (Sanity.io, Strapi, Contentful) as well as classic CMS hubs if required. We structure editing interfaces so your teams can publish blogs, edit products, or configure services easily without looking at code.",
    },
    {
      question: "How do you integrate artificial intelligence like Gemini?",
      answer: "We build secure server proxy modules that handle secure AI API handshakes without exposing secrets to browsers. We create smart chatbots, automatic text summary engines, and custom configurators to optimize your service conversion tunnels.",
    },
    {
      question: "What continued warranty support or hosting standard do you apply?",
      answer: "Every platform includes a 30-day post-launch warranty SLA to handle alignment adjustments, script updates, and security health checks. We also offer continuous optimization contracts for speed vitals, SEO, and recurring UI changes.",
    },
  ];

  const handleToggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative py-24 bg-brand-bg select-none">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Title Block */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent block">
            KNOWLEDGE AND SPECIFICATIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-900 tracking-tight leading-none">
            Frequently Asked <span className="font-editorial italic font-normal text-slate-800">Queries</span>.
          </h2>
          <p className="text-sm text-stone-600 font-semibold max-w-lg mx-auto">
            Review detailed criteria covering code ownership, estimated timelines, performance standards, and continued SLA adjustments.
          </p>
        </div>

        {/* FAQs list accordion deck */}
        <div className="space-y-4" id="faq-accordions-deck">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden hover:border-stone-400/80 hover:shadow-md transition-all"
              >
                {/* Header click bar */}
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between text-left transition-all hover:bg-stone-50 cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-accordion-header-${idx}`}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 tracking-wide pr-4">
                    {faq.question}
                  </span>
                  
                  <span className={`p-1.5 rounded-lg bg-stone-100 text-stone-600 border border-stone-200/60 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Animated disclosure body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-stone-100 text-xs sm:text-sm text-stone-600 font-semibold leading-relaxed text-left bg-stone-50/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support direct assistance callout */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-stone-50 border border-stone-200 text-left max-w-xl mx-auto shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-accent/15 text-brand-accent rounded-xl">
              <MessageSquare className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Have other technical or project questions?</p>
              <p className="text-[10px] text-stone-500 font-bold">Speak directly to our engineering coordinators today.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-900 font-bold text-xs rounded-xl border border-stone-200/60 transition-all uppercase whitespace-nowrap"
          >
            Ask us directly
          </a>
        </div>

      </div>
    </section>
  );
}
