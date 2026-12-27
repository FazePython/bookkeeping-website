import QuoteCallout from "@/components/QuoteCallout";

export const plans = [
  {
    name: "Starter",
    transactions: "Up to 75",
    accounts: "Up to 3",
    reports: "✔",
    yearEnd: "Included",
    review: "",
  },
  {
    name: "Growth",
    transactions: "Up to 200",
    accounts: "Up to 6",
    reports: "✔",
    yearEnd: "Included",
    review: "",
  },
  {
    name: "Plus",
    transactions: "Up to 400",
    accounts: "Up to 10",
    reports: "✔",
    yearEnd: "Included",
    review: "✔",
  },
];

export default function PricingPlans() {
  return (
    <>
      <div className="grid grid-cols-1 md:hidden gap-4 mb-8">
        {plans.map((plan) => (
          <article key={plan.name} className="border border-stone-dark rounded-2xl p-5 bg-white shadow-sm">
            <h3 className="font-display font-semibold text-2xl text-navy">{plan.name}</h3>
            <dl className="mt-4 space-y-2 font-body text-sm text-navy/75">
              <div className="flex justify-between gap-4">
                <dt>Transactions per month</dt>
                <dd className="font-medium text-navy text-right">{plan.transactions}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Bank and credit card accounts</dt>
                <dd className="font-medium text-navy text-right">{plan.accounts}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Monthly reconciliation and reports</dt>
                <dd>{plan.reports}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Year-end package</dt>
                <dd>{plan.yearEnd}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Monthly review call</dt>
                <dd>{plan.review || "—"}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="hidden md:block overflow-x-auto mb-8">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-stone-dark">
              <th className="py-3 pr-4 font-body text-sm font-medium text-navy/50" scope="col">
                <span className="sr-only">Feature</span>
              </th>
              {plans.map((plan) => (
                <th key={plan.name} scope="col" className="py-3 px-4 font-display text-xl text-navy">
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-body text-sm text-navy/80">
            <tr className="border-b border-stone-dark">
              <th scope="row" className="py-3 pr-4 font-medium text-navy text-left">Transactions per month</th>
              {plans.map((plan) => (
                <td key={plan.name} className="py-3 px-4">{plan.transactions}</td>
              ))}
            </tr>
            <tr className="border-b border-stone-dark">
              <th scope="row" className="py-3 pr-4 font-medium text-navy text-left">Bank and credit card accounts</th>
              {plans.map((plan) => (
                <td key={plan.name} className="py-3 px-4">{plan.accounts}</td>
              ))}
            </tr>
            <tr className="border-b border-stone-dark">
              <th scope="row" className="py-3 pr-4 font-medium text-navy text-left">Monthly reconciliation and reports</th>
              {plans.map((plan) => (
                <td key={plan.name} className="py-3 px-4">{plan.reports}</td>
              ))}
            </tr>
            <tr className="border-b border-stone-dark">
              <th scope="row" className="py-3 pr-4 font-medium text-navy text-left">Year-end package</th>
              {plans.map((plan) => (
                <td key={plan.name} className="py-3 px-4">{plan.yearEnd}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="py-3 pr-4 font-medium text-navy text-left">Monthly review call</th>
              {plans.map((plan) => (
                <td key={plan.name} className="py-3 px-4">
                  {plan.review || <span className="sr-only">Not included</span>}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <QuoteCallout />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-14">
        <div>
          <h3 className="font-display font-semibold text-2xl text-navy mb-4">One-time projects</h3>
          <ul className="space-y-3 font-body text-sm text-navy/75 leading-relaxed">
            <li>Catch-up bookkeeping for months that are behind</li>
            <li>Cleanup, for books that exist but are messy or wrong</li>
            <li>QuickBooks Online setup, on its own or with a monthly plan</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-semibold text-2xl text-navy mb-4">Add-ons</h3>
          <ul className="space-y-3 font-body text-sm text-navy/75 leading-relaxed">
            <li>Payroll support</li>
            <li>1099 preparation</li>
            <li>Year-end package for clients not on a monthly plan</li>
            <li>Hourly work for anything outside a plan</li>
          </ul>
        </div>
      </div>
      <p className="mt-8 font-body text-sm text-navy/70 italic leading-relaxed max-w-3xl">
        Not sure which plan fits? We'll figure it out together on a free consult. If your volume grows past your plan's limits, we'll talk before anything changes. There are no surprise charges.
      </p>
    </>
  );
}
