export const BRAND_CONFIG = {
  companyName: "Aurelia Goldcraft Pvt. Ltd.",
  shortName: "AURELIA GOLDCRAFT",
  tagline: "Precision Wholesale Jewellery Manufacturing",
  city: "Rajkot",
  state: "Gujarat",
  country: "India",
  fullLocation: "Rajkot, Gujarat",
  // Replace with your live WhatsApp Business number (digits only, with country code 91)
  whatsappNumber: "919876543210",
  displayPhone: "+91 98765 43210",
  email: "wholesale@aureliagoldcraft.in",
  gstinPlaceholder: "24AABCA9603R1ZM",
  factoryAddress:
    "Plot No. 42, Gold & Gems Industrial Park, Kuvadva Road, Rajkot – 360003, Gujarat, India",
  officeHours: "Mon – Sat | 10:00 AM – 7:00 PM IST",
  moqSummary: "250g / 10 Pcs Assorted MOQ",
} as const;

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  isTextOnly?: boolean;
  displayText?: string;
}

export const KEY_STATS: StatItem[] = [
  {
    value: 20,
    suffix: "+",
    label: "Years Manufacturing",
    sublabel: "Rajkot Heritage & CNC Precision",
  },
  {
    value: 500,
    suffix: "+",
    label: "Retail Partners",
    sublabel: "Showrooms Across 22 States",
  },
  {
    value: 100,
    suffix: "%",
    label: "BIS Hallmarked",
    sublabel: "HUID Verified 22K & 18K Purity",
  },
  {
    value: 100,
    suffix: "",
    label: "Pan-India Dispatch",
    sublabel: "Brinks / BVC Insured Logistics",
    isTextOnly: true,
    displayText: "Pan-India",
  },
];

export interface CapabilityItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  metric: string;
}

export const MANUFACTURING_CAPABILITIES: CapabilityItem[] = [
  {
    id: "casting-cnc",
    code: "01 / PRECISION",
    title: "Casting & CNC Finish",
    subtitle: "Italian Vacuum Casting & 5-Axis CNC",
    description:
      "Micro-tolerance wax injection, oxygen-free vacuum casting, and Swiss-grade diamond-cut CNC faceting for mirror-bright finishes with zero porosity.",
    specs: ["±0.02mm Tolerance", "Zero-Porosity Alloy", "Mirror CNC Faceting"],
    metric: "15,000+ Active SKUs",
  },
  {
    id: "karigar",
    code: "02 / HERITAGE",
    title: "Handmade Karigar Craftsmanship",
    subtitle: "Master Artisans of Rajkot & Kolkata",
    description:
      "Generational master karigars executing intricate temple nakshi, filigree, jadau setting, and antique matte-geru finishes tailored for regional bridal demand.",
    specs: ["22K 916 Purity", "Hand-Chiseled Nakshi", "Custom Antique Polish"],
    metric: "180+ Master Karigars",
  },
  {
    id: "custom-bulk",
    code: "03 / SCALE",
    title: "Custom Bulk Orders",
    subtitle: "White-Label & Showroom Exclusives",
    description:
      "Dedicated CAD-to-CAM prototyping for multi-branch retail chains. Lock exclusive design territories with guaranteed repeatability and fast replenishment.",
    specs: ["72-Hr CAD Turnaround", "Territory Exclusivity", "Consistent Weight Band"],
    metric: "Up to 40 kg / Month",
  },
];

export interface ProductVertical {
  id: string;
  name: string;
  purity: string;
  weightRange: string;
  moqNote: string;
  description: string;
  image: string;
  featured?: boolean;
  tags: string[];
}

export const PRODUCT_VERTICALS: ProductVertical[] = [
  {
    id: "cz-gold",
    name: "CZ Gold",
    purity: "22K & 18K HUID",
    weightRange: "4g – 38g",
    moqNote: "MOQ: 10 Pcs Assorted",
    description:
      "High-luster cubic zirconia sets, cocktail rings, and bridal chokers engineered with micro-pavé precision for fast showroom turnover.",
    image: `${import.meta.env.BASE_URL}images/cz-rosegold.jpg`,
    featured: true,
    tags: ["Micro-Pavé", "High Margin", "Fast Moving"],
  },
  {
    id: "antique-bridal",
    name: "Antique Bridal",
    purity: "22K 916 Hallmarked",
    weightRange: "28g – 140g",
    moqNote: "MOQ: 4 Sets",
    description:
      "Heirloom temple nakshi harams, Rajwadi chokers, and bridal jhumkas finished in signature deep-matte geru and antique gold tones.",
    image: `${import.meta.env.BASE_URL}images/antique-bridal.jpg`,
    featured: true,
    tags: ["Nakshi & Geru", "Wedding Season", "Showstopper"],
  },
  {
    id: "lightweight-daily",
    name: "Lightweight Daily Wear",
    purity: "22K & 18K HUID",
    weightRange: "1.8g – 12g",
    moqNote: "MOQ: 15 Pcs Assorted",
    description:
      "Hollow-tech Italian-finish chains, daily office pendants, and sleek bracelets crafted to maximize visual volume at lower gram weights.",
    image: `${import.meta.env.BASE_URL}images/hero-craft.jpg`,
    tags: ["High Volume", "Hollow-Tech", "Gen-Z & Millennial"],
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    purity: "18K 750 Hallmarked",
    weightRange: "3g – 24g",
    moqNote: "MOQ: 12 Pcs Assorted",
    description:
      "Warm copper-alloyed 18K rose gold contemporary bangles, solitaire-style mounts, and modern minimal bracelets for urban retail counters.",
    image: `${import.meta.env.BASE_URL}images/cz-rosegold.jpg`,
    tags: ["18K Contemporary", "Urban Showrooms", "CNC Polish"],
  },
  {
    id: "casting-rings",
    name: "Casting Rings",
    purity: "22K & 18K HUID",
    weightRange: "2.2g – 14g",
    moqNote: "MOQ: 20 Pcs Tray",
    description:
      "Men's CNC-faceted signet rings, ladies' solitaires, and couple bands cast with zero seam lines and uniform sizing across full trays.",
    image: `${import.meta.env.BASE_URL}images/hero-craft.jpg`,
    tags: ["Zero Seam", "Full Size Runs", "Tray Ready"],
  },
];

export interface TradeShow {
  id: string;
  name: string;
  city: string;
  venue: string;
  dates: string;
  boothPlaceholder: string;
  status: "Upcoming" | "Registration Open";
}

export const TRADE_SHOWS: TradeShow[] = [
  {
    id: "iijs-premiere",
    name: "IIJS Premiere",
    city: "Mumbai, Maharashtra",
    venue: "Bombay Exhibition Centre (NESCO), Goregaon",
    dates: "August 2027 (Dates TBA)",
    boothPlaceholder: "Hall 4 • Booth No. [TBA — Placeholder]",
    status: "Upcoming",
  },
  {
    id: "gjs-gujarat",
    name: "Gujarat Jewellery Show (GJS)",
    city: "Gandhinagar, Gujarat",
    venue: "Helipad Exhibition Centre",
    dates: "January 2027 (Dates TBA)",
    boothPlaceholder: "Pavilion B • Booth No. [TBA — Placeholder]",
    status: "Registration Open",
  },
  {
    id: "ijw-jaipur",
    name: "India Jewellery Show (IJS)",
    city: "Jaipur, Rajasthan",
    venue: "JECC Sitapura Convention Centre",
    dates: "March 2027 (Dates TBA)",
    boothPlaceholder: "Main Atrium • Booth No. [TBA — Placeholder]",
    status: "Upcoming",
  },
];
