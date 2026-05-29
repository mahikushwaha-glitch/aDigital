import { useState } from "react";
import { motion } from "motion/react";
import { Check, Flame, HelpCircle, Sparkles } from "lucide-react";

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually");

  const plans = [
    {
      name: "Starter",
      tag: "Perfect for proof-of-concept launches",
      priceMonthly: 3000,
      priceAnnually: 2350,
      popular: false,
      glowColor: "border-white/5",
      badge: "Standard Build",
      features: [
        "Full Custom Figma Design layout (1-5 pages)",
        "Fully Animated React SPA build",
        "Configured contact form capturing leads",
        "Google Core Web Vitals audit (>90 scores)",
        "Mobile-first responsive optimization",
        "14-Day Delivery Speed spec",
      ],
      cta: "Acquire Starter Build",
    },
    {
      name: "Growth",
      tag: "Ideal for growing scale teams",
      priceMonthly: 6000,
      priceAnnually: 4800,
      popular: true,
      glowColor: "border-brand-accent/50 shadow-[0_0_25px_rgba(139,92,246,0.2)]",
      badge: "Most Popular",
      features: [
        "Bespoke High-Fidelity interactive wireframe layout (up to 12 pages)",
        "React SPA compiled with Vite optimizer",
        "Full CMS headless blog system or service integration",
        "Advanced GPU-layer animations for scrolling",
        "Dynamic Client Configurator / custom interactive form",
        "SEO semantic metadata & technical microdata setup",
        "Lifetime support SLA warranty (30 Days)",
      ],
      cta: "Launch Growth Build",
    },
    {
      name: "Premium",
      tag: "Robust systems for enterprise agencies",
      priceMonthly: 12000,
      priceAnnually: 9500,
      popular: false,
      glowColor: "border-white/5",
      badge: "Full Suite Enterprise",
      features: [
        "Unlimited custom layouts, pages, & visual flows",
        "Integrated Headless e-commerce (up to 100 products)",
        "Custom Automated Chatbot & CRM data routers",
        "Stripe payments checkout + subscriptions pipelines",
        "Full analytics scoreboard dashboard panels",
        "A/B testing analytics & deployment staging systems",
        "Priority VIP core SLA support (1 year)",
        "Double-GPU fast loading calibration (<0.5s loading)",
      ],
      cta: "Configure Premium Suite",
    },
  ];

  return (
    <section id="pricing" className="relative py-24 bg-brand-bg select-none">
      {/* Absolute top glowing spot indicator */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Title Block */}
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent block">
            INVESTMENT TIERS
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-950 tracking-tight leading-none">
            Transparent <span className="font-editorial italic font-normal text-slate-800">Pricing</span>.
          </h2>
          <p className="text-sm text-stone-600 font-semibold leading-relaxed">
            No complex hidden margins or unguided hourly bills. We provide hand-crafted, high-performing code configured to scale your conversion returns.
          </p>

          {/* Monthly or Annual Toggles */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-stone-100 border border-stone-200/60 mx-auto">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                billingPeriod === "monthly" ? "bg-white text-slate-950 shadow-sm" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingPeriod("annually")}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all flex items-center gap-1 cursor-pointer ${
                billingPeriod === "annually" ? "bg-brand-accent text-white shadow-sm" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              Annual billing <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full text-white font-mono font-extrabold">SAVE 20%</span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch" id="pricing-matrix-layout">
          {plans.map((plan, idx) => {
            const price = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceAnnually;
            return (
              <motion.div
                layout
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                key={plan.name}
                className={`flex flex-col justify-between p-7 rounded-3xl border text-left relative overflow-hidden transition-all duration-300 ${
                  plan.popular
                    ? "border-brand-accent bg-white shadow-xl shadow-brand-accent/5"
                    : "border-stone-200 bg-white shadow-md hover:shadow-lg"
                }`}
              >
                {/* Popular Gradient Glow Overlay */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-accent/10 blur-[50.0px] pointer-events-none" />
                )}

                <div className="space-y-6">
                  {/* Badge Header Area */}
                  <div className="flex justify-between items-center bg-white z-10">
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-brand-cyan uppercase bg-brand-cyan/15 px-2 py-0.5 rounded-full">
                      {plan.badge}
                    </span>
                    {plan.popular && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 font-mono animate-pulse">
                        <Flame className="w-3.5 h-3.5 fill-current text-amber-550" /> POPULAR BUILD
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-950 block">
                      {plan.name} Plan
                    </h3>
                    <p className="text-xs text-stone-550 leading-relaxed min-h-[30px] font-semibold">
                      {plan.tag}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="flex items-baseline gap-2 pt-2 border-y border-stone-150 py-4">
                    <span className="text-4xl sm:text-5xl font-mono font-extrabold text-slate-950 tracking-tight">
                       ${price.toLocaleString()}
                    </span>
                    <span className="text-xs text-stone-500 font-mono font-bold">
                      / month {billingPeriod === "annually" && "valued annually"}
                    </span>
                  </div>

                  {/* Checklists */}
                  <div className="space-y-3.5">
                    <span className="text-[9px] font-mono tracking-widest text-stone-500 uppercase font-bold">FEATURES INCLUDED</span>
                    <ul className="space-y-3">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-stone-605 font-medium text-left">
                          <span className="p-0.5 rounded-full bg-brand-cyan/10 text-brand-cyan shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-brand-cyan" />
                          </span>
                          <span className="text-stone-700 font-semibold">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA Trigger */}
                <div className="pt-8">
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-4 rounded-xl font-bold font-display uppercase tracking-wider text-xs transition-transform cursor-pointer ${
                      plan.popular
                        ? "bg-gradient-to-r from-brand-accent to-brand-glow text-white shadow-lg hover:scale-[1.01]"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-850 hover:text-slate-900 border border-stone-250 font-bold hover:scale-[1.01]"
                    }`}
                  >
                    {plan.cta}
                  </button>

                  <div className="flex justify-center items-center gap-1.5 mt-4 text-[10px] text-stone-500 font-semibold">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Cancel any time or adjust specifications live</span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Project SLA parameters callout */}
        <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs text-stone-700 font-semibold">
            <Sparkles className="w-4 h-4 text-brand-cyan inline mr-1 animate-spin" style={{ animationDuration: "2s" }} /> Need a custom dedicated workspace build targeting microservice frameworks or regional compliance rules?
          </p>
          <p className="text-[10px] text-stone-500 font-bold">
            We architect tailor-made bespoke solutions for scale requirements. Schedule a call directly with our technical strategists to sketch specific design scopes.
          </p>
        </div>

      </div>
    </section>
  );
}
