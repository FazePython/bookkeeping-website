import { CALENDLY_URL } from "@/lib/site";

const steps = [
  {
    title: "Free 30-minute call",
    body: "We look at where the books stand and whether you need a catch-up, a monthly close, or both.",
    href: CALENDLY_URL,
    linkLabel: "Book the free 30-minute call",
  },
  {
    title: "Onboarding",
    body: "Connect bank feeds, set up QuickBooks Online, and sign the engagement letter by e-signature.",
  },
  {
    title: "Monthly close",
    body: "Every month your books are closed and reconciled, delivered with a short, plain-English report.",
  },
];

const niches = [
  {
    title: "Photographers and designers",
    body: "Deposits, 1099 income, gear purchases.",
  },
  {
    title: "Contractors and trades",
    body: "Job costs, materials, subcontractor 1099s.",
  },
  {
    title: "New LLCs",
    body: "Setting up books right from day one.",
  },
  {
    title: "Freelancers and solo owners",
    body: "Catch-up and tax-ready books by Feb 15.",
  },
];

const tools = [
  {
    name: "QuickBooks Online",
    benefit: "Transactions, categories, and reconciliations stay in the books you already own.",
  },
  {
    name: "E-signatures",
    benefit: "The engagement letter is signed online, with no printing and no scanning.",
  },
  {
    name: "Secure document sharing",
    benefit: "Statements and receipts move through a private share, not an open inbox thread.",
  },
];

export function ProcessSteps() {
  return (
    <section id="from-first-call" className="py-20 lg:py-28 bg-warm-white" aria-labelledby="from-first-call-title">
      <div className="container">
        <span className="section-rule" />
        <h2 id="from-first-call-title" className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight mb-10">
          From first call to monthly books
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-white border border-stone-dark rounded-xl p-6 shadow-sm h-full">
              <p className="font-body text-xs font-semibold text-sage mb-3">Step {index + 1}</p>
              <h3 className="font-display font-semibold text-2xl text-navy mb-3">{step.title}</h3>
              <p className="font-body text-sm text-navy/70 leading-relaxed">{step.body}</p>
              {step.href && (
                <a
                  href={step.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex mt-4 font-body text-sm font-semibold text-navy underline decoration-gold underline-offset-4"
                >
                  {step.linkLabel}
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhoIHelp() {
  return (
    <section id="who-i-help" className="py-20 lg:py-28 bg-stone" aria-labelledby="who-i-help-title">
      <div className="container">
        <span className="section-rule" />
        <h2 id="who-i-help-title" className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight mb-4">
          Who I help
        </h2>
        <p className="font-body text-base text-navy/70 leading-relaxed max-w-2xl mb-10">
          SteadyBooks is 100% remote, serving clients across the US.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {niches.map((niche) => (
            <li key={niche.title} className="bg-white border border-stone-dark rounded-xl p-6 shadow-sm">
              <h3 className="font-display font-semibold text-xl text-navy mb-2">{niche.title}</h3>
              <p className="font-body text-sm text-navy/75 leading-relaxed">{niche.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ToolsStrip() {
  return (
    <section id="tools" className="py-16 lg:py-20 bg-navy" aria-labelledby="tools-title">
      <div className="container">
        <h2 id="tools-title" className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-8">
          The tools I actually use
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <li key={tool.name} className="bg-white/5 border border-white/10 rounded-xl px-5 py-5">
              <h3 className="font-display font-semibold text-xl text-white mb-2">{tool.name}</h3>
              <p className="font-body text-sm text-white/75 leading-relaxed">{tool.benefit}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
