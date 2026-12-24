import { useState } from "react";

type Screen = "home" | "binder" | "messages";

const screens: { id: Screen; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "binder", label: "Binder" },
  { id: "messages", label: "Messages" },
];

const binderItems = [
  { title: "Questions for you", detail: "2 quick questions", tone: "amber" },
  { title: "Financial statements", detail: "Profit and loss, balance sheet, cash flow", tone: "sage" },
  { title: "Bank accounts", detail: "2 accounts reconciled", tone: "sage" },
  { title: "Credit cards", detail: "1 account reconciled", tone: "sage" },
  { title: "Vehicles & depreciation", detail: "Monthly book schedule", tone: "sage" },
  { title: "Loan schedules", detail: "Balances & payoff tracking", tone: "sage" },
];

const months = [
  { label: "J", height: 42, active: false },
  { label: "F", height: 58, active: false },
  { label: "M", height: 78, active: true },
  { label: "A", height: 28, active: false },
  { label: "M", height: 22, active: false },
  { label: "J", height: 18, active: false },
];

export default function PortalPreview() {
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <section className="py-16 lg:py-20 bg-warm-white" aria-labelledby="portal-preview-title">
      <div className="container">
        <span className="section-rule" />
        <h2 id="portal-preview-title" className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight mb-3">
          A look inside the portal
        </h2>
        <p className="inline-flex font-body text-sm font-medium text-navy/60 bg-stone border border-stone-dark rounded-full px-4 py-2 mb-8">
          Example preview. Figures are illustrative.
        </p>

        <div className="lg:hidden mb-6 grid grid-cols-3 gap-2" role="tablist" aria-label="Portal screens">
          {screens.map((item) => {
            const selected = item.id === screen;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setScreen(item.id)}
                className={`min-h-[44px] rounded-xl px-3 font-body text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                  selected ? "bg-[#2F5D46] text-white" : "bg-white text-navy border border-stone-dark"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="lg:hidden flex justify-center">
          <PhoneFrame screen={screen} onScreenChange={setScreen} interactive />
        </div>

        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {screens.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-3">
              <PhoneFrame screen={item.id} />
              <p className="font-body text-sm font-semibold text-navy">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhoneFrame({
  screen,
  onScreenChange,
  interactive = false,
}: {
  screen: Screen;
  onScreenChange?: (screen: Screen) => void;
  interactive?: boolean;
}) {
  return (
    <div className="w-full max-w-[300px] rounded-[2rem] border-[6px] border-navy bg-navy p-1.5 shadow-lg">
      <div className="rounded-[1.45rem] bg-[#FAF9F6] overflow-hidden flex flex-col min-h-[560px]">
        <div className="flex-1 px-3 pt-4 pb-3">
          {screen === "home" && <HomeScreen />}
          {screen === "binder" && <BinderScreen />}
          {screen === "messages" && <MessagesScreen />}
        </div>
        <div className="grid grid-cols-3 border-t border-stone-dark bg-white">
          {screens.map((item) => {
            const active = item.id === screen;
            const className = `min-h-[44px] font-body text-xs font-semibold ${
              active ? "text-[#2F5D46]" : "text-navy/45"
            }`;
            if (!interactive) {
              return (
                <div key={item.id} className={`${className} flex items-center justify-center`}>
                  {item.label}
                </div>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onScreenChange?.(item.id)}
                className={className}
                aria-pressed={active}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="space-y-2.5">
      <p className="font-body text-[11px] font-semibold text-navy/50">Sample client · March 2026</p>
      <p className="font-display text-2xl text-navy leading-none">Hi, Alex</p>
      <div className="rounded-2xl bg-[#2F5D46] text-white px-3 py-3">
        <p className="font-body text-[10px] font-semibold tracking-wide">MARCH IN ONE SENTENCE</p>
        <p className="font-body text-sm font-semibold mt-1">Your March books are ready.</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
          <p className="font-body text-[11px] text-navy/55">Cash</p>
          <p className="font-display text-xl text-navy">$6,050</p>
          <p className="font-body text-[11px] text-[#3B6E52]">+$840 vs last month</p>
        </div>
        <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
          <p className="font-body text-[11px] text-navy/55">Profit</p>
          <p className="font-display text-xl text-navy">$4,209</p>
          <p className="font-body text-[11px] text-[#3B6E52]">+14% vs last month</p>
        </div>
      </div>
      <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
        <p className="font-body text-[11px] text-navy/55">Customers owe you</p>
        <p className="font-display text-xl text-navy">$1,850</p>
      </div>
      <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="font-body text-xs font-semibold text-navy">2026 by month</p>
          <div className="flex gap-1">
            <span className="rounded-full bg-[#2F5D46] text-white px-2 py-0.5 font-body text-[10px] font-semibold">Sales</span>
            <span className="rounded-full bg-stone text-navy/70 px-2 py-0.5 font-body text-[10px] font-semibold">Profit</span>
            <span className="rounded-full bg-stone text-navy/70 px-2 py-0.5 font-body text-[10px] font-semibold">Cash</span>
          </div>
        </div>
        <p className="font-body text-sm font-semibold text-navy mb-2">$7,200 in March</p>
        <div className="flex items-end gap-1.5 h-20">
          {months.map((month, index) => (
            <div key={`${month.label}-${index}`} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-md ${month.active ? "bg-[#2F5D46]" : "bg-[#3B6E52]/35"}`}
                style={{ height: `${month.height}%` }}
              />
              <span className="font-body text-[10px] text-navy/50">{month.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BinderScreen() {
  return (
    <div>
      <p className="font-display text-2xl text-navy leading-tight">March 2026 binder</p>
      <p className="font-body text-xs text-navy/60 mt-1 mb-3">1 needs you. Everything else is done.</p>
      <ul className="space-y-2">
        {binderItems.map((item) => (
          <li key={item.title} className="flex items-center gap-2.5 rounded-2xl bg-white border border-stone-dark px-2.5 py-2">
            <span
              className={`h-8 w-8 shrink-0 rounded-xl ${item.tone === "amber" ? "bg-amber-100" : "bg-[#2F5D46]/10"}`}
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block font-body text-xs font-semibold text-navy">{item.title}</span>
              <span className="block font-body text-[11px] text-navy/60">{item.detail}</span>
            </span>
            {item.tone === "amber" && (
              <span className="ml-auto rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 font-body text-[10px] font-semibold">
                2
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MessagesScreen() {
  return (
    <div className="space-y-2.5">
      <div>
        <p className="font-display text-2xl text-navy leading-tight">Messages</p>
        <p className="font-body text-xs text-navy/60 mt-1">2 quick questions · about 30 seconds</p>
      </div>
      <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
        <p className="font-body text-[11px] font-semibold text-[#2F5D46]">SteadyBooks · your bookkeeper</p>
        <p className="font-body text-sm text-navy mt-1">Did you buy any new equipment this month?</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-stone-dark px-2.5 py-1 font-body text-[11px] font-semibold text-navy">Yes</span>
          <span className="rounded-full bg-[#2F5D46] px-2.5 py-1 font-body text-[11px] font-semibold text-white">No</span>
          <span className="rounded-full border border-stone-dark px-2.5 py-1 font-body text-[11px] font-semibold text-navy">Not sure</span>
        </div>
        <p className="mt-2 rounded-xl bg-[#FAF9F6] border border-stone-dark px-2.5 py-2 font-body text-[11px] text-navy/45">
          Or type an answer
        </p>
      </div>
      <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
        <p className="font-body text-sm text-navy">What was the $480 charge on 3/14?</p>
        <p className="mt-2 inline-flex rounded-full bg-[#2F5D46]/10 px-2.5 py-1 font-body text-[11px] font-semibold text-[#2F5D46]">
          Got it — we'll update your books.
        </p>
      </div>
      <div className="rounded-2xl bg-white border border-stone-dark px-3 py-2.5">
        <p className="font-body text-xs font-semibold text-navy">Ask your bookkeeper</p>
        <p className="font-body text-[11px] text-navy/60 mt-1">Anything about your books. We'll email you when there's a reply.</p>
      </div>
    </div>
  );
}
