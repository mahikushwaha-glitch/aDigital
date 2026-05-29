import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, BookOpen, Clock, Calendar, Search, Sparkles } from "lucide-react";

interface Article {
  id: number;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  clicks: number;
  gradient: string;
}

export default function Insights() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Website Strategy", "SEO", "Web Animations", "UX Design", "Performance Optimization"];

  const articles: Article[] = [
    {
      id: 1,
      title: "Why Heavy Templates Kill SaaS Conversions and What to Do About It",
      category: "Website Strategy",
      readTime: "5 min read",
      date: "May 28, 2026",
      summary: "Explore why native custom-built React environments outperform template systems by up to 340% in visitor engagement and standard enterprise-level speed metrics.",
      clicks: 1420,
      gradient: "from-brand-accent via-indigo-900 to-[#1e1b4b]",
    },
    {
      id: 2,
      title: "Mastering Core Web Vitals: Going Beyond Standard Google Search Criteria",
      category: "Performance Optimization",
      readTime: "8 min read",
      date: "May 24, 2026",
      summary: "An in-depth blueprint for auditing cumulative layout shifts and largest contentful paint coordinates down to under 0.8 seconds without sacrificing visual richness.",
      clicks: 980,
      gradient: "from-brand-cyan via-slate-900 to-[#0c4a6e]",
    },
    {
      id: 3,
      title: "The Psychology of Web GPU Micro-interactions and Motion Choreography",
      category: "Web Animations",
      readTime: "6 min read",
      date: "May 19, 2026",
      summary: "Choreographing reactive user experiences that feel physics-accurate. How deliberate micro-gestures increase perceived response speeds and brand prestige.",
      clicks: 2150,
      gradient: "from-[#ec4899] via-pink-950 to-[#50072b]",
    },
    {
      id: 4,
      title: "Modern SEO Architectures: Edge-Rendering vs CSR in Modern Frameworks",
      category: "SEO",
      readTime: "7 min read",
      date: "May 12, 2026",
      summary: "Unlocking seamless crawler visibility while retaining React's fluid interactions. Strategies for subpixel DOM compilation that rank #1.",
      clicks: 1100,
      gradient: "from-teal-500 via-emerald-950 to-[#064e3b]",
    },
    {
      id: 5,
      title: "Designing Frictionless Multi-Variant Conversion Funnels for SaaS Platforms",
      category: "UX Design",
      readTime: "9 min read",
      date: "May 08, 2026",
      summary: "How bento layouts, step processors, and user-adaptive forms lower drop-off frequencies and drive customer onboarding down to zero-friction configurations.",
      clicks: 1670,
      gradient: "from-amber-600 via-orange-950 to-[#7c2d12]",
    },
    {
      id: 6,
      title: "How We Optimized an Enterprise SaaS Platform Load Speed by 400%",
      category: "Performance Optimization",
      readTime: "5 min read",
      date: "Apr 29, 2026",
      summary: "A technical retrospective on stripping legacy bundles, lazy-loading heavy canvas modules, and implementing smart edge caching rules under 1-second thresholds.",
      clicks: 1390,
      gradient: "from-brand-accent via-slate-900 to-brand-cyan",
    }
  ];

  const filteredArticles = selectedCategory === "All"
    ? articles
    : articles.filter(art => art.category === selectedCategory);

  return (
    <section id="insights" className="relative py-28 bg-brand-bg select-none border-t border-white/[0.03]">
      {/* Dynamic background lights that shift as user hovers */}
      <div className="absolute top-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-accent/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Heading with subtle accent */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/15">
            <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-brand-accent font-bold">
              Engineering Knowledge & Perspectives
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-light text-slate-950 tracking-tight">
            Latest Agency <span className="font-editorial italic font-normal text-slate-800">Insights</span>
          </h2>
          <p className="text-sm sm:text-base text-stone-605 font-semibold max-w-xl mx-auto">
            Deep-dives, blueprints, and analytical breakdowns of web technologies, core conversion frameworks, and premium UX interactions.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-brand-accent text-white border-transparent shadow"
                  : "bg-stone-50 border-stone-200 text-stone-550 hover:text-stone-900 hover:border-stone-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Filtering Frame */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredArticles.map((article) => (
              <motion.article
                layout
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl flex flex-col justify-between border border-stone-200 bg-white overflow-hidden hover:border-brand-accent/40 shadow-sm hover:shadow-xl transition-all p-5"
                id={`insight-card-${article.id}`}
              >
                
                {/* Simulated Animated Thumbnails matching Article Gradient */}
                <div className={`relative h-44 rounded-xl bg-gradient-to-tr ${article.gradient} border border-white/5 overflow-hidden flex items-center justify-center mb-5`}>
                  
                  {/* Backdrop glass decoration */}
                  <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px] group-hover:backdrop-blur-none transition-all duration-500" />
                  
                  {/* Central animated logo or metric */}
                  <div className="relative z-10 flex flex-col items-center space-y-2 p-4 text-center">
                    <BookOpen className="w-8 h-8 text-white/90 group-hover:scale-110 transition-transform duration-500" />
                    <div className="px-2 py-0.5 rounded bg-white/10 border border-white/10 text-[9px] font-mono text-white/85">
                      {article.category}
                    </div>
                  </div>

                  {/* Gradient Light Sweep */}
                  <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out pointer-events-none" />
                </div>

                <div className="flex flex-col flex-1 justify-between">
                  <div className="space-y-3">
                    
                    {/* Date and Reading Time */}
                    <div className="flex items-center gap-4 text-[10px] font-mono text-stone-500 font-bold">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-brand-cyan" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-brand-glow animate-pulse" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-display font-extrabold text-slate-900 group-hover:text-brand-accent transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-600 font-semibold line-clamp-3 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  {/* Footer links */}
                  <div className="pt-6 mt-6 border-t border-stone-150 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-brand-cyan font-extrabold tracking-wider">
                      {(article.clicks + Math.floor(Math.random() * 5)).toLocaleString()} READS
                    </span>
                    <button className="text-xs font-bold text-stone-800 group-hover:text-brand-accent flex items-center gap-1 transition-all cursor-pointer">
                      Read Article <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to action for subscription */}
        <div className="mt-20 p-8 rounded-2xl bg-stone-900 border border-stone-800 text-white text-left max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl shadow-stone-950/25">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-brand-accent/10 blur-[40px] pointer-events-none" />
          <div className="space-y-1 md:max-w-md">
            <h4 className="text-lg font-display font-semibold text-white">Subscribe to Our Tech Journal</h4>
            <p className="text-xs text-stone-300 font-semibold leading-relaxed">Receive verified technical blueprints, animation case-studies, and performance engineering insights directly to your inbox. No spam. Once a fortnight.</p>
          </div>
          <form className="flex w-full md:w-auto items-stretch gap-2 shrink-0">
            <input 
              type="email" 
              placeholder="Enter corporate email" 
              className="px-4 py-2 bg-stone-950 border border-white/10 rounded-lg text-xs font-semibold text-white focus:outline-none focus:border-brand-accent min-w-[180px] flex-1 sm:flex-none placeholder:text-stone-600 transition-colors"
              required 
            />
            <button 
              type="submit" 
              className="px-4 py-2 rounded-lg bg-white hover:bg-stone-100 text-slate-950 text-xs font-mono font-bold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
