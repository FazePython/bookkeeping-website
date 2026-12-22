import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";

const STEP_MS = 4200;

const transactions = [
  { date: "Mar 3", name: "Harbor Studio, project deposit", account: "Checking", amount: 4800, category: "Income" },
  { date: "Mar 6", name: "Northline Co., retainer", account: "Checking", amount: 2400, category: "Income" },
  { date: "Mar 8", name: "Design software subscription", account: "Card", amount: -49, category: "Software" },
  { date: "Mar 12", name: "Memory cards and a lens cloth", account: "Card", amount: -163.5, category: "Supplies" },
  { date: "Mar 18", name: "Jordan Lee, photo editing", account: "Checking", amount: -640, category: "Contractors" },
  { date: "Mar 22", name: "Business internet", account: "Card", amount: -79, category: "Utilities" },
  { date: "Mar 25", name: "Payroll transfer", account: "Checking", amount: -1860, category: "Payroll, lump sum" },
  { date: "Mar 27", name: "Annual business insurance", account: "Card", amount: -1200, category: "Insurance, full year" },
  { date: "Mar 28", name: "Transfer to the owner", account: "Checking", amount: -500, category: "Expense, to review" },
] as const;

const steps = [
  { id: "collect", label: "Collect", detail: "Bank and card activity lands in one list." },
  { id: "categorize", label: "Categorize", detail: "Each line gets a bookkeeping category." },
  { id: "reconcile", label: "Reconcile", detail: "Statement balance and books balance match." },
  { id: "adjust", label: "Adjust & Close", detail: "Four closing entries make this month's profit accurate." },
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
          Follow one example month for a solo photo business. Based in Dallas, TX — 100% remote, serving clients across the US. This walk-through is bookkeeping only.
        </p>
        <p className="inline-flex font-body text-sm font-semibold text-navy bg-white border border-stone-dark rounded-full px-4 py-2 mb-8">
          Example business. Figures are illustrative.
        </p>

        <div className="bg-white border border-stone-dark rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8">
          <div className="mb-6">
            <div className="mb-3 flex gap-2 md:justify-end">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                disabled={reduced}
                aria-pressed={paused || reduced}
                aria-label={reduced ? "Auto-play is off because reduced motion is on" : paused ? "Play month-end steps" : "Pause month-end steps"}
                className="min-h-[44px] flex-1 md:flex-none font-body text-sm font-semibold border-2 border-navy text-navy rounded-xl px-5 hover:bg-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 disabled:opacity-50 disabled:hover:bg-transparent"
              >
                {reduced ? "Paused" : paused ? "Play" : "Pause"}
              </button>
              <button
                type="button"
                onClick={() => goTo(0)}
                aria-label="Replay month-end steps from the start"
                className="min-h-[44px] flex-1 md:flex-none font-body text-sm font-semibold bg-sage text-white rounded-xl px-5 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                Replay
              </button>
            </div>
            <div
              role="tablist"
              aria-label="Month-end steps"
              className="grid grid-cols-2 gap-2 md:grid-cols-5 md:gap-2.5"
              onKeyDown={onTabsKeyDown}
            >
              {steps.map((item, index) => {
                const selected = index === step;
                const completed = index < step;
                const stateClass = selected
                  ? "bg-navy text-white shadow-md ring-2 ring-navy/25"
                  : completed
                    ? "bg-white text-navy border-2 border-sage hover:bg-sage-pale"
                    : "bg-white text-navy border border-stone-dark hover:border-navy/40 hover:bg-stone";
                const badgeClass = selected
                  ? "bg-white text-navy"
                  : completed
                    ? "bg-sage text-white"
                    : "bg-stone text-navy";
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
                    aria-label={`${index + 1}. ${item.label}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => goTo(index)}
                    className={`min-h-[44px] w-full inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-left font-body text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${stateClass} ${
                      index === steps.length - 1 ? "col-span-2 md:col-span-1" : ""
                    }`}
                  >
                    <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${badgeClass}`}>
                      {completed ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                    </span>
                    <span className="leading-tight">{item.label}</span>
                  </button>
                );
              })}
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
                  statement={6050}
                  books={6050}
                  note="Opening $1,850.00, plus $7,200.00 in deposits, minus the $640.00 contractor payment, the $1,860.00 payroll transfer, and the $500.00 owner transfer."
                />
                <ReconcileCard
                  title="Business card"
                  statement={1491.5}
                  books={1491.5}
                  note="Opening $0.00. Software, supplies, internet, and the $1,200.00 annual insurance bill posted at $1,491.50."
                />
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <AdjustCard
                  title="Payroll entry"
                  body="The $1,860.00 payroll transfer is split into gross wages of $1,700.00 and employer payroll taxes of $160.00. The total stays $1,860.00, so this split does not change profit."
                />
                <AdjustCard
                  title="Prepaid"
                  body="The $1,200.00 annual insurance bill is one card charge. This month keeps $100.00. The other $1,100.00 is prepaid for the rest of the year, so this month's expenses fall by $1,100.00."
                />
                <AdjustCard
                  title="Journal entry"
                  body="The $500.00 transfer to the owner was first tagged as an expense. It is reclassified as an owner draw. It leaves expenses, profit rises by $500.00, and cash does not change."
                />
                <AdjustCard
                  title="Depreciation & amortization"
                  body="Record this month's book entry for the $3,600.00 camera kit: $100.00 a month on a 3-year schedule, plus any amortized licenses. Expenses rise by $100.00 and cash does not change. Fixed assets stay organized, and the books stay tax-preparer-ready."
                />
                <p className="lg:col-span-2 font-body text-sm text-navy/75 leading-relaxed bg-sage-pale rounded-xl px-4 py-3">
                  After these entries, March expenses are $2,991.50 and net profit is $4,208.50. Cash stays $6,050.00, the reconciled checking balance.
                </p>
              </div>
            )}

            {step === 4 && (
              <div className="border border-stone-dark rounded-xl p-5 sm:p-6 bg-warm-white">
                <p className="font-body text-xs font-semibold tracking-wide uppercase text-sage mb-1">March summary</p>
                <h3 className="font-display font-semibold text-2xl text-navy mb-5">Harbor Studio</h3>
                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <SummaryItem label="Revenue" value={usd(7200)} />
                  <SummaryItem label="Expenses" value={usd(2991.5)} />
                  <SummaryItem label="Net Profit" value={usd(4208.5)} />
                  <SummaryItem label="Cash" value={usd(6050)} />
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

function AdjustCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="border border-stone-dark rounded-xl p-5 bg-warm-white">
      <h3 className="font-display font-semibold text-xl text-navy mb-2">{title}</h3>
      <p className="font-body text-sm text-navy/75 leading-relaxed">{body}</p>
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
