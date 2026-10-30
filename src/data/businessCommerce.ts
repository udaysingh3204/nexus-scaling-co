import type { LucideIcon } from "lucide-react";
import { Building2, FileCheck2, ShieldCheck, ShoppingBag, Truck, LayoutTemplate } from "lucide-react";

export type AreaId = "registration" | "gst" | "legal" | "ecommerce" | "dropshipping" | "templates";

export interface CommerceArea {
  id: AreaId;
  number: string;
  tagline: string;
  title: string;
  icon: LucideIcon;
  description: string;
  services: string[];
  benefits: string[];
  /** Starting professional fee in INR */
  startingPrice: number;
  /** What the starting price covers */
  startingIncludes: string;
}

export const commerceAreas: CommerceArea[] = [
  {
    id: "registration",
    number: "01",
    tagline: "Start right",
    title: "Company Registration",
    icon: Building2,
    description:
      "Choose the right structure and get registered without the paperwork chase. We prepare, file and follow up until your certificate is in hand.",
    services: [
      "Private Limited Company",
      "LLP Registration",
      "One Person Company (OPC)",
      "Partnership Firm",
      "Sole Proprietorship",
      "MSME / Udyam Registration",
      "Startup India Registration",
      "Shop & Establishment Licence",
    ],
    benefits: [
      "Structure advice before you file",
      "Name approval and documentation",
      "PAN, TAN and bank-account readiness",
      "Certificate of Incorporation delivered",
    ],
    startingPrice: 11999,
    startingIncludes: "Pvt Ltd, LLP or OPC incorporation with name approval, DSC and PAN/TAN",
  },
  {
    id: "gst",
    number: "02",
    tagline: "Stay compliant",
    title: "GST & Tax Compliance",
    icon: FileCheck2,
    description:
      "Registration, returns and books kept on schedule, so deadlines and notices never become your problem.",
    services: [
      "GST Registration",
      "GST Return Filing (Monthly / Quarterly)",
      "GST Annual Return",
      "GST Amendments & Updates",
      "Income Tax Return Filing",
      "TDS Return Filing",
      "Bookkeeping & Accounting",
      "GST Billing Setup",
    ],
    benefits: [
      "Filing calendar so nothing is missed",
      "GST-ready invoices from day one",
      "One point of contact for every return",
      "Ongoing monthly compliance plans",
    ],
    startingPrice: 10999,
    startingIncludes: "GST registration, billing setup and your first quarter of returns",
  },
  {
    id: "legal",
    number: "03",
    tagline: "Protect what you build",
    title: "Legal & Business Documentation",
    icon: ShieldCheck,
    description:
      "The licences, agreements and policies a modern business needs, drafted clearly and filed correctly.",
    services: [
      "Trademark Registration",
      "Business Agreements & Contracts",
      "NDA Drafting",
      "Partnership & Founder Agreements",
      "Privacy Policy & Terms of Use",
      "FSSAI Licence",
      "Import Export Code (IEC)",
      "Digital Signature Certificate (DSC)",
    ],
    benefits: [
      "Brand protection from launch",
      "Website-ready legal pages",
      "Licences matched to your industry",
      "Documents kept in one organised set",
    ],
    startingPrice: 14999,
    startingIncludes: "Trademark filing in one class plus Privacy Policy and Terms for your website",
  },
  {
    id: "ecommerce",
    number: "04",
    tagline: "Sell everywhere",
    title: "E-Commerce Solutions",
    icon: ShoppingBag,
    description: "Your own store and your marketplace presence, set up and run as one operation.",
    services: [
      "Shopify & WooCommerce Store Setup",
      "Product Listing & Catalogue",
      "Amazon, Flipkart, Meesho & Myntra Onboarding",
      "Payment Gateway Integration",
      "Shipping & Logistics Integration",
      "Store Management",
      "Inventory & Order Automation",
      "E-commerce Ads & Growth",
    ],
    benefits: [
      "Store and marketplaces in sync",
      "Payments and shipping working on day one",
      "Listings written and optimised to sell",
      "Monthly management available",
    ],
    startingPrice: 39999,
    startingIncludes: "Shopify or WooCommerce store with payments, shipping and 25 product listings",
  },
  {
    id: "dropshipping",
    number: "05",
    tagline: "Launch without inventory",
    title: "Dropshipping Solutions",
    icon: Truck,
    description:
      "A complete dropshipping business delivered ready to trade: store, products, suppliers and automation.",
    services: [
      "Done-for-You Dropshipping Store",
      "Winning Product Research",
      "Supplier Sourcing & Integration",
      "Automated Order Fulfilment",
      "Store Branding & Design",
      "Payment & Policy Setup",
      "Launch Marketing Campaign",
      "Training & Handover",
    ],
    benefits: [
      "Start selling without holding stock",
      "Verified suppliers connected to your store",
      "Orders routed automatically",
      "Guidance until your first sales",
    ],
    startingPrice: 49999,
    startingIncludes: "Branded store, 20 researched products, suppliers connected and order automation",
  },
  {
    id: "templates",
    number: "06",
    tagline: "Ready-made, premium",
    title: "Website Templates",
    icon: LayoutTemplate,
    description:
      "Professionally designed templates you can launch quickly, installed and customised for your brand.",
    services: [
      "Shopify Themes",
      "WooCommerce / WordPress Themes",
      "React & Next.js Templates",
      "Landing Page Templates",
      "Business Website Templates",
      "Portfolio & Personal Templates",
      "Installation & Setup",
      "Brand Customisation",
    ],
    benefits: [
      "Live in days, not weeks",
      "Fast, mobile-first and SEO-ready",
      "Installed on your domain",
      "Custom edits on request",
    ],
    startingPrice: 12999,
    startingIncludes: "Premium template installed on your domain and customised to your brand",
  },
];

export const getArea = (id: AreaId) => commerceAreas.find((a) => a.id === id)!;

export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

export const WHATSAPP_NUMBER = "919557630336";
