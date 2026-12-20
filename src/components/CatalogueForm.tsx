import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  User,
  MapPin,
  Phone,
  FileCheck2,
  Lock,
  MessageSquareShare,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { BRAND_CONFIG, PRODUCT_VERTICALS } from "../config/brand";

interface CatalogueFormProps {
  selectedCategory: string;
}

export function CatalogueForm({ selectedCategory }: CatalogueFormProps) {
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [city, setCity] = useState("");
  const [mobile, setMobile] = useState("");
  const [hasGst, setHasGst] = useState(true);
  const [gstNumber, setGstNumber] = useState("");
  const [categoryInterest, setCategoryInterest] = useState(
    selectedCategory || "All Wholesale Verticals"
  );
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCategory) {
      setCategoryInterest(selectedCategory);
    }
  }, [selectedCategory]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanMobile = mobile.replace(/\D/g, "");
    if (!businessName.trim() || !ownerName.trim() || !city.trim()) {
      setError("Please complete Business Name, Owner Name, and City.");
      return;
    }
    if (cleanMobile.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (hasGst && gstNumber.trim().length > 0 && gstNumber.trim().length < 15) {
      setError("GSTIN should be 15 characters (or toggle GST off if applying).");
      return;
    }

    const gstLine = hasGst
      ? gstNumber.trim()
        ? gstNumber.trim().toUpperCase()
        : "Available (Will share on WhatsApp)"
      : "Not Provided (Trade Reference / Visiting Card)";

    const message = [
      `*NEW B2B WHOLESALE CATALOGUE REQUEST*`,
      `----------------------------------`,
      `*Company:* ${BRAND_CONFIG.shortName} Sales Team`,
      `*Business / Showroom:* ${businessName.trim()}`,
      `*Owner / Buyer Name:* ${ownerName.trim()}`,
      `*City:* ${city.trim()}`,
      `*Mobile:* +91 ${cleanMobile.slice(-10)}`,
      `*GST Number:* ${gstLine}`,
      `*Interested Vertical:* ${categoryInterest}`,
      `----------------------------------`,
      `Please verify our B2B profile and share the latest wholesale PDF lookbook & making-charge sheet.`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="request-catalogue"
      className="border-t border-[#E5E7EB] bg-[#F9FAFB] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: B2B Verification Protocol */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B27]">
              GST-Gated B2B Onboarding
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Request Wholesale Catalogue
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              To protect our retail showroom partners&apos; exclusivity, design
              lookbooks, weight sheets, and wholesale making charges are shared
              strictly with verified jewellery businesses.
            </p>

            {/* 3-Step Verification Flow */}
            <div className="mt-8 space-y-5">
              {[
                {
                  step: "01",
                  title: "Submit Showroom Credentials",
                  desc: "Enter your retail business details and optional GSTIN.",
                },
                {
                  step: "02",
                  title: "Instant WhatsApp Dispatch",
                  desc: "Your B2B inquiry opens directly with our Rajkot wholesale desk.",
                },
                {
                  step: "03",
                  title: "Unlock Protected Lookbooks",
                  desc: "Receive live stock PDFs, MOQ terms, and hallmark rate cards.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-lg border border-[#E5E7EB] bg-white p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#111827] font-mono text-xs font-bold text-[#DFBA4B]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-xs text-gray-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#C59B27]" />
              <span>
                Strict B2B confidentiality • Zero retail interference • Insured
                pan-India logistics
              </span>
            </div>
          </motion.div>

          {/* Right Column: Clean GST-Gated Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl shadow-[#111827]/5 sm:p-10">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C59B27]/15 text-[#9D7917]">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827]">
                      B2B Trade Verification Form
                    </h3>
                    <p className="text-xs text-gray-500">
                      Direct WhatsApp connection to Wholesale Sales Desk
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-block rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 font-mono text-[11px] font-semibold text-[#111827]">
                  MOQ: {BRAND_CONFIG.moqSummary}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
                    >
                      Business / Showroom Name *
                    </label>
                    <div className="relative mt-1.5">
                      <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        id="businessName"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g., Shree Mahalaxmi Jewellers"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white py-3 pr-4 pl-10 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Owner Name */}
                  <div>
                    <label
                      htmlFor="ownerName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
                    >
                      Owner / Buyer Name *
                    </label>
                    <div className="relative mt-1.5">
                      <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        id="ownerName"
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="e.g., Rajeshbhai Patel"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white py-3 pr-4 pl-10 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
                    >
                      City *
                    </label>
                    <div className="relative mt-1.5">
                      <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        id="city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Ahmedabad / Pune / Jaipur"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white py-3 pr-4 pl-10 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="mobile"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
                    >
                      Mobile Number (WhatsApp) *
                    </label>
                    <div className="relative mt-1.5">
                      <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        id="mobile"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white py-3 pr-4 pl-10 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Category Interest Selector */}
                <div>
                  <label
                    htmlFor="categoryInterest"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
                  >
                    Primary Product Vertical Interest
                  </label>
                  <select
                    id="categoryInterest"
                    value={categoryInterest}
                    onChange={(e) => setCategoryInterest(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 focus:outline-none"
                  >
                    <option value="All Wholesale Verticals">
                      All Wholesale Verticals (Complete Lookbook)
                    </option>
                    {PRODUCT_VERTICALS.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} ({v.purity})
                      </option>
                    ))}
                  </select>
                </div>

                {/* GST Number Optional Toggle */}
                <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <FileCheck2 className="h-4 w-4 text-[#C59B27]" />
                      <div>
                        <p className="text-xs font-bold text-[#111827]">
                          GST Number (Optional Toggle)
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {hasGst
                            ? "Priority B2B verification with GSTIN"
                            : "Verify via showroom visiting card on WhatsApp"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={hasGst}
                      onClick={() => setHasGst((prev) => !prev)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                        hasGst ? "bg-[#C59B27]" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${
                          hasGst ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {hasGst && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <input
                          type="text"
                          maxLength={15}
                          value={gstNumber}
                          onChange={(e) =>
                            setGstNumber(e.target.value.toUpperCase())
                          }
                          placeholder="Enter 15-digit GSTIN (e.g., 24AABCU9603R1ZM)"
                          className="mt-3 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 font-mono text-sm uppercase text-[#111827] placeholder:font-sans placeholder:normal-case placeholder:text-gray-400 focus:border-[#C59B27] focus:ring-2 focus:ring-[#C59B27]/20 focus:outline-none"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {error && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-gold-shimmer flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#111827] px-6 py-4 text-sm font-bold tracking-wide text-white shadow-lg transition-all hover:bg-[#1F2937] focus:ring-2 focus:ring-[#C59B27] focus:outline-none"
                >
                  <MessageSquareShare className="h-4 w-4 text-[#DFBA4B]" />
                  <span>Submit &amp; Open WhatsApp to Sales Team</span>
                </button>

                {submittedUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        WhatsApp inquiry prepared with your B2B details.
                      </span>
                    </div>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline hover:text-emerald-700"
                    >
                      Re-open WhatsApp →
                    </a>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
