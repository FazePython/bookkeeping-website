import { Award, Briefcase, GraduationCap } from "lucide-react";

const credentials = [
  { icon: GraduationCap, label: "Bachelor's degree in Accounting" },
  { icon: Briefcase, label: "4+ years of hands-on bookkeeping experience" },
  { icon: Award, label: "QuickBooks Certified ProAdvisor" },
];

export default function AboutCredentials() {
  return (
    <ul className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Credentials">
      {credentials.map((item) => (
        <li
          key={item.label}
          className="flex items-start gap-3 rounded-xl border border-stone-dark bg-white px-4 py-3.5 shadow-sm"
        >
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sage-pale text-sage">
            <item.icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-body text-sm font-semibold leading-snug text-navy">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
