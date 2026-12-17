import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

const STEP_MS = 4200;

const transactions = [
  { date: "Mar 3", name: "Harbor Studio, project deposit", account: "Checking", amount: 4800, category: "Income" },
  { date: "Mar 6", name: "Northline Co., retainer", account: "Checking", amount: 2400, category: "Income" },
  { date: "Mar 8", name: "Design software subscription", account: "Card", amount: -49, category: "Software" },
  { date: "Mar 12", name: "Memory cards and a lens cloth", account: "Card", amount: -163.5, category: "Supplies" },
  { date: "Mar 18", name: "Jordan Lee, photo editing", account: "Checking", amount: -640, category: "Contractors" },
  { date: "Mar 22", name: "Business internet", account: "Card", amount: -79, category: "Utilities" },
] as const;

const steps = [
  { id: "collect", label: "Collect", detail: "Bank and card activity lands in one list." },
  { id: "categorize", label: "Categorize", detail: "Each line gets a bookkeeping category." },
  { id: "reconcile", label: "Reconcile", detail: "Statement balance and books balance match." },
  { id: "report", label: "Report", detail: "The month closes with a short summary." },
] as const;

function usd(amount: number, signed = false) {
  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (!signed) return `$${formatted}`;
  if (amount > 0) return `+$${formatted}`;
  if (amount < 0) return `−$${formatted}`;
  return `$${formatted}`;
}

export default function MonthEndDemo() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % steps.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  function goTo(next: number) {
    setStep((next + steps.length) % steps.length);
  }

  function onTabsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = event.key === "ArrowRight" ? step + 1 : step - 1;
    const index = (next + steps.length) % steps.length;
    goTo(index);
    tabRefs.current[index]?.focus();
  }

  const panelId = `${baseId}-panel`;

  return (
    <section id="month-end-demo" className="py-20 lg:py-28 bg-stone" aria-labelledby={`${baseId}-title`}>
      <div className="container">
        <span className="section-rule" />
        <h2 id={`${baseId}-title`} className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight mb-3">
          A month, from raw lines to a closed report
        </h2>
        <p className="font-body text-base text-navy/70 leading-relaxed max-w-2xl mb-4">
          Follow one example month for a solo photo business. SteadyBooks is 100% remote, serving clients across the US. This walk-through is bookkeeping only.
        </p>
        <p className="inline-flex font-body text-sm font-semibold text-navy bg-white border border-stone-dark rounded-full px-4 py-2 mb-8">
          Example business. Figures are illustrative.
        </p>

        <div className="bg-white border border-stone-dark rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
            <div
              role="tablist"
              aria-label="Month-end steps"
              className="flex flex-wrap gap-2"
              onKeyDown={onTabsKeyDown}
            >
              {steps.map((item, index) => {
                const selected = index === step;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={panelId}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => goTo(index)}
                    className={`font-body text-sm font-semibold rounded-lg px-3 py-2 transition-colors ${
                      selected ? "bg-navy text-white" : "bg-stone text-navy hover:bg-sage-pale"
                    }`}
                  >
                    {index + 1}. {item.label}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                disabled={reduced}
                aria-pressed={paused || reduced}
                aria-label={reduced ? "Auto-play is off because reduced motion is on" : paused ? "Play month-end steps" : "Pause month-end steps"}
                className="font-body text-sm font-semibold border-2 border-navy text-navy rounded-lg px-4 py-2 hover:bg-stone disabled:opacity-50 disabled:hover:bg-transparent"
              >
                {reduced ? "Paused" : paused ? "Play" : "Pause"}
              </button>
              <button
                type="button"
                onClick={() => goTo(0)}
                aria-label="Replay month-end steps from the start"
                className="font-body text-sm font-semibold bg-sage text-white rounded-lg px-4 py-2 hover:bg-navy"
              >
                Replay
              </button>
            </div>
          </div>

          <p className="font-body text-sm text-navy/70 mb-5" aria-live="polite">
            Step {step + 1} of {steps.length}: {steps[step].label}. {steps[step].detail}
            {reduced ? " Auto-play is off because reduced motion is on." : ""}
          </p>

          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={`${baseId}-tab-${steps[step].id}`}
          >
            {step < 2 && (
              <ul className="divide-y divide-stone-dark border border-stone-dark rounded-xl overflow-hidden">
                {transactions.map((item, index) => (
                  <li
                    key={item.name}
                    className="month-end-row grid grid-cols-1 sm:grid-cols-[5.5rem_1fr_auto] gap-1 sm:gap-4 px-4 py-3 bg-warm-white"
                    style={reduced ? undefined : { animationDelay: `${index * 70}ms` }}
                  >
                    <span className="font-body text-xs font-semibold text-navy/50">{item.date}</span>
                    <span>
                      <span className="block font-body text-sm font-medium text-navy">{item.name}</span>
                      <span className="block font-body text-xs text-navy/60">
                        {item.account}
                        {step === 1 ? ` · ${item.category}` : " · Waiting for a category"}
                      </span>
                    </span>
                    <span className={`font-body text-sm font-semibold sm:text-right ${item.amount < 0 ? "text-navy" : "text-sage"}`}>
                      {usd(item.amount, true)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ReconcileCard
                  title="Business checking"
                  statement={8410}
                  books={8410}
                  note="Opening $1,850.00, plus $7,200.00 in deposits, minus the $640.00 contractor payment."
                />
                <ReconcileCard
                  title="Business card"
                  statement={291.5}
                  books={291.5}
                  note="Opening $0.00. Software, supplies, and internet posted at $291.50."
                />
              </div>
            )}

            {step === 3 && (
              <div className="border border-stone-dark rounded-xl p-5 sm:p-6 bg-warm-white">
                <p className="font-body text-xs font-semibold tracking-wide uppercase text-sage mb-1">March summary</p>
                <h3 className="font-display font-semibold text-2xl text-navy mb-5">Harbor Studio</h3>
                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <SummaryItem label="Revenue" value={usd(7200)} />
                  <SummaryItem label="Expenses" value={usd(931.5)} />
                  <SummaryItem label="Net Profit" value={usd(6268.5)} />
                  <SummaryItem label="Cash" value={usd(8410)} />
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReconcileCard({
  title,
  statement,
  books,
  note,
}: {
  title: string;
  statement: number;
  books: number;
  note: string;
}) {
  const difference = Math.round((statement - books) * 100) / 100;
  return (
    <article className="border border-stone-dark rounded-xl p-5 bg-warm-white">
      <h3 className="font-display font-semibold text-xl text-navy mb-4">{title}</h3>
      <dl className="space-y-2 font-body text-sm text-navy/80">
        <div className="flex justify-between gap-4">
          <dt>Statement balance</dt>
          <dd className="font-semibold text-navy">{usd(statement)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Books balance</dt>
          <dd className="font-semibold text-navy">{usd(books)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-stone-dark pt-2">
          <dt>Difference</dt>
          <dd className="font-semibold text-sage">{usd(difference)}</dd>
        </div>
      </dl>
      <p className="mt-4 inline-flex font-body text-xs font-semibold text-sage bg-sage-pale rounded-full px-3 py-1">
        Reconciled
      </p>
      <p className="mt-3 font-body text-xs text-navy/60 leading-relaxed">{note}</p>
    </article>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-stone-dark rounded-xl px-4 py-3">
      <dt className="font-body text-xs font-semibold text-navy/55">{label}</dt>
      <dd className="font-display font-semibold text-xl text-navy mt-1">{value}</dd>
    </div>
  );
}
