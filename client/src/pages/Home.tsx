import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  FileText,
  RefreshCw,
  Settings,
  Users,
} from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Seo from "@/components/Seo";
import ConsultLink from "@/components/ConsultLink";
import MonthEndDemo from "@/components/MonthEndDemo";
import SampleMonthlyReport from "@/components/SampleMonthlyReport";
import CredentialBadges from "@/components/CredentialBadges";
import AboutCredentials from "@/components/AboutCredentials";
import PricingPlans from "@/components/PricingPlans";
import QuoteCallout from "@/components/QuoteCallout";
import { ProcessSteps, ToolsStrip, WhoIHelp } from "@/components/HomeStorySections";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site";

const HERO_IMG = "/images/hero-workspace.svg";

const facts = [
  "QuickBooks Certified ProAdvisor",
  "100% remote",
  "Any US state",
];

const services = [
  {
    icon: CalendarCheck,
    title: "Monthly bookkeeping",
    body: "I categorize your transactions and reconcile your bank and credit card accounts every month.",
  },
  {
    icon: RefreshCw,
    title: "Catch-up and cleanup",
    body: "I get books that are months behind, or set up wrong, back on track.",
  },
  {
    icon: BarChart3,
    title: "Monthly financial reports",
    body: "You'll know what you earned, what you spent, and where you stand.",
  },
  {
    icon: Settings,
    title: "QuickBooks Online setup and support",
    body: "I set up your QuickBooks the right way from day one.",
  },
  {
    icon: FileText,
    title: "Tax-preparer-ready books",
    body: "Your records are organized and ready to hand to your tax preparer.",
  },
  {
    icon: Users,
    title: "Payroll support and 1099 preparation",
    body: "I take care of the paperwork side so you don't have to.",
  },
];

const primaryCta =
  "inline-flex items-center justify-center gap-2 font-body font-semibold text-sm bg-navy text-white px-7 py-4 rounded-lg hover:bg-navy-dark transition-all shadow-md hover:shadow-lg";
const secondaryCta =
  "inline-flex items-center justify-center gap-2 font-body font-semibold text-sm border-2 border-navy text-navy px-7 py-4 rounded-lg hover:bg-stone transition-all";
