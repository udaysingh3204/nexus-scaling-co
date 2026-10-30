import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Download } from "lucide-react";
import { SEO } from "@/components/SEO";
import StarterGuide from "@/components/business/StarterGuide";
import BrochureSection from "@/components/BrochureSection";
import { commerceAreas, formatINR } from "@/data/businessCommerce";

const journey = [
  { step: "Register", text: "The right structure, filed and certified." },
  { step: "Comply", text: "GST, returns and books on a calendar." },
  { step: "Protect", text: "Trademark, contracts and legal pages." },
  { step: "Sell", text: "Store, marketplaces or dropshipping, live." },
];

const BusinessCommercePage = () => (
  <main className="min-h-screen bg-background">
    <SEO
      title="Business & Commerce — Registration, GST, Legal & E-Commerce"
      description="Company registration, GST and tax compliance, legal documentation, e-commerce, dropshipping and website templates — everything a new business needs to start and sell, under one roof."
      path="/services/business-commerce"
      image="https://www.klentec.com/brochures/klentec-business-commerce-portfolio-cover.jpg"
    />

    {/* Hero */}
    <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 40%, hsl(var(--primary) / 0.18), transparent 70%)" }}
      />
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground"
        >
          Business &amp; Commerce
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-display font-semibold tracking-tight leading-[1.05]"
        >
          From registration <span className="gradient-text italic">to revenue.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
        >
          Company setup, compliance, legal documentation, e-commerce, dropshipping and ready-made website templates —
          everything a new business needs to start and sell, under one roof.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a href="#starter-guide" className="btn-dreamy inline-flex items-center justify-center gap-2">
            Find my setup in 4 questions <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/klentec-business-commerce-portfolio.pdf"
            download
            className="btn-ghost inline-flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> Download portfolio (PDF)
          </a>
        </motion.div>
        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          Register · Comply · Protect · Sell
        </p>
      </div>
    </section>

    {/* Six areas */}
    <section className="section-padding pt-0">
      <div className="container mx-auto space-y-6">
        {commerceAreas.map((area) => {
          const Icon = area.icon;
          return (
            <motion.article
              key={area.id}
              id={area.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="card-dreamy p-6 sm:p-10 scroll-mt-28"
            >
              <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-14">
                <div className="flex flex-col">
                  <div className="flex items-center gap-4">
                    <span
                      className="font-display text-6xl sm:text-7xl leading-none text-transparent"
                      style={{ WebkitTextStroke: "1px hsl(var(--primary) / 0.7)" }}
                      aria-hidden="true"
                    >
                      {area.number}
                    </span>
                    <div className="icon-dreamy">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                    {area.tagline}
                  </p>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold">{area.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{area.description}</p>

                  <div className="mt-6 border-l-2 border-primary pl-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">What you get</p>
                    <ul className="space-y-1.5">
                      {area.benefits.map((b) => (
                        <li key={b} className="text-sm text-foreground/90">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 lg:mt-auto lg:pt-8">
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-3xl font-display font-bold gradient-text">{formatINR(area.startingPrice)}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{area.startingIncludes}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-4">
                    Services
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-x-8">
                    {area.services.map((s, idx) => (
                      <li key={s} className="flex items-start gap-3 py-3.5 border-b border-border/40">
                        <span className="font-display text-primary text-sm w-5 shrink-0 pt-0.5">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm text-foreground">{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/contact?service=business-commerce&message=${encodeURIComponent(
                      `Hi Klentec, I'd like a proposal for ${area.title}.`,
                    )}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
                  >
                    Get a proposal for {area.title} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
        <p className="text-center text-xs text-muted-foreground pt-4">
          Prices are starting professional fees. Government fees, stamp duty and marketplace charges are billed at actuals.
        </p>
      </div>
    </section>

    {/* Starter guide */}
    <section id="starter-guide" className="section-padding gradient-bg-soft scroll-mt-20">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <span className="badge-dreamy mb-4 inline-block">Starter guide</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Tell us what you're starting. <span className="gradient-text italic">We'll map the route.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Answer four questions and get the registrations, filings and store setup that fit your business.
          </p>
        </div>
        <StarterGuide />
      </div>
    </section>

    {/* Journey */}
    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-center text-3xl md:text-4xl font-display font-bold mb-12">
          One team, <span className="gradient-text italic">start to first sale.</span>
        </h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {journey.map((j, i) => (
            <li key={j.step} className="card-dreamy p-6">
              <span className="font-display text-4xl text-primary">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-lg font-display font-bold">{j.step}</p>
              <p className="mt-1 text-sm text-muted-foreground">{j.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          {["One point of contact", "Written proposal before work starts", "Founder-led delivery"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" /> {t}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <BrochureSection
      title="Read the full portfolio"
      subtitle="Every service in detail — download it or forward it to your co-founder."
    />
  </main>
);

export default BusinessCommercePage;
