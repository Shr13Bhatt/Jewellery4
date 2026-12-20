import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Lock,
} from "lucide-react";
import { BRAND_CONFIG } from "../config/brand";

const HERO_PILLS = [
  {
    icon: PackageCheck,
    title: "Low Wholesale MOQ",
    detail: BRAND_CONFIG.moqSummary,
  },
  {
    icon: Award,
    title: "100% BIS Hallmarked",
    detail: "HUID Verified 22K & 18K",
  },
  {
    icon: ShieldCheck,
    title: "Pan-India Insured",
    detail: "Brinks / BVC Vault Dispatch",
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#111827] pt-28 pb-20 lg:pt-36 lg:pb-28 text-white"
    >
      {/* Precision Industrial Grid & Radial Gold Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-precision-grid opacity-80" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(197,155,39,0.45) 0%, rgba(17,24,39,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Authoritative B2B Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C59B27]/35 bg-[#C59B27]/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DFBA4B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C59B27]" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFBA4B]">
                Direct Manufacturer • {BRAND_CONFIG.fullLocation}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              Precision Wholesale Jewellery Manufacturing for{" "}
              <span className="bg-gradient-to-r from-[#DFBA4B] via-[#C59B27] to-[#F3D77E] bg-clip-text text-transparent">
                Retail Showrooms Across India
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              Engineered for high-margin retail counters. Partner directly with
              our {BRAND_CONFIG.city} manufacturing unit for flexible{" "}
              <span className="font-semibold text-white">wholesale MOQs</span>,
              certified{" "}
              <span className="font-semibold text-white">
                BIS HUID hallmark purity
              </span>
              , and{" "}
              <span className="font-semibold text-white">
                100% insured pan-India delivery
              </span>{" "}
              straight to your showroom vault.
            </motion.p>

            {/* Key B2B Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {HERO_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.title}
                    className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3.5 backdrop-blur-sm transition-colors hover:border-[#C59B27]/40"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#C59B27]/15 text-[#DFBA4B]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {pill.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-gray-400">
                        {pill.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#request-catalogue"
                className="btn-gold-shimmer inline-flex items-center gap-2.5 rounded-md bg-[#C59B27] px-7 py-3.5 text-sm font-bold tracking-wide text-[#111827] shadow-xl shadow-[#C59B27]/20 transition-all hover:bg-[#DFBA4B] hover:-translate-y-0.5"
              >
                <Lock className="h-4 w-4" />
                <span>Request Wholesale Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#C59B27]/60 hover:bg-white/10"
              >
                <span>Explore Product Verticals</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Industrial-Luxury Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Outer Gold Accent Frame */}
              <div className="absolute -inset-3 rounded-2xl border border-[#C59B27]/20 pointer-events-none" />

              <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#0B101B] shadow-2xl shadow-black/60">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/hero-craft.jpg`}
                    alt="Precision CNC-finished 22K gold casting ring and diamond-cut bangle on dark slate"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-80" />
                </div>

                {/* Floating Precision Spec Overlay */}
                <div className="relative border-t border-white/10 bg-[#111827]/95 p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#DFBA4B]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Factory Direct B2B</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-white">
                        CNC Casting &amp; Master Karigar Division
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block rounded border border-[#C59B27]/40 bg-[#C59B27]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#DFBA4B]">
                        916 / 750 HUID
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
