import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Send, Github, Twitter, Linkedin, CheckCircle, ShieldCheck } from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  // Contact Form State
  const [formData, setFormData] = useState({ name: "", email: "", msg: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter State
  const [newsEmail, setNewsEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Simulate database insertion or API sync
    setContactSuccess(true);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsEmail || !newsEmail.includes("@")) return;

    // Simulate subscription process
    setNewsletterSuccess(true);
  };

  return (
    <footer id="contact" className="relative mt-20 border-t border-stone-200 bg-stone-50 select-none text-slate-800">
      
      {/* 1. FINAL CTA SECTION (Embedded as a crowning header of the footer) */}
      <div className="relative py-20 px-6 sm:px-8 border-b border-stone-200 overflow-hidden">
        
        {/* Extreme glowing background accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-brand-accent/5 blur-[120.0px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-8 z-10 relative">
          
          {/* Badge indicator */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B5CF6]/10 border border-brand-accent/15">
            <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-accent">GET STARTED TODAY</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-6xl font-display font-light text-slate-950 tracking-tight leading-[1.05]">
              Ready to Build a Website That{" "}
              <span className="font-editorial italic font-normal text-slate-800">
                Actually Converts?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-stone-605 max-w-xl mx-auto font-semibold leading-relaxed">
              Modern design. Fast performance. Real business growth. Tap into a bespoke compiled codebase designed to outperform competitors.
            </p>
          </div>

          {/* Core action drivers */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-bold rounded-xl text-sm shadow transition-all hover:scale-[1.02] flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer"
            >
              Book a Free Strategy Call <ArrowRight className="w-4 h-4 text-brand-cyan" />
            </button>
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-stone-100 text-stone-850 font-bold text-sm rounded-xl border border-stone-250 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Configure Custom Proposal
            </button>
          </div>

        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT CORES: Form + Sitemap + Newsletter */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Brand overview and secure contact form */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2 bg-transparent z-10 relative">
              <span className="text-lg font-display font-bold uppercase tracking-wider text-slate-900">
                a<span className="text-brand-accent">Digital</span>
              </span>
              <span className="text-[10px] bg-stone-200 py-0.5 px-2.5 rounded text-stone-600 font-mono font-bold">2026 STABLE</span>
            </div>
            <p className="text-xs text-stone-550 max-w-sm leading-relaxed font-semibold">
              We design and craft sub-second React platforms optimized to retain visitor attention, scale organic authority, and drive client conversions.
            </p>
          </div>

          {/* Form container code block */}
          <div className="p-6 rounded-2xl border border-stone-200 bg-white relative overflow-hidden max-w-lg shadow-md">
            
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-brand-accent to-brand-glow" />

            {contactSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Inquiry Received!</h4>
                  <p className="text-[11px] text-stone-600 mt-1 font-semibold">
                    Hey <span className="text-brand-accent font-bold">{formData.name}</span>, we&apos;ve logged your objectives! Our lead developers will verify standard parameters and follow up within 4 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4.5 bg-white">
                <h3 className="text-sm font-bold text-slate-900">Direct Project Inquiry</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-slate-900 text-xs focus:outline-none focus:border-brand-accent focus:bg-white placeholder:text-stone-400 transition-colors"
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Target Email"
                    className="w-full p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-slate-900 text-xs focus:outline-none focus:border-brand-accent focus:bg-white placeholder:text-stone-400 transition-colors"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  value={formData.msg}
                  onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                  placeholder="Describe your design and performance target specs..."
                  className="w-full p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-slate-900 text-xs focus:outline-none focus:border-brand-accent focus:bg-white placeholder:text-stone-400 transition-colors resize-none"
                />
                
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[9px] text-stone-500 font-mono uppercase flex items-center gap-1 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" /> Secure SSL transmission
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-brand-accent text-white hover:bg-opacity-95 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                  >
                    Send Specs <Send className="w-3 h-3" />
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>

        {/* Right Columns: Sitemap + Newsletter subscriptions */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
          
          {/* Sitemap navigation lists */}
          <div className="space-y-4.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500">Sitemap</h4>
            <div className="flex flex-col space-y-2">
              {[
                { name: "Services Capabilities", href: "#services" },
                { name: "Case Portfolio", href: "#work" },
                { name: "Deployment Process", href: "#process" },
                { name: "Investment Tiers", href: "#pricing" },
                { name: "Performance Benchmarks", href: "#why-us" },
              ].map((site) => (
                <a
                  key={site.name}
                  href={site.href}
                  className="text-xs text-stone-600 hover:text-slate-950 font-semibold transition-colors"
                >
                  {site.name}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Registry */}
          <div className="space-y-4.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500">Newsletter Specifications</h4>
            <p className="text-[11px] text-stone-550 leading-relaxed font-semibold">
              Subscribe to obtain weekly audits covering SEO strategies, dynamic React speed trends, and conversion layouts.
            </p>

            {newsletterSuccess ? (
              <div className="flex items-center gap-2 p-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-600 font-bold">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Subscription verified successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-1.5" id="footer-newsletter-form">
                <input
                  type="email"
                  required
                  placeholder="partner@domain.com"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="flex-1 p-2.5 rounded-lg bg-white border border-stone-250 text-slate-900 text-xs focus:outline-none focus:border-brand-accent placeholder:text-stone-400 transition-colors shadow-inner"
                />
                <button
                  type="submit"
                  className="px-3 rounded-lg bg-brand-accent hover:bg-opacity-95 text-white flex items-center justify-center cursor-pointer shadow-sm"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            {/* Social channels */}
            <div className="space-y-3 pt-2">
              <span className="text-[9px] font-mono tracking-widest text-stone-500 uppercase block font-bold">SOCIAL DIRECTORIES</span>
              <div className="flex items-center gap-3">
                {[
                  { icon: Github, url: "https://github.com", name: "Github" },
                  { icon: Twitter, url: "https://twitter.com", name: "Twitter" },
                  { icon: Linkedin, url: "https://linkedin.com", name: "LinkedIn" },
                ].map((social, idx) => {
                  const SvgIcon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-white border border-stone-200 text-stone-600 hover:text-slate-950 hover:border-stone-400 transition-all hover:scale-105 shadow-sm"
                      aria-label={`Visit our ${social.name}`}
                    >
                      <SvgIcon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 3. LEGAL COPYRIGHTS BAR */}
      <div className="border-t border-stone-200 py-8 text-center text-stone-500 text-[10px] font-semibold">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} aDigital Works Inc. All specifications and design layouts reserved.</p>
          <div className="flex items-center gap-4 font-mono font-bold text-stone-500">
            <span>TERMS OF DEPLOYMENT</span>
            <span>•</span>
            <span>PRIVACY SLA AGREEMENT</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
