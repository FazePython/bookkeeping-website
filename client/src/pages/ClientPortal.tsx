import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import ConsultLink from "@/components/ConsultLink";
import PortalPreview from "@/components/PortalPreview";
import { ROUTE_SEO } from "@/lib/site";

const seo = ROUTE_SEO.find((route) => route.path === "/client-portal")!;

const features = [
  {
    title: "Plain-English cash & profit summary",
    body: "A clear monthly read on where cash went and how profit moved, without jargon.",
  },
  {
    title: "Monthly binder",
    body: "Organized financial statements plus depreciation and loan schedules in one place, tax-preparer-ready.",
  },
  {
    title: "Quick 30-second bookkeeper Q&A",
    body: "Fast back-and-forth on monthly questions without digging through long email threads.",
  },
  {
    title: "Receipt & document uploads",
    body: "Drop in receipts, statements, and loan docs anytime so nothing gets lost at year-end.",
  },
  {
    title: "Year-end financial Wrapped",
    body: "A clean annual snapshot of your year in numbers once December closes.",
  },
];

const cta =
  "inline-flex items-center justify-center gap-2 min-h-[44px] font-body font-semibold text-sm bg-navy text-white px-7 py-3 rounded-lg hover:bg-navy-dark transition-all shadow-md";
const secondaryCta =
  "inline-flex items-center justify-center gap-2 min-h-[44px] font-body font-semibold text-sm border-2 border-navy text-navy px-7 py-3 rounded-lg hover:bg-stone transition-all";
const portalSignIn = "https://steadybooks-live.vercel.app";

export default function ClientPortal() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Seo title={seo.title} description={seo.description} path={seo.path} />
      <Navbar />
      <section className="pt-32 pb-16 bg-stone">
        <div className="container max-w-3xl">
          <span className="section-rule" />
          <p className="inline-flex items-center gap-2 bg-sage-pale text-sage font-body text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-sage inline-block" />
            Client access
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-navy leading-tight mb-5">
            The SteadyBooks Client Portal
          </h1>
          <p className="font-body text-lg text-navy/70 leading-relaxed">
            A private place for monthly bookkeeping, built for SteadyBooks clients. Sign in to view your books, or book a free consult to see how it works.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={portalSignIn}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cta} w-full sm:w-auto`}
            >
              Client Sign In
              <ArrowRight className="w-4 h-4" />
            </a>
            <ConsultLink className={`${secondaryCta} w-full sm:w-auto`}>
              Book a free 30-minute consultation
            </ConsultLink>
          </div>
        </div>
      </section>

      <PortalPreview />

      <section className="py-16 lg:py-24">
        <div className="container">
          <h2 className="font-display font-bold text-3xl text-navy leading-tight mb-8">
            What clients get each month
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => (
              <li key={feature.title} className="bg-white border border-stone-dark rounded-xl p-6 shadow-sm h-full">
                <h3 className="font-display font-semibold text-xl text-navy mb-2">{feature.title}</h3>
                <p className="font-body text-sm text-navy/70 leading-relaxed">{feature.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <ConsultLink className={`${cta} w-full sm:w-auto`}>
              Book a free 30-minute consultation
              <ArrowRight className="w-4 h-4" />
            </ConsultLink>
            <a
              href={portalSignIn}
              target="_blank"
              rel="noopener noreferrer"
              className={`${secondaryCta} w-full sm:w-auto`}
            >
              Client Sign In
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
