import { useState } from "react";
import { motion } from "motion/react";
import { Compass, Lightbulb, PenTool, Braces, Rocket, ShieldCheck, Clock, ArrowRight } from "lucide-react";

interface ProcessTimelineProps {
  onOpenBooking: () => void;
}

export default function ProcessTimeline({ onOpenBooking }: ProcessTimelineProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      idx: "01",
      title: "Discovery & Audit",
      duration: "3-5 Days",
      icon: Compass,
      concept: "Deep Brand Mapping",
      deliverable: "Tech Spec Scope & Interactive Figma Wireframe Outline",
      color: "from-cyan-400 to-blue-500",
      description: "We dive straight into understanding your conversion objectives, ideal clients, and legacy blockages. We map out your target site topology, asset assets, and strategic competitor weaknesses.",
    },
    {
      idx: "02",
      title: "Strategy & Topology",
      duration: "4 Days",
      icon: Lightbulb,
      concept: "Flow Optimization Planning",
      deliverable: "Site Architecture Blueprint & UX Layout Topology",
      color: "from-blue-500 to-indigo-500",
      description: "Defining page structures, routing logic, conversion steps, and animation speed multipliers. We construct the full architecture blueprints before committing any visual styles.",
    },
    {
      idx: "03",
      title: "Prototyping & Visual Design",
      duration: "1-2 Weeks",
      icon: PenTool,
      concept: "Premium Interactive Layouts",
      deliverable: "Full High-Fidelity Interactive Figma Prototype",
      color: "from-indigo-500 to-brand-accent",
      description: "We assemble bespoke dark-themed glassmorphism templates, layout variables, and beautiful graphics. The output is a high-fidelity creative framework tailored carefully to match your unique brand authority.",
    },
    {
      idx: "04",
      title: "Production & Coding",
      duration: "2-3 Weeks",
      icon: Braces,
      concept: "Optimal GPU Compiled Web",
      deliverable: "Clean, Verified React Portfolio Repository",
      color: "from-brand-accent to-[#8B5CF6]",
      description: "We write clean, lightweight, semantic TypeScript code utilizing React and compiled with rapid Vite. Every asset is cached. Fluid scrolling systems are calibrated for maximum performance.",
    },
    {
      idx: "05",
      title: "Global Deployment & Launch",
      duration: "2 Days",
      icon: Rocket,
      concept: "Edge Caching & Performance Vitals",
      deliverable: "Live SSL Cloud-Service & Domain Router Configuration",
      color: "from-[#8B5CF6] to-brand-cyan",
      description: "Domain setups are routed securely. We check core vitals scores to guarantee lightning-fast global loads. Your custom digital site is live, optimized, and ready to capture immediate conversions.",
    },
  ];

  const ActiveIcon = steps[activeStep].icon;

  return (
    <section id="process" className="relative py-24 bg-brand-bg select-none">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] rounded-full bg-brand-accent/5 blur-[120.0px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Title Block */}
        <div className="space-y-4 max-w-xl text-left">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent font-bold">
            OUR DEPLOYMENT SYSTEM
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-900 tracking-tight leading-none">
            How We <span className="font-editorial italic font-normal text-slate-800">Construct</span>.
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-glow to-brand-cyan"> Timeline Process</span>
          </h2>
          <p className="text-sm text-stone-600 font-medium">
            Click through our sequential phases to see exactly how we guide a custom specification build from starting discovery to live digital launch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="timeline-interactive-block">
          
          {/* Left Column: Interactive timeline steppers */}
          <div className="lg:col-span-5 space-y-4">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isSelected = activeStep === index;
              return (
                <button
                  type="button"
                  key={step.idx}
                  onClick={() => setActiveStep(index)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-brand-accent text-slate-950 shadow-md translate-x-1.5"
                      : "bg-stone-50 border-stone-200 text-stone-500 hover:bg-stone-100 hover:border-stone-300"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-xs font-semibold ${
                      isSelected ? "text-brand-accent font-bold" : "text-stone-500"
                    }`}>
                      {step.idx}
                    </span>
                    <div className={`p-2 rounded bg-stone-100 ${isSelected ? "text-brand-glow" : "text-stone-400"}`}>
                      <StepIcon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${isSelected ? "text-slate-900" : "text-stone-700"}`}>{step.title}</p>
                      <p className="text-[10px] text-stone-500 font-semibold">{step.concept}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-stone-600 font-bold bg-stone-100 border border-stone-200/60 px-2 py-0.5 rounded">
                    {step.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed focused step information */}
          <div className="lg:col-span-7">
            <motion.div
              layout
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative p-8 rounded-2xl border border-stone-200 bg-white text-left space-y-6 overflow-hidden min-h-[350px] flex flex-col justify-between shadow-xl"
            >
              {/* Accent colored radial overlay */}
              <div className={`absolute top-0 right-0 w-44 h-44 rounded-full bg-gradient-to-tr ${steps[activeStep].color} opacity-10 blur-[60px] pointer-events-none`} />

              <div className="space-y-4">
                {/* Header detail */}
                <div className="flex justify-between items-center pb-4 border-b border-stone-150">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-stone-150 text-brand-accent rounded-xl">
                      <ActiveIcon className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-brand-accent uppercase font-bold">STAGE {steps[activeStep].idx}</span>
                      <h3 className="text-xl font-display font-extrabold text-slate-950">{steps[activeStep].title}</h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-stone-600 font-semibold">
                    <Clock className="w-4 h-4 text-stone-500" />
                    <span>Duration Target: {steps[activeStep].duration}</span>
                  </div>
                </div>

                <p className="text-sm text-stone-600 font-semibold leading-relaxed min-h-[75px]">
                  {steps[activeStep].description}
                </p>

                {/* Scope Highlight deliverables */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-150 space-y-2">
                  <span className="text-[9px] font-mono text-stone-500 tracking-wider uppercase font-bold block">RESERVED DELIVERABLE</span>
                  <div className="flex items-start gap-2 text-xs text-slate-900 font-bold">
                    <ShieldCheck className="w-4.5 h-4.5 text-brand-cyan shrink-0 mt-0.5" />
                    <span className="font-bold">{steps[activeStep].deliverable}</span>
                  </div>
                </div>
              </div>

               {/* Lead action button */}
              <div className="pt-4 flex items-center justify-between border-t border-stone-150">
                <span className="text-[10px] text-stone-500 font-semibold">Guaranteed timeline with full design reviews</span>
                <button
                  onClick={onOpenBooking}
                  className="px-5 py-2.5 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-bold rounded-lg text-xs tracking-wider uppercase flex items-center gap-1 hover:translate-x-0.5 transition-transform cursor-pointer shadow"
                >
                  Configure Spec Proposal <ArrowRight className="w-3.5 h-3.5 text-brand-cyan" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
