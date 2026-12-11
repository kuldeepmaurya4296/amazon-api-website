import type { Metadata } from "next";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import PublicPageLayout from "../components/public-page-layout";

export const metadata: Metadata = {
  title: "Pricing | Fakhri",
  description: "Fakhri is in preview. Product plans and pricing have not been announced yet.",
};

export default function PricingPage() {
  return (
    <PublicPageLayout>
      <section className="public-page-hero public-page-hero-centered">
        <div className="public-page-hero-inner">
          <div className="marketing-kicker"><span /> EARLY PRODUCT PREVIEW</div>
          <h1>Pricing that’s clear when the product is <em>ready.</em></h1>
          <p>Fakhri is still in development, so paid plans and pricing have not been announced. You can explore the sample workspace while we prepare the first release.</p>
        </div>
      </section>

      <section className="public-pricing-wrap">
        <article className="public-pricing-card">
          <span className="plans-card-tag"><Sparkles size={13} /> PREVIEW ACCESS</span>
          <h2>Fakhri Seller Workspace</h2>
          <p className="public-pricing-summary">A guided look at the product experience—without connecting an Amazon account.</p>
          <div className="public-pricing-divider" />
          <ul>
            <li><Check size={16} /> Explore sample sales and order views</li>
            <li><Check size={16} /> See example listing and inventory screens</li>
            <li><Check size={16} /> No Amazon authorization required</li>
          </ul>
          <Link className="marketing-button marketing-button-dark" href="/dashboard">Explore the preview <ArrowRight size={15} /></Link>
          <div className="public-page-disclosure"><ShieldCheck size={15} /> Demo data only. No paid plan is currently offered.</div>
        </article>
        <aside className="public-pricing-note">
          <h3>What about launch pricing?</h3>
          <p>We’ll publish plan details before paid access is offered. There are no hidden charges or active subscriptions in this preview.</p>
          <Link href="/contact">Questions about the product? <ArrowRight size={14} /></Link>
        </aside>
      </section>
    </PublicPageLayout>
  );
}
