import { useState } from "react";
import { motion } from "motion/react";
import { Zap, Smartphone, Search, Target, Code, Sparkles, Smile, ShieldAlert } from "lucide-react";

export default function WhyUs() {
  const [testState, setTestState] = useState<"idle" | "running" | "done">("idle");
  const [speedTemplate, setSpeedTemplate] = useState(0);
  const [speedMission, setSpeedMission] = useState(0);

  const runBenchmark = () => {
    if (testState === "running") return;
    setTestState("running");
    setSpeedTemplate(0);
    setSpeedMission(0);

    // Speed indicator animations
    let countTemp = 0;
    let countMission = 0;

    // aDigital loads incredibly fast
    const intervalMission = setInterval(() => {
      countMission += 3;
      if (countMission >= 99) {
        countMission = 99;
        setSpeedMission(99);
        clearInterval(intervalMission);
      } else {
        setSpeedMission(countMission);
      }
    }, 20);

    // Standard Templates load slowly
    const intervalTemplate = setInterval(() => {
      countTemp += 1;
      if (countTemp >= 34) {
        countTemp = 34;
        setSpeedTemplate(34);
        clearInterval(intervalTemplate);
        setTestState("done");
      } else {
        setSpeedTemplate(countTemp);
      }
    }, 45);
  };

  const highHighlights = [
    {
      icon: Zap,
      title: "Sub-second Site Speeds",
      desc: "Our compiled engines load under 1.0 second, reducing bounce rates and preserving visitor interest.",
      color: "text-brand-cyan",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Precision",
      desc: "Optimal responsive scaling configured carefully across iOS, Android, and ultra-wide desktops.",
      color: "text-brand-glow",
    },
    {
      icon: Search,
      title: "Google SEO Optimized",
      desc: "Formulated meta data schemas, rapid DOM nodes count, and premium core vitals structure.",
      color: "text-emerald-400",
    },
    {
      icon: Target,
      title: "Conversion Priority Layouts",
      desc: "Engineered specifically to map visitor attention straight to high-converting schedule calls.",
      color: "text-pink-400",
    },
    {
      icon: Code,
      title: "Clean Scalable TypeScript",
      desc: "No bulky, heavy page builders. Hand-tuned semantic code with secure custom modular structures.",
      color: "text-yellow-400",
    },
    {
      icon: Sparkles,
      title: "High-Fidelity Animations",
      desc: "GPU accelerated scrolling frames calibrated for 120Hz displays with flawless lag mitigation.",
      color: "text-indigo-400",
    },
  ];

  return (
    <section id="why-us" className="relative py-24 bg-white text-slate-900 select-none border-y border-slate-100 overflow-hidden">
      {/* Decorative elegant light glow particles */}
      <div className="absolute top-0 left-1/3 w-[300px] h-[300px] rounded-full bg-brand-cyan/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-14 w-[350px] h-[350px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16 relative z-10 font-sans">
        
        {/* Header Block split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="space-y-4 text-left">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent">
              BENCHMARK PERFORMANCE
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-950 tracking-tight leading-none">
              Why We Are <span className="font-editorial italic font-normal text-slate-805">Different</span>.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              We replace heavy drag-and-drop engines with fine compiled React code, delivering blazing fast core vitals, organic SEO retention, and massive conversion uplifts.
            </p>
          </div>

          {/* Quick Metrics display grids */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "150+", label: "Projects Completed" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "3.4x", label: "Average Growth Rate" },
              { value: "Under 0.8s", label: "Average Load Speed" },
            ].map((stat, idx) => (
              <div key={idx} className="p-4 rounded-xl text-center bg-stone-50 border border-stone-200 hover:bg-stone-100/50 hover:border-stone-300 transition-all">
                <p className="text-2xl font-mono font-bold text-slate-950 tracking-tight leading-none">{stat.value}</p>
                <p className="text-[10px] text-stone-550 font-mono mt-1 font-bold uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Comparison Panel (The Speed Test Engine Simulator) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Left Column comparison highlights */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highHighlights.map((high, index) => {
              const HighIcon = high.icon;
              return (
                <div key={index} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 text-left space-y-3 hover:bg-stone-100/40 hover:border-brand-accent/25 hover:shadow-lg transition-all">
                  <div className={`p-2.5 rounded-lg bg-stone-100 max-w-fit ${high.color}`}>
                    <HighIcon className="w-5 h-5 animate-pulse" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{high.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-semibold min-h-[44px]">
                    {high.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column Interactive Speedometer Simulator */}
          <div className="lg:col-span-5 rounded-2xl border border-stone-800 p-6 flex flex-col justify-between text-left space-y-6 relative overflow-hidden bg-stone-900 text-white shadow-xl shadow-stone-950/30">
            <div className="space-y-1">
              <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                <Zap className="text-yellow-400 w-5 h-5 animate-pulse" /> Interactive Speed Simulator
              </h3>
              <p className="text-xs text-stone-400/90 font-medium">Run a simulated core vitals speed test to compare engines</p>
            </div>

            {/* Simulated Live comparison Bars */}
            <div className="space-y-6">
              
              {/* Box A: Legacy Builders */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-slate-400 uppercase flex items-center gap-1.5 font-bold">
                    <ShieldAlert className="w-4 h-4 text-red-400" /> Standard Template (WordPress/Webflow)
                  </span>
                  <span className={`font-mono font-bold ${speedTemplate > 30 ? "text-red-400" : "text-slate-400"}`}>
                    {speedTemplate}% F
                  </span>
                </div>
                <div className="h-3 rounded-full bg-stone-950 overflow-hidden border border-white/5 relative">
                  <motion.div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${speedTemplate}%` }}
                    transition={{ ease: "easeOut" }}
                  />
                </div>
                <p className="text-[10px] text-stone-400 font-mono">Loads bulky assets, heavy scripts, resulting in 4.2s delay</p>
              </div>

              {/* Box B: aDigital Core */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-brand-cyan uppercase flex items-center gap-1.5 font-bold">
                    <Zap className="w-4 h-4 text-yellow-400 animate-pulse" /> aDigital React Engine
                  </span>
                  <span className={`font-mono font-bold ${speedMission > 90 ? "text-emerald-400" : "text-slate-400"}`}>
                    {speedMission}% A+
                  </span>
                </div>
                <div className="h-3 rounded-full bg-stone-950 overflow-hidden border border-brand-cyan/20 relative">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand-cyan via-brand-glow to-brand-accent rounded-full"
                    style={{ width: `${speedMission}%` }}
                    transition={{ ease: "easeOut" }}
                  />
                </div>
                <p className="text-[10px] text-brand-cyan font-mono font-bold">GPU layer compile, optimal DOM trees, rendering in under 0.8s</p>
              </div>

            </div>

            {/* Test Trigger Button */}
            <div className="space-y-4">
              <button
                type="button"
                onClick={runBenchmark}
                disabled={testState === "running"}
                className={`w-full py-4 rounded-xl font-bold font-display uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  testState === "running"
                    ? "bg-stone-850 text-stone-500 border border-stone-800 pointer-events-none"
                    : "bg-white text-stone-950 hover:bg-stone-100 shadow-md hover:scale-[1.01]"
                }`}
                id="benchmark-simulator-btn"
              >
                {testState === "running" ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-stone-600 border-t-white animate-spin" />
                    Testing Core Vitals...
                  </>
                ) : testState === "done" ? (
                  "Test Ran successfully! (Run again)"
                ) : (
                  "Run Core Speed Test"
                )}
              </button>

              <div className="flex justify-between items-center text-[10px] text-stone-500 font-mono">
                <span className="flex items-center gap-1">
                  <Smile className="w-3.5 h-3.5 text-brand-cyan" /> REAL-TIME COMPILED
                </span>
                <span>Optimized using Vite bundler</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
