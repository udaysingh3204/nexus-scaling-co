import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { formatINR, getArea, WHATSAPP_NUMBER, type AreaId } from "@/data/businessCommerce";

type Answers = {
  starting?: "service" | "product" | "dropshipping" | "registered";
  founders?: "solo" | "cofounders" | "family";
  channel?: "website" | "marketplaces" | "both" | "offline";
  priority?: "fast" | "protect" | "budget";
};

type Question = {
  key: keyof Answers;
  title: string;
  options: { value: string; label: string; hint: string }[];
};

const questions: Question[] = [
  {
    key: "starting",
    title: "What are you starting?",
    options: [
      { value: "service", label: "A service business", hint: "Agency, consultancy, clinic, studio" },
      { value: "product", label: "A product brand", hint: "Selling products you make or source" },
      { value: "dropshipping", label: "A dropshipping store", hint: "Sell online without holding stock" },
      { value: "registered", label: "Already registered", hint: "I just need to start selling online" },
    ],
  },
  {
    key: "founders",
    title: "Who is starting it?",
    options: [
      { value: "solo", label: "Just me", hint: "One founder" },
      { value: "cofounders", label: "Me and co-founders", hint: "Two or more partners" },
      { value: "family", label: "A family business", hint: "Partners who already know each other" },
    ],
  },
  {
    key: "channel",
    title: "Where will you sell?",
    options: [
      { value: "website", label: "My own website", hint: "Shopify, WooCommerce or custom" },
      { value: "marketplaces", label: "Marketplaces", hint: "Amazon, Flipkart, Meesho, Myntra" },
      { value: "both", label: "Both", hint: "Own store plus marketplaces" },
      { value: "offline", label: "Mostly offline for now", hint: "I need a credible online presence" },
    ],
  },
  {
    key: "priority",
    title: "What matters most right now?",
    options: [
      { value: "fast", label: "Launching fast", hint: "Get live in days" },
      { value: "protect", label: "Protecting the brand", hint: "Trademark and contracts first" },
      { value: "budget", label: "Keeping costs low", hint: "Essentials only, add the rest later" },
    ],
  },
];

type Recommendation = { area: AreaId; detail: string };

const recommend = (a: Required<Answers>): Recommendation[] => {
  const recs: Recommendation[] = [];
  const sellsOnline = a.channel !== "offline";
  const sellsGoods = a.starting === "product" || a.starting === "dropshipping";

  if (a.starting !== "registered") {
    const structure =
      a.founders === "solo"
        ? a.priority === "budget"
          ? "Sole Proprietorship with MSME / Udyam registration — the lowest-cost way to start legally"
          : "One Person Company (OPC) — limited liability without needing a partner"
        : a.founders === "cofounders"
          ? "Private Limited Company — clean equity split and ready for investors"
          : "LLP — shared ownership with limited liability and lighter compliance";
    recs.push({ area: "registration", detail: structure });
  }

  if (sellsGoods || a.channel === "marketplaces" || a.channel === "both") {
    recs.push({
      area: "gst",
      detail: "GST registration is usually needed to sell goods online and on marketplaces, plus returns on schedule",
    });
  } else if (a.priority !== "budget") {
    recs.push({
      area: "gst",
      detail: "GST registration and billing setup, so you can invoice larger clients from day one",
    });
  }

  if (a.priority === "protect" || a.starting === "product") {
    recs.push({ area: "legal", detail: "Trademark your brand name and add the legal pages payment gateways ask for" });
  } else if (sellsOnline) {
    recs.push({ area: "legal", detail: "Privacy Policy and Terms of Use — payment gateways ask for these before approval" });
  }

  if (a.starting === "dropshipping") {
    recs.push({ area: "dropshipping", detail: "A done-for-you store with researched products and suppliers connected" });
  } else if (sellsGoods || a.starting === "registered") {
    if (a.channel === "marketplaces") {
      recs.push({ area: "ecommerce", detail: "Marketplace onboarding with listings written to sell" });
    } else if (a.priority === "budget" || a.priority === "fast") {
      recs.push({ area: "templates", detail: "A premium Shopify or WooCommerce theme installed and branded for you" });
    } else {
      recs.push({
        area: "ecommerce",
        detail: a.channel === "both" ? "Your own store and marketplaces set up as one operation" : "A complete store with payments and shipping working on day one",
      });
    }
  } else {
    recs.push({ area: "templates", detail: "A business website template customised to your brand and live in days" });
  }

  return recs;
};

