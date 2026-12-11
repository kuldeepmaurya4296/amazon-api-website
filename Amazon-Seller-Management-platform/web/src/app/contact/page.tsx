import type { Metadata } from "next";
import { ArrowRight, CircleHelp, MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import PublicPageLayout from "../components/public-page-layout";

export const metadata: Metadata = {
  title: "Contact | Fakhri",
  description: "Get product information and explore the Fakhri seller workspace preview.",
};

export default function ContactPage() {
  return (
    <PublicPageLayout>
      <section className="public-page-hero public-contact-hero">
        <div className="public-page-hero-inner">
          <div className="marketing-kicker"><span /> CONTACT FAKHRI</div>
          <h1>We’re shaping a clearer seller <em>workspace.</em></h1>
          <p>Fakhri is currently an early product preview. Our direct support channel is still being set up, but you can explore the product and see what is currently available.</p>
          <div className="public-page-disclosure"><ShieldCheck size={15} /> The preview is not connected to an Amazon seller account.</div>
        </div>
      </section>

      <section className="public-contact-grid">
        <article className="public-contact-card">
          <span className="public-contact-icon"><MessageCircle size={20} /></span>
          <div className="marketing-section-kicker">PRODUCT QUESTIONS</div>
          <h2>Looking for a contact form?</h2>
          <p>Our contact inbox and submission form are not configured yet. We don’t want to collect your details unless we can reliably receive and respond to them.</p>
          <span className="public-status">Contact channel coming soon</span>
        </article>
        <article className="public-contact-card public-contact-card-accent">
          <span className="public-contact-icon"><CircleHelp size={20} /></span>
          <div className="marketing-section-kicker">EXPLORE INSTEAD</div>
          <h2>See what’s available today.</h2>
          <p>Take a look at the demo workspace or browse the planned product areas. Sample figures are clearly labeled and do not represent live seller data.</p>
          <div className="public-page-actions">
            <Link className="marketing-button marketing-button-primary" href="/dashboard">Open the preview <ArrowRight size={15} /></Link>
            <Link className="public-text-link" href="/solutions">Browse solutions</Link>
          </div>
        </article>
      </section>
    </PublicPageLayout>
  );
}
