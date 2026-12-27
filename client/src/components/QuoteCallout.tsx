import { ArrowRight } from "lucide-react";
import { CALENDLY_URL } from "@/lib/site";

export const QUOTE_LINE =
  "Get a written quote with a delivery date after a free 30-minute call.";

export default function QuoteCallout({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const textClass = tone === "dark" ? "text-white/85" : "text-navy/80";
  const buttonClass =
    tone === "dark"
      ? "inline-flex items-center justify-center gap-2 min-h-[44px] font-body font-semibold text-sm bg-white text-navy px-7 py-3 rounded-lg hover:bg-stone transition-all shadow-md"
      : "inline-flex items-center justify-center gap-2 min-h-[44px] font-body font-semibold text-sm bg-navy text-white px-7 py-3 rounded-lg hover:bg-navy-dark transition-all shadow-md";

  return (
    <div className="space-y-4">
      <p className={`font-body text-base leading-relaxed ${textClass}`}>{QUOTE_LINE}</p>
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        Book a free 30-minute call
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}
