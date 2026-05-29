import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, CheckCircle, ArrowRight, DollarSign, Clock, Sparkles } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedService }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    preselectedService ? [preselectedService] : []
  );
  const [budget, setBudget] = useState<string>("5k-10k");
  const [timeline, setTimeline] = useState<string>("4-6weeks");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    company: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesList = [
    { id: "design", label: "Website Design", basePrice: 2000 },
    { id: "dev", label: "Web Development", basePrice: 3500 },
    { id: "landing", label: "Landing Pages", basePrice: 1500 },
    { id: "seo", label: "SEO Optimization", basePrice: 1000 },
    { id: "ai", label: "AI Automation & Integrations", basePrice: 4000 },
    { id: "ecommerce", label: "E-commerce Development", basePrice: 5000 },
    { id: "branding", label: "Branding & Visual Identity", basePrice: 1800 },
  ];

  const handleServiceToggle = (serviceLabel: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((s) => s !== serviceLabel)
        : [...prev, serviceLabel]
    );
  };

  const getEstimatedPrice = () => {
    let base = 0;
    selectedServices.forEach((s) => {
      const found = servicesList.find((item) => item.label === s);
      if (found) base += found.basePrice;
    });

    // Timeline multipliers
    let multiplier = 1.0;
    if (timeline === "rush") multiplier = 1.35; // Rush deliveryfee
    if (timeline === "flexible") multiplier = 0.9;

    const total = Math.round(base * multiplier);
    return total === 0 ? "Select Services" : `$${total.toLocaleString()}+`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.email) return;

    // Simulate sending data to API
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedServices([]);
    setBudget("5k-10k");
    setTimeline("4-6weeks");
    setCustomerInfo({ name: "", email: "", company: "", notes: "" });
    setIsSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-lg cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl glass-panel text-white z-10 shadow-2xl border border-white/10"
            id="interactive-booking-modal"
          >
            {/* Top border ambient glow indicator */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-accent via-pink-500 to-brand-cyan" />

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand-accent/20 text-brand-glow">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-medium tracking-wide">
                    Configure your digital build
                  </h3>
                  <p className="text-xs text-slate-400">Step {step} of 3 • Custom Proposal Setup</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 px-3 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                aria-label="Close modal"
                id="booking-modal-close-btn"
              >
                <X className="w-5 h-5 inline" />
              </button>
            </div>

            {/* Success State */}
            {isSubmitted ? (
              <div className="p-8 text-center space-y-6">
                <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan relative">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 rounded-full bg-brand-cyan/20 blur-md pointer-events-none"
                  />
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-display font-semibold text-white">
                    Project Configured Successfully!
                  </h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Hey <span className="text-brand-cyan font-semibold">{customerInfo.name}</span>, we&apos;ve reserved your strategist consultation! A customized digital scope blueprint mapping tools for your target estimated budget has been sent to your email.
                  </p>
                </div>

                <div className="glass-panel p-4 rounded-xl text-left bg-white/5 border border-white/10 max-w-md mx-auto space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Configured Scope:</span>
                    <span className="text-slate-200 font-medium">
                      {selectedServices.length > 0 ? selectedServices.slice(0, 2).join(", ") + (selectedServices.length > 2 ? "..." : "") : "Full Stack Suite"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Target Timeline:</span>
                    <span className="text-slate-200 font-medium">
                      {timeline === "rush" ? "Rush Delivery (2 wks)" : timeline === "4-6weeks" ? "Standard (4-6 wks)" : "Flexible"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Estimated Valuation:</span>
                    <span className="text-brand-glow font-bold">{getEstimatedPrice()}</span>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={resetForm}
                    className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
                  >
                    Configure Another Project
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      resetForm();
                    }}
                    className="px-6 py-2.5 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-medium rounded-lg text-sm shadow hover:opacity-90 transition-all hover:scale-[1.02]"
                  >
                    Back to Agency Site
                  </button>
                </div>
              </div>
            ) : (
              /* Content wizard steps */
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* STAGE 1: Services Scope */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-200">
                        Select services required for your build
                      </label>
                      <p className="text-xs text-slate-400">Choose all that apply. Estimates update in real-time below.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[220px] overflow-y-auto pr-2">
                      {servicesList.map((service) => {
                        const isSelected = selectedServices.includes(service.label);
                        return (
                          <button
                            type="button"
                            key={service.id}
                            onClick={() => handleServiceToggle(service.label)}
                            className={`flex items-center justify-between p-3 rounded-xl border text-left text-sm transition-all ${
                              isSelected
                                ? "bg-blend-overlay bg-brand-accent/20 border-brand-glow text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                                : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/10"
                            }`}
                          >
                            <span>{service.label}</span>
                            <span className="text-xs font-mono text-slate-400">
                              e.g. ${service.basePrice.toLocaleString()}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-4 p-4 rounded-xl bg-violet-950/20 border border-brand-accent/20 justify-between items-center">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-brand-cyan" />
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-widest">Real-time Budget Guide</p>
                          <p className="text-base font-semibold text-white">{getEstimatedPrice()}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={selectedServices.length === 0}
                        onClick={() => setStep(2)}
                        className="px-5 py-2.5 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-medium rounded-lg text-xs flex items-center gap-1.5 transition-all hover:translate-x-0.5 disabled:opacity-50 disabled:pointer-events-none"
                      >
                        Proceed to Setup <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STAGE 2: Budget & Speeds */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-slate-200">What is your general investment tier?</label>
                        <div className="grid grid-cols-3 gap-2.5 mt-2">
                          {[
                            { id: "3k-5k", label: "Starter", range: "$3K - $5K" },
                            { id: "5k-10k", label: "Growth scale", range: "$5K - $10K" },
                            { id: "10k-plus", label: "Enterprise/Custom", range: "$10K+" },
                          ].map((b) => (
                            <button
                              type="button"
                              key={b.id}
                              onClick={() => setBudget(b.id)}
                              className={`p-3 rounded-xl border text-center transition-all ${
                                budget === b.id
                                  ? "bg-brand-cyan/15 border-brand-cyan/60 text-white"
                                  : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                              }`}
                            >
                              <p className="text-xs text-slate-400 font-medium">{b.label}</p>
                              <p className="text-sm font-bold font-display mt-1 text-white">{b.range}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-slate-200">Desired Timeline Speed</label>
                        <div className="grid grid-cols-3 gap-2.5 mt-2">
                          {[
                            { id: "flexible", label: "Flexible", desc: "No rush" },
                            { id: "4-6weeks", label: "Standard", desc: "4-6 Weeks" },
                            { id: "rush", label: "Rush Launch", desc: "Under 14 Days" },
                          ].map((t) => (
                            <button
                              type="button"
                              key={t.id}
                              onClick={() => setTimeline(t.id)}
                              className={`p-3 rounded-xl border text-center transition-all ${
                                timeline === t.id
                                  ? "bg-brand-accent/15 border-brand-accent/60 text-white"
                                  : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                              }`}
                            >
                              <Clock className="w-4 h-4 mx-auto text-slate-400 mb-1" />
                              <p className="text-xs font-semibold text-white">{t.desc}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">{t.label}</p>
                            </button>
                          ))}
                        </div>
                        {timeline === "rush" && (
                          <p className="text-xs text-brand-cyan flex items-center gap-1.5 mt-2 font-medium">
                            <Sparkles className="w-3.5 h-3.5 animate-spin" /> Rush timelines require strict asset preparation and a priority 35% express loading margin.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        ← Change Services
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-5 py-2.5 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-medium rounded-lg text-xs flex items-center gap-1.5 transition-all hover:translate-x-0.5"
                      >
                        Enter Contact info <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STAGE 3: Contact details */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-400">FullName *</label>
                        <input
                          type="text"
                          required
                          value={customerInfo.name}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                          placeholder="Warren Buffet"
                          className="w-full p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:border-brand-glow placeholder:text-slate-600 transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-400">Personal/Work Email *</label>
                        <input
                          type="email"
                          required
                          value={customerInfo.email}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                          placeholder="warren@berkshire.com"
                          className="w-full p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:border-brand-glow placeholder:text-slate-600 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-400">Company Name / URL (Optional)</label>
                        <input
                          type="text"
                          value={customerInfo.company}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, company: e.target.value })}
                          placeholder="Berkshire Hathaway Inc."
                          className="w-full p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:border-brand-glow placeholder:text-slate-600 transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-400 font-mono">Current Config Details (Read-only)</label>
                        <div className="p-2.5 rounded-lg bg-slate-900/40 text-xs font-mono text-brand-cyan border border-white/5 font-semibold">
                          Target Estimate: {getEstimatedPrice()}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-400">Brief Project Details & Spec Objectives (Optional)</label>
                      <textarea
                        rows={2}
                        value={customerInfo.notes}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                        placeholder="We need a state-of-the-art interactive marketplace platform connected with custom dashboard telemetry..."
                        className="w-full p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:border-brand-glow placeholder:text-slate-600 transition-colors resize-none"
                      />
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs text-slate-400 hover:text-white transition-colors"
                      >
                        ← Back to Budget Tuning
                      </button>
                      <button
                        type="submit"
                        disabled={!customerInfo.name || !customerInfo.email}
                        className="px-6 py-2.5 bg-gradient-to-r from-brand-accent to-brand-cyan text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all hover:scale-[1.02] disabled:opacity-50 disabled:pointer-events-none"
                        id="booking-form-submit-btn"
                      >
                        Request Free Call & Spec <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
