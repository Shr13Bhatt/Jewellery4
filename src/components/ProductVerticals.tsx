import { motion } from "framer-motion";
import { Lock, ArrowUpRight, ShieldAlert } from "lucide-react";
import { PRODUCT_VERTICALS } from "../config/brand";

interface ProductVerticalsProps {
  onSelectCategory: (categoryName: string) => void;
}

export function ProductVerticals({ onSelectCategory }: ProductVerticalsProps) {
  const handleUnlockClick = (categoryName: string) => {
    onSelectCategory(categoryName);
    const el = document.getElementById("request-catalogue");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="categories"
      className="border-t border-[#E5E7EB] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + B2B Lock Notice */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
              Wholesale Product Verticals
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.65rem]">
              Curated Collections for Retail Showrooms
            </h2>
          </div>

          {/* Mandatory B2B Lock Badge */}
          <div className="inline-flex items-center gap-3 rounded-lg border border-[#C59B27]/40 bg-[#111827] px-4 py-3 text-white shadow-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#C59B27]/20 text-[#DFBA4B]">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#DFBA4B]">
                B2B Trade-Only Access
              </p>
              <p className="text-[11px] text-gray-300">
                Exclusive designs available for verified B2B buyers
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bento-Style 5-Vertical Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
          {PRODUCT_VERTICALS.map((vertical, idx) => {
            // First 2 items span 3 cols each on desktop; remaining 3 span 2 cols each
            const spanClass =
              idx < 2 ? "md:col-span-3" : "md:col-span-2";

            return (
              <motion.article
                key={vertical.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`${spanClass} group relative flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:border-[#C59B27] hover:shadow-xl hover:shadow-[#111827]/8`}
              >
                {/* Image Container */}
                <div className="relative h-60 overflow-hidden bg-[#111827]">
                  <img
                    src={vertical.image}
                    alt={`${vertical.name} wholesale jewellery`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/25 to-transparent" />

                  {/* Top-Left Lock Pill */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/50 bg-[#111827]/85 px-3 py-1 backdrop-blur-md">
                    <Lock className="h-3 w-3 text-[#DFBA4B]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white">
                      Verified B2B Only
                    </span>
                  </div>

                  {/* Top-Right Purity Badge */}
                  <div className="absolute top-4 right-4 rounded bg-white/95 px-2.5 py-1 font-mono text-[11px] font-bold text-[#111827] shadow-sm">
                    {vertical.purity}
                  </div>

                  {/* Bottom Image Title */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        {vertical.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[#DFBA4B]">
                        Weight Band: {vertical.weightRange} • {vertical.moqNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {vertical.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {vertical.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-[11px] font-medium text-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Lock Notice + CTA */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
                      <ShieldAlert className="h-3.5 w-3.5 text-[#C59B27]" />
                      <span>Exclusive designs available for verified B2B buyers</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleUnlockClick(vertical.name)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border border-[#111827] bg-[#111827] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-[#C59B27] hover:bg-[#C59B27] hover:text-[#111827]"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Unlock {vertical.name} Catalogue</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