const StarterGuide = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const done = step >= questions.length;

  const recs = useMemo(
    () => (done ? recommend(answers as Required<Answers>) : []),
    [done, answers],
  );
  const total = recs.reduce((sum, r) => sum + getArea(r.area).startingPrice, 0);

  const summary = useMemo(() => {
    if (!done) return "";
    const lines = recs.map((r) => `• ${getArea(r.area).title}: ${r.detail}`);
    const picked = questions
      .map((q) => q.options.find((o) => o.value === answers[q.key])?.label)
      .filter(Boolean)
      .join(" / ");
    return `Hi Klentec, I used your starter guide (${picked}). Recommended setup:\n${lines.join("\n")}\nEstimated from ${formatINR(total)}. Can we talk?`;
  }, [done, recs, answers, total]);

  const choose = (key: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <div className="card-dreamy p-6 sm:p-10">
      {!done && (
        <div className="flex items-center justify-between mb-8">
          <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
            Question {step + 1} of {questions.length}
          </span>
          <div className="flex gap-1.5" aria-hidden="true">
            {questions.map((q, i) => (
              <span
                key={q.key}
                className={`h-1.5 w-8 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={questions[step].key}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold mb-6">{questions[step].title}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {questions[step].options.map((o) => {
                const selected = answers[questions[step].key] === o.value;
                return (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => choose(questions[step].key, o.value)}
                    className={`text-left rounded-2xl border p-4 transition-all hover:border-primary/60 hover:bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      selected ? "border-primary bg-primary/10" : "border-border/60 bg-background/40"
                    }`}
                  >
                    <span className="block font-semibold text-foreground">{o.label}</span>
                    <span className="block text-sm text-muted-foreground mt-1">{o.hint}</span>
                  </button>
                );
              })}
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">Your recommended setup</span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold mt-2 mb-6">
              Here's the fastest route to your <span className="gradient-text italic">first sale.</span>
            </h3>

            <ol className="space-y-3">
              {recs.map((r, i) => {
                const area = getArea(r.area);
                const Icon = area.icon;
                return (
                  <li key={r.area} className="flex gap-4 rounded-2xl border border-border/60 bg-background/40 p-4">
                    <div className="icon-dreamy shrink-0 hidden sm:flex">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-semibold text-foreground">
                          <span className="text-primary mr-2">{i + 1}.</span>
                          {area.title}
                        </p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">
                          from <span className="font-semibold text-foreground">{formatINR(area.startingPrice)}</span>
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{r.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-primary/10 border border-primary/30 px-5 py-4">
              <span className="text-sm text-muted-foreground">Estimated starting investment</span>
              <span className="text-2xl font-display font-bold text-foreground">from {formatINR(total)}</span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Professional fees. Government fees and stamp duty are charged at actuals. Bundles of two or more services get
              a discount, confirmed in your written proposal.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dreamy inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Send this plan on WhatsApp
              </a>
              <Link
                to={`/contact?service=business-commerce&message=${encodeURIComponent(summary)}`}
                className="btn-ghost inline-flex items-center justify-center gap-2"
              >
                Book a call <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors sm:ml-auto"
              >
                <RotateCcw className="w-4 h-4" /> Start over
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!done && (
        <p className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
          <Check className="w-3.5 h-3.5 text-primary" /> Four questions, no sign-up. You get a plan, not a sales pitch.
        </p>
      )}
    </div>
  );
};

export default StarterGuide;
