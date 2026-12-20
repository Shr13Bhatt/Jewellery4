import { motion } from "framer-motion";
import { Cpu, Hammer, Layers, CheckCircle2 } from "lucide-react";
import { MANUFACTURING_CAPABILITIES } from "../config/brand";

const ICON_MAP: Record<string, typeof Cpu> = {
  "casting-cnc": Cpu,
  karigar: Hammer,
  "custom-bulk": Layers,
};

export function ManufacturingCapabilities() {
  return (
    <section
      id="about-manufacturing"
      className="relative bg-white py-20 lg:py-28 bg-precision-grid-light"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
              Manufacturing Infrastructure
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.65rem]">
              Industrial Precision Meets Heritage Craftsmanship
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-600">
            Every ornament undergoes XRF spectrometer purity testing, ultrasonic
            polishing, and 6-digit BIS HUID hallmarking before vault dispatch.
          </p>
        </motion.div>

        {/* 3 Capability Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {MANUFACTURING_CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.id] || Cpu;
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C59B27] hover:shadow-xl hover:shadow-[#111827]/5"
              >
                <div>
                  {/* Top Row: Code + Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-gray-400 group-hover:text-[#C59B27] transition-colors">
                      {cap.code}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#111827] text-[#DFBA4B] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#C59B27]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-6 font-serif text-2xl font-bold text-[#111827]">
                    {cap.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#C59B27]">
                    {cap.subtitle}
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    {cap.description}
                  </p>

                  {/* Technical Specs */}
                  <ul className="mt-6 space-y-2 border-t border-[#E5E7EB] pt-5">
                    {cap.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-2.5 text-xs font-medium text-[#111827]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C59B27]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Capacity Metric */}
                <div className="mt-7 flex items-center justify-between rounded-lg bg-[#F9FAFB] px-4 py-3 border border-[#E5E7EB]">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                    Capacity
                  </span>
                  <span className="font-mono text-xs font-bold text-[#111827]">
                    {cap.metric}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