const lightCta =
  "inline-flex items-center justify-center gap-2 font-body font-semibold text-sm bg-white text-navy px-7 py-4 rounded-lg hover:bg-stone transition-all shadow-md";

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Seo title={HOME_TITLE} description={HOME_DESCRIPTION} path="/" />
      <Navbar />

      <section className="pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="inline-flex items-center gap-2 bg-sage-pale text-sage font-body text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-sage inline-block" />
                QuickBooks Certified ProAdvisor
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-navy leading-tight mb-6">
                Behind on your books? Get Tax-Ready Cleanup.
              </h1>
              <p className="font-body text-lg text-navy/70 leading-relaxed mb-8">
                Bookkeeping for freelancers, new LLCs, and small businesses from a QuickBooks Certified ProAdvisor. Based in Dallas, TX — 100% remote, serving clients across the US. Get clarity about your numbers, confidence at tax time, and a lot less stress.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <ConsultLink className={primaryCta}>
                  Book a free consult
                  <ArrowRight className="w-4 h-4" />
                </ConsultLink>
                <a href="/pricing/" className={secondaryCta}>
                  See pricing
                </a>
              </div>
            </div>

            <div>
              <img
                src={HERO_IMG}
                alt="Illustration of a notebook and calculator"
                width={960}
                height={640}
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <ul className="mt-4 grid grid-cols-1 gap-2">
                {facts.map((fact) => (
                  <li
                    key={fact}
                    className="bg-white border border-stone-dark rounded-xl px-4 py-3 font-body text-sm font-medium text-navy shadow-sm"
                  >
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <MonthEndDemo />
      <ProcessSteps />
      <WhoIHelp />
      <ToolsStrip />
      <SampleMonthlyReport />
      <CredentialBadges />

      <section id="services" className="py-20 lg:py-28 bg-stone scroll-mt-24">
        <div className="container">
          <Reveal>
            <span className="section-rule" />
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight mb-10">
              What I do
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 40}>
                <article className="bg-white rounded-xl p-6 border border-stone-dark shadow-sm h-full">
                  <div className="w-10 h-10 rounded-xl bg-sage-pale flex items-center justify-center mb-4">
                    <service.icon className="w-5 h-5 text-sage" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-navy mb-2">{service.title}</h3>
                  <p className="font-body text-sm text-navy/70 leading-relaxed">{service.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 font-body text-sm text-navy/80 italic">
            SteadyBooks provides bookkeeping only. Tax filing and tax advice are not included.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-navy">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-4">
              Months behind? Let's start Tax-Ready Cleanup.
            </h2>
            <p className="font-body text-base text-white/75 leading-relaxed mb-8">
              I'll catch up your books, reconcile your accounts, and hand you clean, tax-preparer-ready year-end reports.
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "Catch up the months your books are behind",
                "Reconcile your accounts and organize the year",
                "Clean, tax-preparer-ready year-end reports",
                "Send records promptly so catch-up can start without delay.",
              ].map((item) => (
                <li key={item} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-body text-sm text-white/90">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mb-8">
              <QuoteCallout tone="dark" />
            </div>
            <p className="font-body text-sm text-white/70 italic leading-relaxed mb-8">
              I need your bank and credit card statements and records promptly so I can get the books caught up. Tax filing is not included.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/tax-ready/" className={lightCta}>
                See the tax-ready package
                <ArrowRight className="w-4 h-4" />
              </Link>
              <ConsultLink className="inline-flex items-center justify-center gap-2 font-body font-semibold text-sm border-2 border-white text-white px-7 py-4 rounded-lg hover:bg-white/10 transition-all">
                Book a free consult
              </ConsultLink>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 lg:py-28 bg-warm-white scroll-mt-24">
        <div className="container">
          <Reveal>
            <span className="section-rule" />
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight mb-4">
              Plans & quotes
            </h2>
            <p className="font-body text-base text-navy/70 leading-relaxed max-w-3xl mb-10">
              Every plan includes transaction categorization, bank and credit card reconciliation, and monthly financial reports. Monthly clients also get the year-end package at no extra cost.
            </p>
          </Reveal>

          <PricingPlans />
        </div>
      </section>

      <section id="about" className="py-20 lg:py-28 bg-warm-white">
        <div className="container max-w-3xl">
          <span className="section-rule" />
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight mb-5">
            Hi, I'm Faizan.
          </h2>
          <p className="font-body text-base text-navy/75 leading-relaxed mb-4">
            I started SteadyBooks in October 2026 to help small business owners feel in control of their numbers.
          </p>
          <p className="font-body text-base text-navy/75 leading-relaxed mb-4">
            Small business owners pour everything into their work, and too many of them lose sleep over their books. I want to use what I know about numbers to give them clarity, confidence, and a lot less stress, so they can get back to doing what they love.
          </p>
          <p className="font-body text-base text-navy/75 leading-relaxed mb-8">
            SteadyBooks is based in Dallas, Texas and 100% remote, serving clients across the US, including freelancers, new LLCs, and small businesses. When you work with me, you work with me directly.
          </p>
          <AboutCredentials />
          <ConsultLink className={primaryCta}>
            Book a free consult with me
            <ArrowRight className="w-4 h-4" />
          </ConsultLink>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-navy">
        <div className="container text-center max-w-2xl">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-4">
            Let's take a clear look at where your books stand.
          </h2>
          <p className="font-body text-base text-white/75 leading-relaxed mb-8">
            It's a free 30-minute consult with no pressure and no jargon.
          </p>
          <ConsultLink className={lightCta}>
            Book a free consult
            <ArrowRight className="w-4 h-4" />
          </ConsultLink>
        </div>
      </section>

      <Footer />
    </div>
  );
}
