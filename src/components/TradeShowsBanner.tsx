import { motion } from "framer-motion";
import { CalendarDays, MapPin, Ticket, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG, TRADE_SHOWS } from "../config/brand";

export function TradeShowsBanner() {
  const buildBoothBookingUrl = (showName: string) => {
    const text = `Hello ${BRAND_CONFIG.shortName} Team, we would like to schedule a B2B booth appointment at *${showName}*.`;
    return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <section
      id="trade-shows"
      className="relative overflow-hidden bg-[#111827] py-20 lg:py-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-precision-grid opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#DFBA4B]">
              National Exhibitions &amp; Trade Shows
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Meet Our Wholesale Desk Live
            </h2>
          </div>
          <p className="max-w-md text-sm text-gray-300">
            Inspect our latest casting &amp; bridal collections in person.
            Pre-book a private buyer slot at our upcoming trade show booths.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRADE_SHOWS.map((show, idx) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#C59B27]/60 hover:bg-white/[0.06]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/35 bg-[#C59B27]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#DFBA4B]">
                    <Ticket className="h-3 w-3" />
                    {show.status}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-bold text-white">
                  {show.name}
                </h3>

                <div className="mt-4 space-y-2.5 text-xs text-gray-300">
                  <div className="flex items-start gap-2">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
                    <span>{show.dates}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
                    <span>
                      {show.venue}, {show.city}
                    </span>
                  </div>
                </div>

                {/* Booth Number Placeholder Box */}
                <div className="mt-5 rounded-lg border border-dashed border-[#C59B27]/40 bg-[#0B101B] px-3.5 py-2.5 font-mono text-xs text-[#DFBA4B]">
                  {show.boothPlaceholder}
                </div>
              </div>

              <a
                href={buildBoothBookingUrl(show.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-[#C59B27] hover:bg-[#C59B27] hover:text-[#111827]"
              >
                <span>Book Booth Appointment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
