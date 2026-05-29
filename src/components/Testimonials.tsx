import { useState, useEffect, useRef } from "react";
import { Star, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timeoutRef = useRef<any>(null);

  const feedbacks = [
    {
      id: 1,
      name: "Elizabeth Mercer",
      role: "VP of Product Development",
      company: "Aether Security SaaS",
      rating: 5,
      avatar: "EM",
      bgColor: "bg-purple-950/35",
      text: "The speed optimization aDigital delivered was phenomenal. Our conversions increased by 45% within three weeks of our React launch. The micro-interactions and bento grid layout receive ongoing compliments from enterprise prospects.",
    },
    {
      id: 2,
      name: "Dimitri Volkov",
      role: "Founder & Architect",
      company: "Apex Cognition",
      rating: 5,
      avatar: "DV",
      bgColor: "bg-blue-950/35",
      text: "Building an AI startup requires intense creative expression. aDigital understood this instantly and designed an animated node framework that loads in milliseconds. Absolute wizards with Framer Motion and modern Tailwind styling.",
    },
    {
      id: 3,
      name: "Camille Dubois",
      role: "Lead Creative Planner",
      company: "Chrono Luxury Boutique",
      rating: 5,
      avatar: "CD",
      bgColor: "bg-indigo-950/35",
      text: "Our e-commerce checkout flow is now flawless. Cart abandonments fell to under 12% in the second week using their Stripe pipeline. The watch showcase page feels like exploring a luxury museum in digital format.",
    },
    {
      id: 4,
      name: "Marcus Aurelius II",
      role: "Managing Strategist",
      company: "Ascent Practice Hub",
      rating: 5,
      avatar: "MA",
      bgColor: "bg-slate-900/40",
      text: "Our local patient booking pipeline is fully autonomous. Patients can schedule appointments directly, sync dates to our clinic calendar, and complete down-payments securely. This website saved us thousands in support operations, literally.",
    },
  ];

  useEffect(() => {
    if (!autoplay) return;

    timeoutRef.current = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) * 1 % feedbacks.length);
    }, 5500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [activeIdx, autoplay, feedbacks.length]);

  const handleNext = () => {
    setAutoplay(false);
    setActiveIdx((prev) => (prev + 1) % feedbacks.length);
  };

  const handlePrev = () => {
    setAutoplay(false);
    setActiveIdx((prev) => (prev - 1 + feedbacks.length) % feedbacks.length);
  };

  return (
    <section className="relative py-24 bg-brand-bg select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 text-left max-w-xl">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent">
              REVIEWS AND AUDITS
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-900 tracking-tight leading-none">
              Client <span className="font-editorial italic font-normal text-slate-800">Feedback</span>.
            </h2>
            <p className="text-sm text-stone-600 font-medium leading-relaxed">
              Read transparent experiences and performance audits shared by our high-growth startup, enterprise, and e-commerce partners.
            </p>
          </div>

          {/* Stepper Controllers */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-600 hover:text-slate-900 hover:border-stone-400 hover:bg-stone-100 transition-all cursor-pointer"
              aria-label="Previous review"
            >
              <ArrowLeft className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-600 hover:text-slate-900 hover:border-stone-400 hover:bg-stone-100 transition-all cursor-pointer"
              aria-label="Next review"
            >
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Highlight Focus testimonial with dynamic fade animation */}
        <div className="relative" id="testimonials-focal-deck">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="p-8 sm:p-12 rounded-3xl border border-stone-200 bg-white flex flex-col lg:flex-row gap-10 items-center justify-between text-left relative overflow-hidden shadow-xl"
            >
              {/* Star rating and review quote left column */}
              <div className="space-y-6 flex-1">
                <div className="flex items-center gap-1.5 bg-white z-10 relative">
                  {[...Array(feedbacks[activeIdx].rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current text-yellow-500" />
                  ))}
                  <span className="text-xs font-mono text-stone-500 ml-1.5 font-bold">5.0 SPEC RATING</span>
                </div>

                <blockquote className="text-lg sm:text-2xl font-display font-light text-slate-900 italic leading-relaxed">
                  &ldquo;{feedbacks[activeIdx].text}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4 pt-2">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-cyan to-brand-glow p-[1px] flex items-center justify-center shadow font-bold">
                    <div className="w-full h-full rounded-full bg-stone-100 flex items-center justify-center font-display text-slate-900 text-sm font-semibold">
                      {feedbacks[activeIdx].avatar}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 leading-tight">
                      {feedbacks[activeIdx].name}
                    </h4>
                    <p className="text-xs text-stone-500 font-semibold">
                      {feedbacks[activeIdx].role} • <strong className="text-brand-accent font-bold">{feedbacks[activeIdx].company}</strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Graphical audit checklist right column (high contrast luxury dark panel inside the white theme card) */}
              <div className="w-full lg:w-[280px] p-6 rounded-2xl bg-stone-900 border border-stone-800 text-white space-y-4 shadow-lg">
                <p className="text-[10px] font-mono font-bold tracking-widest text-brand-glow uppercase">CORE PERFORMANCE AUDIT</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-300 font-medium">Page-Load Speeds</span>
                    <span className="font-mono text-emerald-400 font-bold">✓ 0.45s</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-[96%]" />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-300 font-medium">LightHouse Vitals Ratio</span>
                    <span className="font-mono text-emerald-400 font-bold">✓ 100/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full" />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-stone-300 font-medium">Conversion Increase</span>
                    <span className="font-mono text-brand-cyan font-bold">✓ +45%</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-cyan rounded-full w-4/5" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Index bullet indicators */}
        <div className="flex items-center justify-center gap-1.5">
          {feedbacks.map((item, id) => (
            <button
              onClick={() => {
                setAutoplay(false);
                setActiveIdx(id);
              }}
              key={item.id}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === id ? "w-8 bg-brand-accent" : "w-2.5 bg-stone-300 hover:bg-stone-500"
              }`}
              aria-label={`Show review ${id + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
