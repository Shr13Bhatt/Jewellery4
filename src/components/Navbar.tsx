import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "../config/brand";

const NAV_LINKS = [
  { label: "About Manufacturing", href: "#about-manufacturing" },
  { label: "Categories", href: "#categories" },
  { label: "Trade Shows", href: "#trade-shows" },
  { label: "Request Catalogue", href: "#request-catalogue" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111827]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-[#111827]/85 backdrop-blur-sm border-b border-white/5"
      }`}
    >
      {/* Brushed Gold Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#9D7917] via-[#DFBA4B] to-[#C59B27]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-lg border border-[#C59B27]/40 bg-[#1F2937] transition-colors group-hover:border-[#C59B27]">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                  stroke="#C59B27"
                  strokeWidth="1.75"
                />
                <path
                  d="M18 9L25.5 13.5V22.5L18 27L10.5 22.5V13.5L18 9Z"
                  fill="#C59B27"
                  fillOpacity="0.2"
                  stroke="#DFBA4B"
                  strokeWidth="1.25"
                />
                <circle cx="18" cy="18" r="2.2" fill="#C59B27" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-white">
                  {BRAND_CONFIG.shortName}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded border border-[#C59B27]/30 bg-[#C59B27]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest text-[#DFBA4B]">
                  B2B
                </span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-400">
                {BRAND_CONFIG.fullLocation} • Mfg.
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-gray-300 transition-colors hover:text-[#DFBA4B] py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C59B27] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-1.5 text-xs text-gray-400">
              <ShieldCheck className="h-4 w-4 text-[#C59B27]" />
              <span>BIS 916 / 750</span>
            </div>
            <a
              href="#request-catalogue"
              className="btn-gold-shimmer inline-flex items-center gap-2 rounded-md bg-[#C59B27] px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-md shadow-[#C59B27]/20 transition-all hover:bg-[#DFBA4B] hover:-translate-y-0.5"
            >
              <span>Wholesale Inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-md border border-white/15 bg-white/5 p-2 text-gray-200 hover:border-[#C59B27]/50 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#111827]"
          >
            <div className="space-y-1 px-4 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-gray-200 hover:bg-white/5 hover:text-[#DFBA4B]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href="#request-catalogue"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold-shimmer flex w-full items-center justify-center gap-2 rounded-md bg-[#C59B27] px-5 py-3 text-sm font-semibold text-[#111827]"
                >
                  <span>Wholesale Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
