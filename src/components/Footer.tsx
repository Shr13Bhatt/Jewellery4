import {
  MapPin,
  Mail,
  MessageCircle,
  FileText,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { BRAND_CONFIG } from "../config/brand";

export function Footer() {
  const directWhatsAppUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BRAND_CONFIG.shortName} Sales Team, we would like to connect regarding wholesale B2B jewellery supply.`
  )}`;

  return (
    <footer className="border-t border-white/10 bg-[#0B101B] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & GSTIN */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C59B27]/40 bg-[#111827]">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                    stroke="#C59B27"
                    strokeWidth="1.75"
                  />
                  <circle cx="18" cy="18" r="2.2" fill="#C59B27" />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold tracking-wider text-white">
                  {BRAND_CONFIG.companyName}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DFBA4B]">
                  B2B Wholesale Jewellery Manufacturer
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-400">
              Supplying BIS Hallmarked 22K &amp; 18K gold jewellery to leading
              retail showrooms across India with precision CNC casting and
              master karigar craftsmanship.
            </p>

            {/* GSTIN Placeholder */}
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5">
              <FileText className="h-4 w-4 text-[#C59B27]" />
              <span className="font-mono text-xs text-gray-300">
                GSTIN:{" "}
                <strong className="text-white">
                  {BRAND_CONFIG.gstinPlaceholder}
                </strong>{" "}
                <span className="text-gray-500">(Placeholder)</span>
              </span>
            </div>
          </div>

          {/* Factory & Office Address */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBA4B]">
              Factory &amp; Wholesale Office
            </h4>
            <div className="flex items-start gap-3 text-sm text-gray-300">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C59B27]" />
              <p className="leading-relaxed">{BRAND_CONFIG.factoryAddress}</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Clock className="h-4 w-4 shrink-0 text-[#C59B27]" />
              <span>{BRAND_CONFIG.officeHours}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 shrink-0 text-[#C59B27]" />
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="text-gray-200 transition-colors hover:text-[#DFBA4B]"
              >
                {BRAND_CONFIG.email}
              </a>
            </div>
          </div>

          {/* Sales Team WhatsApp CTA */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBA4B]">
              Direct Sales Desk
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">
              Need urgent showroom replenishment or custom bulk quotes? Connect
              directly with our B2B sales team.
            </p>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C59B27] px-5 py-3 text-sm font-bold text-[#111827] shadow-lg shadow-[#C59B27]/15 transition-all hover:bg-[#DFBA4B]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Sales Team</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-2.5 text-center font-mono text-xs text-gray-400">
              {BRAND_CONFIG.displayPhone}
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.companyName} All rights
            reserved. Strictly B2B Trade Only.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#about-manufacturing"
              className="hover:text-gray-300 transition-colors"
            >
              Manufacturing
            </a>
            <a
              href="#categories"
              className="hover:text-gray-300 transition-colors"
            >
              Verticals
            </a>
            <a
              href="#trade-shows"
              className="hover:text-gray-300 transition-colors"
            >
              Trade Shows
            </a>
            <a
              href="#request-catalogue"
              className="hover:text-gray-300 transition-colors"
            >
              Request Catalogue
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
