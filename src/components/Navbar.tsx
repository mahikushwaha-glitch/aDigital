import { useState, useEffect } from "react";
import { Sparkles, ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Process", href: "#process" },
    { name: "About", href: "#why-us" },
    { name: "Insights", href: "#insights" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-4 bg-white/90 backdrop-blur-md border-b border-stone-200/60 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          
          {/* Animated SVG Agency Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            id="navbar-agency-logo-container"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-accent to-brand-cyan p-[1px] shadow-[0_4px_12px_rgba(79,70,229,0.15)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-[11px] bg-white flex items-center justify-center">
                {/* Custom interlocking geometry logo */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-slate-900 group-hover:rotate-12 transition-transform duration-500"
                >
                  <path
                    d="M12 2L2 7L12 12L22 7L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-cyan group-hover:stroke-brand-glow transition-colors"
                  />
                  <path
                    d="M2 17L12 22L22 17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-brand-accent group-hover:stroke-slate-900 transition-colors"
                  />
                  <path
                    d="M2 12L12 17L22 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-40"
                  />
                </svg>
              </div>
              
              {/* Outer orbit dot */}
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_8px_#0D9488]" />
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm font-display font-extrabold uppercase tracking-wider text-slate-900">
                a<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-glow">Digital</span>
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-cyan-700 font-semibold">
                Digital Works
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Centered menu pills) */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-stone-100/80 border border-stone-200/50 max-w-fit px-2 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold text-stone-600 hover:text-stone-900 transition-all hover:bg-stone-200/40 duration-200"
              >
                {link.name}
              </a>
            ))}
            {/* Soft border spacer */}
            <span className="w-[1px] h-4 bg-stone-200 mx-1" />
            <a
              href="#contact"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-cyan hover:text-brand-glow transition-all hover:bg-brand-cyan/5"
            >
              Contact
            </a>
          </nav>

          {/* Call To Action Buttons (Right aligned) */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="relative px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-brand-accent to-brand-glow overflow-hidden shadow-[0_4px_14px_rgba(79,70,229,0.3)] transition-all hover:scale-[1.03] active:scale-[0.98] group cursor-pointer"
              id="navbar-cta-book-btn"
            >
              {/* Button shiny backdrop effect */}
              <span className="absolute inset-0 w-full h-full bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
              <span className="flex items-center gap-1.5 font-display tracking-wide uppercase">
                Start a Project <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:rotate-45 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-900 bg-stone-100 rounded-lg border border-stone-200/80 transition-all"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] z-30 bg-white/95 backdrop-blur-xl md:hidden flex flex-col p-6 space-y-6 border-b border-stone-200/60"
            id="mobile-nav-drawer"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-display font-semibold text-stone-700 hover:text-brand-glow transition-colors py-2 border-b border-stone-200/60"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-display font-semibold text-stone-700 hover:text-brand-glow transition-colors py-2 border-b border-stone-200/60"
              >
                Contact Agency
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="pt-4 flex flex-col items-center"
            >
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-4 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-medium rounded-xl text-center shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2 font-display uppercase text-xs tracking-wider"
              >
                Start a Project <Sparkles className="w-4 h-4 text-brand-cyan" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
