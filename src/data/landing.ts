export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  highlights: string[];
  accentBg: string;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  price: string;
  period: string;
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

const rawWhatsappNumber = String(import.meta.env.PUBLIC_WHATSAPP_NUMBER || '94770000000').replace(/\D/g, '');
const whatsappMessage = String(
  import.meta.env.PUBLIC_WHATSAPP_MESSAGE || 'Hi Salora team, I would like to book a Salon POS demo.'
);

export const SITE_CONFIG = {
  brandName: 'Salora',
  productName: 'Salora POS',
  tagline: 'Salon & Spa Point of Sale & Management System',
  url: 'https://salora.lk',
  email: 'hello@salora.lk',
  whatsappNumber: rawWhatsappNumber,
  whatsappUrl: `https://wa.me/${rawWhatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  appUrl: '#demo',
};

export const VALUE_PILLARS = [
  {
    title: '60-Second Checkout',
    description: 'Fast service billing, split payments, discounts, and thermal receipt printing.',
  },
  {
    title: 'Smart Appointments',
    description: 'Prevent double bookings with stylist-wise calendars and instant status tracking.',
  },
  {
    title: 'EN / සිංහල / தமிழ்',
    description: 'Full trilingual interface so every receptionist and stylist works comfortably.',
  },
  {
    title: 'Live Profit Ledger',
    description: 'Track daily income, salon expenses, and net profit without messy spreadsheets.',
  },
];

export const SALON_TYPES = [
  'Hair Salons',
  'Bridal & Beauty Studios',
  'Barber Shops',
  'Nail & Lash Bars',
  'Ayurveda & Day Spas',
  'Unisex & Multi-Branch Salons',
];

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'appointments',
    title: 'Appointments & Walk-Ins',
    tag: 'Scheduling',
    description: 'Manage confirmed, in-progress, and walk-in clients from one clean daily calendar.',
    highlights: ['Stylist slot assignment', 'Service duration tracking', 'Zero double-booking'],
    accentBg: 'from-pink-50 to-rose-50',
  },
  {
    id: 'pos-checkout',
    title: 'POS Checkout & Receipts',
    tag: 'Billing',
    description: 'Bill services and retail products together with instant thermal or A4 invoice printing.',
    highlights: ['Cash, card & split pay', '80mm thermal receipts', 'Quick customer lookup'],
    accentBg: 'from-fuchsia-50 to-pink-50',
  },
  {
    id: 'services-packages',
    title: 'Services & Packages',
    tag: 'Catalog',
    description: 'Organize haircuts, facials, bridal packages, and combo deals with custom pricing.',
    highlights: ['Category grouping', 'Bundle & bridal packages', 'Flexible duration & rates'],
    accentBg: 'from-rose-50 to-orange-50',
  },
  {
    id: 'staff-commissions',
    title: 'Staff & Commissions',
    tag: 'Team',
    description: 'Monitor stylist performance, service counts, and automated commission payouts.',
    highlights: ['Per-service attribution', 'Staff role permissions', 'Monthly payout summary'],
    accentBg: 'from-purple-50 to-fuchsia-50',
  },
  {
    id: 'inventory',
    title: 'Product Inventory',
    tag: 'Stock',
    description: 'Keep retail and back-bar stock accurate with automatic low-stock and out-of-stock alerts.',
    highlights: ['Live stock levels', 'Low-stock warnings', 'Retail & salon-use items'],
    accentBg: 'from-pink-50 to-purple-50',
  },
  {
    id: 'financial-ledger',
    title: 'Income & Expense Ledger',
    tag: 'Accounts',
    description: 'See every rupee coming in and going out with real-time revenue and expense reports.',
    highlights: ['Daily cash closing', 'Expense categorization', 'Exportable transactions'],
    accentBg: 'from-rose-50 to-pink-50',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Starter',
    subtitle: 'For solo stylists & home studios',
    price: 'LKR 3,500',
    period: '/ month',
    ctaLabel: 'Start Free Trial',
    features: [
      '1 Branch & up to 3 Staff',
      'POS Checkout & Thermal Receipts',
      'Appointment Scheduling',
      'Customer Directory',
      'English, Sinhala & Tamil UI',
    ],
  },
  {
    name: 'Growth',
    subtitle: 'Most popular for busy salons & spas',
    price: 'LKR 6,500',
    period: '/ month',
    badge: 'Most Popular',
    featured: true,
    ctaLabel: 'Get Started Now',
    features: [
      'Up to 10 Staff Members',
      'Everything in Starter',
      'Product Inventory & Stock Alerts',
      'Income, Expense & Profit Ledger',
      'Staff Commission Tracking',
      'Priority WhatsApp Support',
    ],
  },
  {
    name: 'Enterprise',
    subtitle: 'For multi-branch salon chains',
    price: 'Custom',
    period: 'tailored plan',
    ctaLabel: 'Talk to Sales',
    features: [
      'Unlimited Staff & Branches',
      'Centralized Multi-Branch Dashboard',
      'Custom Packages & Loyalty Rules',
      'Dedicated Onboarding & Migration',
      'SLA & Priority Support',
    ],
  },
];

export const WHY_SALORA = [
  {
    title: 'Built for Sri Lankan Salons',
    description: 'LKR currency, thermal printer support, and trilingual EN / සිංහල / தமிழ் screens out of the box.',
  },
  {
    title: 'Works Offline-Ready (PWA)',
    description: 'Install Salora on your front-desk tablet, laptop, or phone—no heavy hardware required.',
  },
  {
    title: 'Up & Running in 15 Minutes',
    description: 'Import your services and staff quickly with zero complicated IT setup.',
  },
  {
    title: 'Cloud-Backed & Secure',
    description: 'Your client history, bills, and financial ledger stay safely synced in real time.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What devices does Salora POS work on?',
    answer: 'Salora is a cloud-based Progressive Web App (PWA) that runs smoothly on laptops, desktop PCs, iPads, Android tablets, and smartphones—no expensive proprietary POS terminals needed.',
  },
  {
    question: 'Does Salora support Sinhala and Tamil languages?',
    answer: 'Yes. Salora POS includes full built-in language switching between English, Sinhala (සිංහල), and Tamil (தமிழ்) so every team member can use it effortlessly.',
  },
  {
    question: 'Can I print thermal receipts for my clients?',
    answer: 'Yes. Salora supports standard 80mm thermal receipt printers as well as A4 invoice printing directly from your browser.',
  },
  {
    question: 'How does staff commission and ledger tracking work?',
    answer: 'Every service billed at checkout can be assigned to the stylist who performed it. Salora automatically records income, expenses, and staff commissions in your financial ledger.',
  },
  {
    question: 'Can I manage both services and retail products?',
    answer: 'Yes. You can bill haircuts, bridal packages, and spa treatments alongside retail haircare or skincare products in a single checkout, with automatic stock deduction.',
  },
  {
    question: 'How do I get started or book a live demo?',
    answer: 'Click "Book a Free Demo" or message us on WhatsApp. Our team will set up a personalized walkthrough and help migrate your service menu.',
  },
];
