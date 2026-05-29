import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ShieldCheck, Zap, Layers, Play, Calendar, TrendingUp } from "lucide-react";

interface BentoWorkProps {
  onOpenBooking: () => void;
}

export default function BentoWork({ onOpenBooking }: BentoWorkProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Aether SaaS",
      category: "SaaS Website",
      desc: "High-end multi-page subscription app engineered with custom charts, dynamic team controls, and clean stripe integrations.",
      metrics: "4.8% Sign-ups Speed • +140% Conversions",
      tag: "React / Stripe / Recharts",
      style: "lg:col-span-8 h-[380px]",
      gradient: "from-indigo-600 via-brand-accent to-[#050816]",
      interactiveNode: (
        <div className="absolute inset-0 bg-slate-950/80 p-5 flex flex-col justify-between" id="aether-saas-mock-node">
          {/* Header */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono pb-2 border-b border-white/5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-cyan" />
              <span>aether-console // prod</span>
            </div>
            <span>Status: Operational</span>
          </div>

          {/* Active Chart representation and Stats */}
          <div className="grid grid-cols-12 gap-3 my-auto">
            {/* Left Metrics */}
            <div className="col-span-5 space-y-2.5 text-left">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <p className="text-[9px] text-slate-400">Total Revenue</p>
                <p className="text-sm font-mono font-bold text-white">$43,109.80</p>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <p className="text-[9px] text-emerald-400">System Load</p>
                <p className="text-sm font-mono font-bold text-emerald-400">0.05s response</p>
              </div>
            </div>

            {/* Right Chart Bars */}
            <div className="col-span-7 h-24 flex items-end justify-between gap-1 p-2 bg-slate-900/40 rounded-lg border border-white/[0.03]">
              {[35, 45, 20, 60, 85, 40, 100, 75, 90].map((height, i) => (
                <motion.div
                  key={i}
                  className="w-full bg-gradient-to-t from-brand-cyan to-brand-glow rounded-sm"
                  animate={{ height: `${height}%` }}
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>

          {/* Bottom active badge parameters */}
          <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-brand-cyan" /> SECURE SSL ENCRYPTED
            </span>
            <span className="px-2 py-0.5 rounded bg-brand-cyan/20 text-brand-cyan font-bold">ACTIVE DEPLOY</span>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Apex Cognition",
      category: "AI Startup Landing Page",
      desc: "Futuristic layout for an advanced LLM agent featuring particle nodes, scroll triggers, and dynamic code compilers.",
      metrics: "Under 0.4s load speed • Awwwards Site of the Day",
      tag: "Vite / Framer Motion / SVG Nodes",
      style: "lg:col-span-4 h-[380px]",
      gradient: "from-pink-600 via-rose-500 to-[#1e1b4b]",
      interactiveNode: (
        <div className="absolute inset-0 bg-[#07050F] p-5 flex flex-col justify-between text-left" id="apex-ai-node">
          <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pb-2 border-b border-white/5">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-yellow-400 animate-bounce" /> gemini-flash-3.5
            </span>
            <span>Latency: 0.12s</span>
          </div>

          {/* Simulated AI interactive chat bubble */}
          <div className="space-y-2 py-2">
            <div className="p-2 py-1.5 rounded-lg bg-white/5 text-[10px] text-slate-350">
              <p className="font-bold text-[9px] text-brand-cyan uppercase">User Input</p>
              <p>&quot;Generate an executive landing page layout with full GPU speeds...&quot;</p>
            </div>
            <div className="p-2 py-1.5 rounded-lg bg-brand-accent/10 border border-brand-accent/30 text-[10px] text-slate-200">
              <p className="font-bold text-[9px] text-brand-glow uppercase">Apex intelligence</p>
              <p>&quot;Synthesizing canvas viewport widgets. System response configured at 144Hz standard.&quot;</p>
            </div>
          </div>

          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-accent to-pink-500"
              animate={{ width: ["0%", "100%", "0%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Chrono Watch Store",
      category: "E-commerce Store",
      desc: "Deluxe watch boutique detailing smooth visual cart additions, filter states, and instant micro-interactions.",
      metrics: "+300% Cart Transactions • +18% Value Conversion",
      tag: "Next.js / Tailwind layer / Stripe API",
      style: "lg:col-span-4 h-[340px]",
      gradient: "from-slate-100 to-stone-200",
      interactiveNode: (
        <div className="absolute inset-0 bg-stone-50 p-5 flex flex-col justify-between" id="chrono-ecom-node">
          <div className="flex justify-between items-center text-[10px]">
            <span className="font-mono text-brand-accent font-bold">CHRONO // BOUTIQUE</span>
            <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono text-[9px] font-bold">IN STOCK</span>
          </div>

          {/* Watch Visual Mockup */}
          <div className="relative my-auto flex flex-col items-center">
            <div className="w-18 h-18 rounded-full border-2 border-dashed border-stone-200 flex items-center justify-center animate-spin" style={{ animationDuration: "20s" }}>
              <div className="w-14 h-14 rounded-full border border-stone-200 bg-white flex items-center justify-center shadow-sm">
                <span className="text-[9px] font-mono text-stone-600 font-bold">CHRONO</span>
              </div>
            </div>
            {/* Clock Hand indicators */}
            <div className="absolute top-[48%] left-[48%] w-0.5 h-6 bg-brand-accent origin-bottom rounded-full" />
            <div className="absolute top-[48%] left-[48%] w-1 h-5 bg-brand-cyan origin-bottom rounded-full rotate-45" />
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="text-stone-500 font-semibold">Elite Model x1</span>
            <span className="font-extrabold text-slate-900">$4,850.00</span>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "Ascent Clinic Portal",
      category: "Local Business Website",
      desc: "A highly-converting booking platform for a dental surgery hub with schedule calendar and responsive client records.",
      metrics: "Under 1s load speeds • Interactive Patient Portal",
      tag: "React / Calendar API / Google Maps",
      style: "lg:col-span-4 h-[340px]",
      gradient: "from-emerald-100 to-teal-50",
      interactiveNode: (
        <div className="absolute inset-0 bg-stone-50/50 p-5 flex flex-col justify-between text-left border-b border-stone-100" id="ascent-local-node">
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-bold text-slate-900">Ascent Practice Hub</span>
            <Calendar className="w-4 h-4 text-emerald-600" />
          </div>

          {/* Booking visual widget */}
          <div className="p-3 rounded-lg bg-white border border-stone-200/80 my-2 space-y-2 shadow-sm">
            <p className="text-[10px] text-stone-500 font-bold h-5 flex items-center justify-between">
              <span>Appointment Target Date</span>
              <span className="text-[9px] text-emerald-600 font-extrabold font-mono">AVAILABLE TODAY</span>
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {["09:00", "11:00", "13:30", "15:00"].map((t, idx) => (
                <div
                  key={t}
                  className={`p-1 text-[9px] font-bold text-center rounded transition-all ${
                    idx === 2 ? "bg-emerald-600 text-white font-extrabold" : "bg-stone-50 text-stone-600 border border-stone-200/60"
                  }`}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="text-[9px] text-stone-400 font-semibold">
            Booking secured instantly with Stripe deposit
          </div>
        </div>
      ),
    },
    {
      id: 5,
      title: "Elysium Design Studio",
      category: "Agency Website",
      desc: "Award-winning portfolio with horizontal gallery layouts, infinite scroll galleries, and smooth cursor coordinates.",
      metrics: "Grand Prix Awwwards • +200% Content Interaction",
      tag: "Next.js / WebGL / Custom Shader",
      style: "lg:col-span-4 h-[340px]",
      gradient: "from-purple-100 to-pink-50",
      interactiveNode: (
        <div className="absolute inset-0 bg-white p-5 flex flex-col justify-between text-left border-b border-stone-100" id="elysium-agency-node">
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-stone-850 font-bold tracking-widest font-display">ELYSIUM // ARCHIVE</span>
            <span className="text-stone-400 font-bold">Vol. 03</span>
          </div>

          {/* Simulated Art Canvas */}
          <div className="border border-stone-200 rounded-lg p-3 my-2 bg-gradient-to-tr from-brand-accent/5 to-pink-500/5 text-center relative overflow-hidden group-hover:scale-105 duration-300">
            {/* Visual aesthetic element */}
            <div className="h-10 text-xs font-serif italic text-stone-800 flex items-center justify-center tracking-widest font-extrabold">
              THE GOLDEN RATIO
            </div>
            <div className="h-[2px] bg-stone-200 w-4/5 mx-auto" />
            <p className="text-[8px] tracking-[0.2em] font-mono text-stone-500 mt-2 uppercase font-bold">Creative Grid Standard</p>
          </div>

          <div className="flex justify-between items-center text-[10px] text-stone-400 font-bold">
            <span>INDEX: ARCHIVE_STATION</span>
            <TrendingUp className="w-3.5 h-3.5 text-brand-glow" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="work" className="relative py-24 border-t border-stone-200 bg-[#FCFAF7] select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Title Block with dynamic subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-xl text-left">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent">
              FEATURED PRODUCTIONS
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-900 tracking-tight leading-none">
              Engineered <span className="font-editorial italic font-normal text-slate-850">Works</span>.
            </h2>
            <p className="text-sm text-stone-600 font-medium">
              Browse through our customized portfolio solutions. Each bento tile exposes an authentic, live interactive sandbox showcasing dynamic client metrics.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="group px-6 py-3.5 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-bold rounded-xl text-xs flex items-center gap-1.5 tracking-wider uppercase transition-transform hover:scale-[1.02] cursor-pointer"
          >
            Deploy Your Brand Platform <ArrowUpRight className="w-4 h-4 text-brand-cyan group-hover:rotate-45 transition-transform" />
          </button>
        </div>

        {/* Bento Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="bento-portfolio-grid">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className={`${project.style} relative rounded-2xl border border-stone-200 overflow-hidden bg-white shadow-md hover:shadow-xl transition-all group flex flex-col justify-end`}
              onMouseEnter={() => setHoveredCard(project.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              
              {/* Outer visual colored ambient backing */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 pointer-events-none group-hover:scale-105 transition-transform duration-700`} />

              {/* Real interactive live graphics representation */}
              <div className="absolute inset-0 w-full h-[65%] top-0 overflow-hidden border-b border-stone-100 transition-all duration-500 group-hover:h-[62%]">
                {project.interactiveNode}
              </div>

              {/* Description Content base */}
              <div className="p-6 bg-white z-10 space-y-2 border-t border-stone-150 text-left h-[38%] flex flex-col justify-center">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-brand-accent uppercase tracking-wider font-bold">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-mono text-stone-400 font-bold">
                    {project.tag}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-display font-bold text-slate-900 group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  <button
                    onClick={onOpenBooking}
                    className="p-1 px-3.5 bg-stone-50 hover:bg-brand-cyan/10 text-stone-700 hover:text-slate-900 rounded-lg text-[10px] font-mono font-bold transition-all border border-stone-200 cursor-pointer"
                  >
                    DEPLOY SPEC
                  </button>
                </div>

                <p className="text-xs text-stone-550 leading-relaxed font-semibold truncate">
                  {project.desc}
                </p>

                {/* Micro metrics bullet */}
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-mono font-extrabold bg-emerald-500/10 px-2 py-0.5 rounded max-w-fit border border-emerald-500/20">
                  <Zap className="w-3.5 h-3.5 animate-pulse" /> {project.metrics}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
