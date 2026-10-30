import { motion } from "framer-motion";
import { Download, Eye } from "lucide-react";

export const brochures = [
  {
    title: "The Klentec Magazine",
    description: "Who we are, how we work, and all 14 disciplines — from brand and growth to engineering.",
    file: "/klentec-magazine.pdf",
    cover: "/brochures/klentec-magazine-cover.jpg",
    meta: "12 pages · PDF · 2.8 MB",
    portrait: true,
  },
  {
    title: "Business & Commerce Portfolio",
    description: "Company registration, GST, legal, e-commerce, dropshipping and website templates.",
    file: "/klentec-business-commerce-portfolio.pdf",
    cover: "/brochures/klentec-business-commerce-portfolio-cover.jpg",
    meta: "9 pages · PDF · 1.3 MB",
    portrait: false,
  },
];

interface BrochureSectionProps {
  title?: string;
  subtitle?: string;
}

const BrochureSection = ({
  title = "Take Klentec with you",
  subtitle = "Our brochures, ready to read, download or forward to your team.",
}: BrochureSectionProps) => (
  <section className="section-padding" id="brochures">
    <div className="container mx-auto max-w-5xl">
      <div className="text-center mb-12">
        <span className="badge-dreamy mb-4 inline-block">Brochures</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold">{title}</h2>
        <p className="mt-4 text-muted-foreground">{subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {brochures.map((b, i) => (
          <motion.article
            key={b.file}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card-dreamy p-5 sm:p-6 flex flex-col"
          >
            <a
              href={b.file}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl overflow-hidden border border-border/50 bg-background aspect-[4/3] group"
              aria-label={`Open ${b.title}`}
            >
              <img
                src={b.cover}
                alt={`Cover of ${b.title}`}
                loading="lazy"
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  b.portrait ? "object-cover object-top" : "object-cover"
                }`}
              />
            </a>
            <div className="mt-5 flex-1">
              <h3 className="text-xl font-display font-bold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.description}</p>
              <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground/80">{b.meta}</p>
            </div>
            <div className="mt-5 flex gap-3">
              <a
                href={b.file}
                download
                className="btn-dreamy inline-flex flex-1 items-center justify-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" /> Download
              </a>
              <a
                href={b.file}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex flex-1 items-center justify-center gap-2 text-sm"
              >
                <Eye className="w-4 h-4" /> View
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BrochureSection;
