function usd(amount: number) {
  return `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

const lines = [
  { label: "Revenue", value: usd(7200) },
  { label: "Expenses", value: usd(2991.5) },
  { label: "Profit", value: usd(4208.5) },
  { label: "Cash", value: usd(6050) },
];

export default function SampleMonthlyReport() {
  return (
    <section id="sample-report" className="py-20 lg:py-28 bg-warm-white" aria-labelledby="sample-report-title">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="section-rule" />
            <h2 id="sample-report-title" className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight mb-4">
              A one-page monthly report
            </h2>
            <p className="font-body text-base text-navy/70 leading-relaxed mb-4">
              Each close comes with a short report in plain English: what came in, what went out, what is left in the bank, and the few items still open.
            </p>
            <p className="inline-flex font-body text-sm font-semibold text-navy bg-stone border border-stone-dark rounded-full px-4 py-2">
              Example report. Figures are illustrative.
            </p>
          </div>

          <article className="bg-white border border-stone-dark rounded-2xl shadow-sm p-6 sm:p-8" aria-label="Example monthly bookkeeping report">
            <p className="font-body text-xs font-semibold tracking-wide uppercase text-sage">Monthly bookkeeping report</p>
            <h3 className="font-display font-semibold text-2xl text-navy mt-1">Harbor Studio</h3>
            <p className="font-body text-sm text-navy/60 mb-6">
              March · example month. Profit uses the $100.00 insurance share, adds $100.00 for the camera kit, and leaves the $500.00 owner draw out of expenses.
            </p>
            <dl className="grid grid-cols-2 gap-3 mb-6">
              {lines.map((line) => (
                <div key={line.label} className="rounded-xl bg-stone px-4 py-3">
                  <dt className="font-body text-xs font-semibold text-navy/55">{line.label}</dt>
                  <dd className="font-display font-semibold text-2xl text-navy mt-1">{line.value}</dd>
                </div>
              ))}
            </dl>
            <h4 className="font-body text-sm font-semibold text-navy mb-2">Open items</h4>
            <ul className="space-y-2">
              <li className="font-body text-sm text-navy/75 leading-relaxed bg-sage-pale rounded-xl px-4 py-3">
                Receipt still missing for supplies, {usd(163.5)}.
              </li>
              <li className="font-body text-sm text-navy/75 leading-relaxed bg-sage-pale rounded-xl px-4 py-3">
                Invoice 1048 to Lumen Co., {usd(900)}, not deposited yet.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
