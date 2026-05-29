import { useState } from "react";
import { motion } from "motion/react";
import { Paintbrush, Code, Layers, Search, Cpu, ShoppingBag, Sparkles, RefreshCw, CheckCircle, ArrowRight } from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | "design" | "dev" | "growth">("all");

  const services = [
    {
      id: "website-design",
      title: "Website Design",
      category: "design",
      description: "Bespoke, high-end interfaces styled for prestige brands. Zero templates, purely custom creative craft.",
      features: ["Figma Prototype Ownership", "High-Fidelity Wireframes", "Adaptive Responsive Layouts"],
      icon: Paintbrush,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "web-development",
      title: "Web Development",
      category: "dev",
      description: "Lightning-fast engines compiled using modern React. Supercharged scrolling, optimal fluid frame rates.",
      features: ["React + Vite Compilation", "Clean CSS Framework architecture", "Optimized Google Lighthouse Performance"],
      icon: Code,
      color: "from-blue-500 to-brand-cyan",
    },
    {
      id: "landing-pages",
      title: "Landing Pages",
      category: "design",
      description: "Laser-focused narrative structures and conversion steps designed to capture dynamic interest fast.",
      features: ["Optimized Copy Structure", "Interactive lead forms", "Dynamic device A/B testing support"],
      icon: Layers,
      color: "from-pink-500 to-rose-400",
    },
    {
      id: "seo-optimization",
      title: "SEO Optimization",
      category: "growth",
      description: "Technical search-engine schema mapping, semantic text structure, and high core vitals scores.",
      features: ["Strategic Keyword Mapping", "Semantic HTML structure", "Metadata schema integration"],
      icon: Search,
      color: "from-amber-400 to-orange-500",
    },
    {
      id: "ai-automation",
      title: "AI Automation",
      category: "dev",
      description: "Empower your workflow with custom AI integrations, intelligent chatbots, and API automated synchronization.",
      features: ["Gemini API integration", "Autonomous task flows", "Custom client CRM routers"],
      icon: Cpu,
      color: "from-cyan-400 to-violet-500",
    },
    {
      id: "ecommerce-development",
      title: "E-commerce Development",
      category: "dev",
      description: "Secure digital marketplaces built for ultra-fast transactions, integrated checkouts, and high cart speeds.",
      features: ["Stripe secure payments", "Dynamic product queries", "Cart-speed caching layers"],
      icon: ShoppingBag,
      color: "from-emerald-400 to-teal-500",
    },
    {
      id: "branding",
      title: "Branding",
      category: "design",
      description: "Iconic logo architecture, precise color pairing guidelines, and typography kits that stick.",
      features: ["Interactive Brand Guidelines", "Custom Logo geometry", "Social media typography assets"],
      icon: Sparkles,
      color: "from-yellow-400 to-amber-500",
    },
    {
      id: "website-redesign",
      title: "Website Redesign",
      category: "growth",
      description: "Transform your outdated legacy platform into a high-converting, modern glassmorphic application.",
      features: ["Legacy database migrations", "Responsive speed adjustments", "Refined navigation layouts"],
      icon: RefreshCw,
      color: "from-red-500 to-pink-500",
    },
  ];

  const filteredServices = services.filter((s) => {
    if (activeCategory === "all") return true;
    return s.category === activeCategory;
  });

  return (
    <section id="services" className="relative py-24 bg-brand-bg select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Title Block with Left-aligned structure */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-xl text-left">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-brand-accent">
              OUR CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-900 tracking-tight leading-none">
              Services We <span className="font-editorial italic font-normal text-slate-800">Specialize</span>.
            </h2>
            <p className="text-sm text-stone-600 font-medium leading-relaxed">
              We design and construct conversion machines. Each website is engineered ground-up for speed, responsiveness, and polished interactive animations.
            </p>
          </div>

          <div className="flex flex-wrap md:justify-end gap-1.5 p-1 rounded-xl bg-stone-100 border border-stone-200/60 overflow-x-auto">
            {[
              { id: "all", label: "All Capabilities" },
              { id: "design", label: "Creative Design" },
              { id: "dev", label: "Engineering" },
              { id: "growth", label: "Marketing Scale" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? "bg-brand-accent text-white shadow-md"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="services-grid-list">
          {filteredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                key={service.id}
                className="group relative rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between hover:border-brand-accent/20 hover:shadow-xl transition-all hover:translate-y-[-4px] overflow-hidden"
              >
                {/* Active hover glowing overlay sphere style */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-tr ${service.color} opacity-0 group-hover:opacity-5 blur-[50px] transition-opacity duration-500`} />

                <div className="space-y-4">
                  {/* Glowing Animated Icon */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr ${service.color} p-[1px] shadow-sm`}>
                    <div className="w-full h-full rounded-[11px] bg-white flex items-center justify-center">
                      <Icon className="w-5 h-5 text-slate-800 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <h3 className="text-lg font-display font-bold text-slate-900 group-hover:text-brand-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-stone-500 leading-relaxed font-medium min-h-[50px]">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullet Spec Highlights */}
                  <ul className="space-y-2 pt-2 border-t border-stone-150">
                    {service.features.map((feature, fId) => (
                      <li key={fId} className="flex items-start gap-1.5 text-[10px] text-stone-600 font-semibold text-left">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-4">
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="w-full py-2 px-3 border border-stone-200 rounded-xl hover:border-stone-400 hover:bg-stone-50 text-[11px] font-bold text-stone-700 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    Select Capability <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Consultation Call-Out Card */}
        <div className="p-8 rounded-2xl border border-stone-205 bg-gradient-to-tr from-stone-50 to-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl text-left">
          <div className="absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full bg-brand-cyan/10 blur-[60.0px]" />
          <div className="space-y-2 text-left z-10 max-w-xl">
            <h4 className="text-xl font-display font-bold text-slate-900">
              Not sure which capabilities suit your target growth goal?
            </h4>
            <p className="text-xs text-stone-600 font-medium leading-relaxed">
              Schedule an active whiteboard consultation call. We&apos;ll sit down and live-prototype the exact tech stack layout, API integrations, and conversion flow for your requirements.
            </p>
          </div>
          <button
            onClick={() => onSelectService("Custom Enterprise Solution")}
            className="px-6 py-3 bg-slate-900 text-white font-bold hover:bg-slate-800 text-xs tracking-wider rounded-xl shadow-md transition-all z-10 uppercase hover:scale-[1.02] cursor-pointer shrink-0"
          >
            Configure Custom Specs
          </button>
        </div>

      </div>
    </section>
  );
}
