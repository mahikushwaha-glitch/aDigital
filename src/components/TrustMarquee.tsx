import { Star, Award, TrendingUp, Users } from "lucide-react";

export default function TrustMarquee() {
  const brands = [
    { name: "AetherSaaS", logo: "Æ" },
    { name: "CypherAI", logo: "Ͼ" },
    { name: "ZenithCorp", logo: "Ƶ" },
    { name: "VertexLab", logo: "🜎" },
    { name: "NovaWeb3", logo: "₪" },
    { name: "Optima", logo: "ꙮ" },
    { name: "ApexFlow", logo: "▲" },
    { name: "EchosDigital", logo: "ℰ" },
  ];

  return (
    <section className="relative py-12 border-y border-stone-200/80 bg-white/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
        
        {/* Intro sentence with rating summary details */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-sm font-bold tracking-wide text-stone-800">
              Trusted by startups, digital agencies, and global growing brands
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Across enterprise e-commerce, automated SaaS solutions, and interactive venture portfolios.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6">
            {/* Rating badge */}
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current text-yellow-500" />
                ))}
              </div>
              <p className="text-xs font-bold text-stone-800">
                5.0 Rating <span className="text-stone-500 font-normal">on Clutch & Forbes</span>
              </p>
            </div>

            {/* Quick trust metric badges */}
            <div className="h-5 w-[1px] bg-stone-200 hidden sm:block" />

            <div className="flex items-center gap-1.5 text-xs text-stone-700 font-bold">
              <Award className="w-4 h-4 text-brand-cyan" />
              <span>Awwwards Merit Nominee</span>
            </div>
          </div>
        </div>

        {/* Endless logo marquee wrapper */}
        <div className="relative w-full overflow-hidden py-3 bg-stone-50 border-y border-stone-200/60 select-none">
          {/* Subtle horizontal gradient masking edges */}
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-hover" id="trust-brand-marquee-track">
            {/* Row 1: Left to right scroll */}
            <div className="animate-marquee whitespace-nowrap flex gap-12 text-stone-600 items-center">
              {/* Render twice for continuous loop */}
              {[...brands, ...brands, ...brands].map((brand, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 px-4 py-2 hover:text-slate-900 transition-colors duration-300 cursor-pointer"
                >
                  <span className="text-lg font-bold font-mono text-brand-accent bg-white rounded-md border border-stone-200 w-8 h-8 flex items-center justify-center shadow-sm">
                    {brand.logo}
                  </span>
                  <span className="text-xs font-display font-medium tracking-widest uppercase">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Small aggregated quick achievements row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
          {[
            { icon: <TrendingUp className="w-4 h-4 text-brand-cyan" />, value: "3x", label: "Client ROI Speed" },
            { icon: <Users className="w-4 h-4 text-brand-glow" />, value: "100%", label: "Design Ownership" },
            { icon: <Star className="w-4 h-4 text-pink-500" />, value: "98%", label: "Satisfaction Rate" },
            { icon: <Award className="w-4 h-4 text-yellow-500" />, value: "100%", label: "Clean Code Guarantee" },
          ].map((stat, id) => (
            <div key={id} className="flex items-center gap-2.5 p-2 px-3 border border-stone-200/80 rounded-xl bg-white shadow-sm">
              <div className="p-1 rounded bg-stone-100">
                {stat.icon}
              </div>
              <div className="text-left">
                <p className="text-xs font-mono font-extrabold text-stone-850 mb-0.5">{stat.value}</p>
                <p className="text-[10px] text-stone-500 font-medium leading-none">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
