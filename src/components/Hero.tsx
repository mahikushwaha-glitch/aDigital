import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, Terminal, Cpu, Zap, Activity, ShieldCheck } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
  onOpenBookingWithService: (serviceName: string) => void;
}

export default function Hero({ onOpenBooking, onOpenBookingWithService }: HeroProps) {
  // Sandbox state
  const [accentColor, setAccentColor] = useState<"sunset" | "cyan" | "emerald">("sunset");
  const [layoutStyle, setLayoutStyle] = useState<"bento" | "grid" | "radial">("bento");
  const [isOptimizeActive, setIsOptimizeActive] = useState(true);

  // Constants
  const colors = {
    sunset: {
      bg: "bg-brand-accent",
      border: "border-brand-accent/50",
      text: "text-brand-accent",
      gradient: "from-brand-accent to-brand-glow",
      glow: "shadow-[0_0_25px_rgba(249,115,22,0.55)]",
    },
    cyan: {
      bg: "bg-brand-cyan",
      border: "border-brand-cyan/50",
      text: "text-brand-cyan",
      gradient: "from-brand-cyan to-blue-500",
      glow: "shadow-[0_0_25px_rgba(0,244,255,0.55)]",
    },
    emerald: {
      bg: "bg-emerald-500",
      border: "border-emerald-500/50",
      text: "text-emerald-450",
      gradient: "from-emerald-400 to-teal-400",
      glow: "shadow-[0_0_25px_rgba(16,185,129,0.55)]",
    },
  };

  // Generate stable particle coordinates to avoid hydration mismatches
  const backgroundParticles = useMemo(() => {
    return [
      { id: 1, size: 2, top: "15%", left: "10%", duration: 15, delay: 0 },
      { id: 2, size: 3, top: "25%", left: "80%", duration: 18, delay: 1 },
      { id: 3, size: 2, top: "70%", left: "15%", duration: 12, delay: 3 },
      { id: 4, size: 4, top: "85%", left: "75%", duration: 22, delay: 2 },
      { id: 5, size: 2, top: "50%", left: "90%", duration: 16, delay: 4 },
      { id: 6, size: 3, top: "40%", left: "5%", duration: 20, delay: 5 },
      { id: 7, size: 2, top: "60%", left: "60%", duration: 14, delay: 1 },
      { id: 8, size: 4, top: "10%", left: "45%", duration: 25, delay: 2 },
      { id: 9, size: 2, top: "80%", left: "40%", duration: 17, delay: 0 },
      { id: 10, size: 3, top: "30%", left: "30%", duration: 19, delay: 3 },
    ];
  }, []);

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-brand-bg select-none">
      
      {/* 1. MOVING ELEMENT: Floating Vector Particle Field Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 opacity-60">
        {backgroundParticles.map((pt) => (
          <motion.div
            key={pt.id}
            className="absolute rounded-full bg-brand-cyan/20 blur-[0.5px]"
            style={{
              width: pt.size,
              height: pt.size,
              top: pt.top,
              left: pt.left,
            }}
            animate={{
              y: [0, -32, 32, 0],
              x: [0, 20, -20, 0],
              opacity: [0.2, 0.7, 0.4, 0.2],
              scale: [1, 1.4, 0.8, 1],
            }}
            transition={{
              duration: pt.duration,
              repeat: Infinity,
              delay: pt.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* 2. MOVING ELEMENT: Giant Ambient Floating Glass Orbs */}
        <motion.div
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -60, 60, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/10 w-[240px] h-[240px] rounded-full filter blur-[100px] bg-brand-accent/5 pointer-events-none"
        />

        <motion.div
          animate={{
            x: [0, -50, 50, 0],
            y: [0, 70, -70, 0],
            rotate: [180, -180],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/10 w-[300px] h-[300px] rounded-full filter blur-[120px] bg-brand-cyan/5 pointer-events-none"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        
        {/* Left Hand Column: Micro-capsules, immersive headline, metric gauges & custom floating pill-tags */}
        <div className="lg:col-span-7 space-y-7 text-left relative">
          
          {/* 3. MOVING ELEMENT: Floating Tech Pill Tag (Hover to freeze / nudge) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: [10, -8, 10],
            }}
            className="absolute -top-10 right-10 hidden sm:flex items-center gap-1.5 px-3 py-1 bg-white text-[10px] font-mono border border-stone-200 rounded-full text-slate-800 shadow-sm select-none cursor-grab active:cursor-grabbing"
            drag
            dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
            whileHover={{ scale: 1.05 }}
            transition={{
              opacity: { duration: 0.6 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
            <span className="font-semibold text-stone-600">Dynamic UI Component: Drag Me</span>
          </motion.div>

          {/* Premium Glass Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-stone-200/80 bg-white/70 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-80 animate-duration-1000"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-600 font-bold">
              Elite Digital Design Studio • Premium Performance
            </span>
          </motion.div>

          {/* High-Concept Title */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-display font-light text-slate-900 tracking-tight leading-[1.06]"
            >
              Websites Built to{" "}
              <span className="font-editorial italic font-normal text-brand-accent block sm:inline">
                Grow Your Business
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed"
            >
              High-performing digital experiences engineered for <span className="font-semibold text-slate-950">conversions</span>, <span className="font-semibold text-slate-950">scalability</span>, and <span className="font-editorial italic font-medium text-brand-cyan">long-term growth</span>. Ditching heavy templates for custom-compiled React.
            </motion.p>
          </div>

          {/* Brand Performance Checksheet Dashboard with mount animations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-3 gap-4 py-2 text-slate-700 max-w-lg"
          >
            {[
              { label: "Core Web Vitals", val: "99/100", col: "text-brand-cyan" },
              { label: "Average Growth", val: "3.4x", col: "text-brand-accent" },
              { label: "Load Speed", val: "Under 1s", col: "text-brand-glow" },
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className="p-3.5 rounded-xl border border-stone-200 bg-white hover:border-brand-accent/25 hover:shadow-md transition-all group text-left"
              >
                <p className="text-[9px] text-stone-500 uppercase tracking-wider font-extrabold group-hover:text-stone-700 transition-colors">{stat.label}</p>
                <p className={`text-lg font-mono font-bold mt-1 leading-tight select-none ${stat.col}`}>{stat.val}</p>
              </div>
            ))}
          </motion.div>

          {/* Interactive CTA Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2.5"
          >
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-accent to-brand-glow text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-500/10 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              Start Your Project <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#work"
              className="px-8 py-4 rounded-xl border border-stone-200 bg-white hover:border-stone-400 text-stone-850 font-bold text-sm text-center shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 group"
            >
              View Our Work
            </a>
          </motion.div>
        </div>

        {/* Right Hand Column: Heavy Interactive "GPU-Compiled Workbench Panel" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative w-full flex flex-col justify-center"
        >
          {/* Main Sandbox Card Frame */}
          <div className="relative w-full rounded-2xl border border-stone-200/80 bg-white overflow-hidden shadow-xl p-5 space-y-4">
            
            {/* Custom Terminal Header Row */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-stone-100 text-[9px] font-mono text-slate-500">
                  <Terminal className="w-2.5 h-2.5 text-stone-500" />
                  <span>render-sandbox.tsx</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-brand-cyan font-bold bg-brand-cyan/5 px-2 py-0.5 rounded-full border border-brand-cyan/20">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" /> COMPILER LIVE
              </div>
            </div>

            {/* Custom Interactive Live Canvas with Moving Laser Bar */}
            <div className="relative h-[220px] rounded-xl bg-stone-50 border border-stone-200 p-4 overflow-hidden flex flex-col justify-between">
              
              {/* 4. MOVING ELEMENT: Vertical Scanning Laser sweep */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
                <motion.div
                  className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent shadow-[0_0_8px_rgba(13,148,136,0.3)] z-20"
                  animate={{
                    top: ["-5%", "105%", "-5%"],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ position: "absolute" }}
                />
              </div>

              {/* Radial glow background aligned with state palette */}
              <div className={`absolute top-0 right-0 w-[150px] h-[150px] rounded-full blur-[80px] opacity-[0.08] pointer-events-none transition-all ${
                colors[accentColor].bg
              }`} />

              {/* Top Row: Mini Mock Navbar */}
              <div className="z-10 w-full flex justify-between items-center pb-2 border-b border-stone-100">
                <div className="flex items-center gap-1.5">
                  <div className={`w-3.5 h-3.5 rounded-md bg-gradient-to-tr ${colors[accentColor].gradient}`} />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-700 font-bold">MISSION LAB</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-3.5 h-1.5 rounded bg-stone-200" />
                  <span className="w-7 h-1.5 rounded bg-brand-cyan/20 border border-brand-cyan/35" />
                </div>
              </div>

              {/* Middle Row: Content previews matching layout styles */}
              <div className="z-10 flex-1 flex flex-col justify-center py-2 h-full">
                <AnimatePresence mode="wait">
                  {layoutStyle === "bento" && (
                    <motion.div 
                      key="bento"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-12 gap-2 h-full text-left"
                    >
                      <div className="col-span-8 p-2 rounded-lg bg-white border border-stone-200/80 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className={`h-2.5 w-1/2 rounded bg-gradient-to-r ${colors[accentColor].gradient}`} />
                          <div className="h-1.5 w-4/5 rounded bg-stone-100" />
                        </div>
                        <div className="h-5 w-10 rounded bg-brand-cyan/10 border border-brand-cyan/20 self-end" />
                      </div>
                      <div className="col-span-4 grid grid-rows-2 gap-2">
                        <div className="rounded-lg bg-white border border-stone-200/80 flex items-center justify-center">
                          <Activity className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
                        </div>
                        <div className="rounded-lg bg-white border border-stone-200/80 flex items-center justify-center">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-cyan" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {layoutStyle === "grid" && (
                    <motion.div 
                      key="grid"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-3 gap-2 h-full py-1 text-left"
                    >
                      {[1, 2, 3].map((cardId) => (
                        <div key={cardId} className="p-2 rounded-lg bg-white border border-stone-200/80 flex flex-col justify-between hover:border-brand-accent/20 transition-colors">
                          <div className={`h-2 w-2/3 rounded bg-gradient-to-r ${colors[accentColor].gradient}`} />
                          <div className="h-4 w-4 rounded-full bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-[8px] font-bold text-slate-800 self-end">
                            {cardId}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {layoutStyle === "radial" && (
                    <motion.div 
                      key="radial"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-center justify-center h-full relative"
                    >
                      {/* Interactive Pulsing Orbital Rings */}
                      <div className="absolute w-20 h-20 rounded-full border border-brand-cyan/10 animate-ping" style={{ animationDuration: "2s" }} />
                      <div className="absolute w-28 h-28 rounded-full border border-brand-accent/5 animate-pulse" style={{ animationDuration: "3s" }} />
                      <div className="relative p-3 rounded-xl bg-white border border-stone-200 text-center max-w-[140px] z-10 shadow-sm">
                        <p className="text-[9px] text-stone-500 uppercase tracking-widest font-mono">Live Scores</p>
                        <p className={`text-base font-bold font-mono text-transparent bg-clip-text bg-gradient-to-tr ${colors[accentColor].gradient}`}>
                          99.98%
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Lower Row: Speed benchmarks */}
              <div className="z-10 flex items-center justify-between pt-2 border-t border-stone-150">
                <div className="flex items-center gap-1 text-[9px] text-stone-500 font-mono">
                  <Cpu className="w-3 h-3 text-brand-cyan" />
                  <span>Interactive FPS: <strong className="text-slate-800 font-bold">{isOptimizeActive ? "144.0" : "30.0"} fps</strong></span>
                </div>
                <div className="flex items-center gap-1 text-[9px] text-stone-500 font-mono">
                  <Zap className="w-3 h-3 text-brand-accent" />
                  <span>Response Delay: <strong className={isOptimizeActive ? "text-emerald-600 font-bold" : "text-brand-accent"}>{isOptimizeActive ? "0.08ms" : "4.50ms"}</strong></span>
                </div>
              </div>

            </div>

            {/* Sandbox Controls Form */}
            <div className="space-y-4">
              
              {/* Style Selector 1: Sunset Color Palettes */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500 font-semibold text-left block">Interactive Demo Theme</span>
                  <span className={`text-[9px] font-mono rounded bg-stone-100 border border-stone-150 px-2 py-0.5 text-slate-700 capitalize font-bold`}>
                    {accentColor} Node
                  </span>
                </div>
                <div className="flex gap-2">
                  {(["sunset", "cyan", "emerald"] as const).map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setAccentColor(color)}
                      className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold capitalize transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        accentColor === color
                          ? "bg-slate-50 border-stone-300 text-slate-800 shadow-sm"
                          : "bg-transparent border-stone-200 text-stone-450 hover:bg-stone-50/50"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${colors[color].bg} ${colors[color].glow}`} />
                      {color === "sunset" ? "Purple" : color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selector 2: Layout styles */}
              <div className="space-y-1.5">
                <span className="text-xs text-stone-500 font-semibold block text-left">Compiled Layout standard</span>
                <div className="grid grid-cols-3 gap-2">
                  {(["bento", "grid", "radial"] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setLayoutStyle(style)}
                      className={`py-1.5 px-3 rounded-lg border text-xs text-center capitalize transition-all font-bold cursor-pointer ${
                        layoutStyle === style
                          ? "bg-brand-accent/5 border-brand-accent text-brand-accent"
                          : "bg-transparent border-stone-200 text-stone-450 hover:bg-stone-50/50"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Optimizer Switcher */}
              <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 rounded-xl text-left">
                <div>
                  <p className="text-xs font-bold text-slate-850">Optimize Canvas Rendering</p>
                  <p className="text-[10px] text-stone-550 font-normal">Layer allocation via GPU acceleration</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOptimizeActive(!isOptimizeActive)}
                  className={`relative w-12 h-6 rounded-full p-0.5 transition-colors duration-300 flex items-center cursor-pointer ${
                    isOptimizeActive ? "bg-brand-accent" : "bg-stone-300"
                  }`}
                  aria-label="Toggle render optimize"
                >
                  <motion.div
                    layout
                    className="w-5 h-5 bg-white rounded-full border border-stone-200 shadow"
                    animate={{ x: isOptimizeActive ? 24 : 0 }}
                  />
                </button>
              </div>

              {/* Compilation results and Call to Action */}
              <div className="pt-2 flex items-center justify-between text-left">
                <div>
                  <p className="text-[9px] text-stone-500 uppercase tracking-widest font-bold">Standard Grade Rating</p>
                  <p className="text-base font-display font-bold text-slate-900 leading-tight">
                    {isOptimizeActive ? "99/100 Grade A+" : "35/100 Grade F"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBookingWithService(accentColor === "cyan" ? "SEO & Digital Marketing" : "Website Design")}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                  id="hero-compile-code-pills"
                >
                  Apply Config <Sparkles className="w-3 h-3 text-yellow-350 animate-pulse" />
                </button>
              </div>

            </div>

          </div>

          {/* Foreground conversion floating indicators */}
          {/* 5. MOVING ITEM: Drifting Conversion Oval 1 */}
          <motion.div 
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-6 -left-6 z-20 hidden sm:flex items-center gap-2.5 p-3 rounded-xl border border-stone-200/80 shadow-lg bg-white/95 backdrop-blur-md max-w-[180px] pointer-events-none hover:scale-105 transition-all"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-brand-cyan/10 text-brand-cyan">
              <span className="w-2 h-2 rounded bg-brand-cyan animate-pulse" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-stone-500 font-bold">Total Projects</p>
              <p className="text-xs font-bold text-slate-800 font-mono leading-tight">150+ Built</p>
            </div>
          </motion.div>

          {/* 6. MOVING ITEM: Drifting Conversion Oval 2 */}
          <motion.div 
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -bottom-6 -right-6 z-20 hidden sm:flex items-center gap-2.5 p-3.5 rounded-xl border border-stone-200/80 shadow-lg bg-white/95 backdrop-blur-md max-w-[190px] pointer-events-none hover:scale-105 transition-all"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-brand-accent/10 text-brand-accent font-mono text-xs font-bold">
              ✓
            </div>
            <div className="text-left">
              <p className="text-[10px] text-stone-500 font-bold">Load Speed Ratio</p>
              <p className="text-xs font-bold text-slate-800 font-mono leading-tight">Under 0.8s Vitals</p>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
