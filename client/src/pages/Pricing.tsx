import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import PricingPlans from "@/components/PricingPlans";
import { ROUTE_SEO } from "@/lib/site";

const seo = ROUTE_SEO.find((route) => route.path === "/pricing")!;

export default function Pricing() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Seo title={seo.title} description={seo.description} path={seo.path} />
      <Navbar />
      <section className="pt-32 pb-16 bg-stone">
        <div className="container max-w-3xl">
          <span className="section-rule" />
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-navy leading-tight mb-5">
            Plans & quotes
          </h1>
          <p className="font-body text-lg text-navy/70 leading-relaxed">
            Every plan includes transaction categorization, bank and credit card reconciliation, and monthly financial reports. Monthly clients also get the year-end package at no extra cost.
          </p>
        </div>
      </section>
      <section id="pricing" className="py-16 lg:py-24">
        <div className="container">
          <PricingPlans />
        </div>
      </section>
      <Footer />
    </div>
  );
}
