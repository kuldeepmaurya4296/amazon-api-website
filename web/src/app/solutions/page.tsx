import type { Metadata } from "next";
import { ArrowRight, Boxes, ChartNoAxesCombined, Search, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import PublicPageLayout from "../components/public-page-layout";

export const metadata: Metadata = {
  title: "Solutions | Fakhri",
  description: "Explore the seller tools planned for Fakhri and the product preview available today.",
};

const solutionCards = [
  {
    icon: Search,
    title: "Listings & keywords",
    description: "A planned set of tools for reviewing listing quality, organizing keyword ideas, and tracking catalog changes.",
    status: "Planned",
  },
  {
    icon: Sparkles,
    title: "Advertising workflows",
    description: "Explore the direction for campaign organization, performance views, and repeatable advertising workflows.",
    status: "Planned",
  },
  {
    icon: Boxes,
    title: "Sales & inventory",
    description: "The sample workspace brings sales, orders, and inventory signals together using clearly labeled demo data.",
    status: "Preview available",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Profit & reporting",
    description: "A planned way to bring business performance and reporting into one focused seller workspace.",
    status: "Planned",
  },
];

export default function SolutionsPage() {
  return (
    <PublicPageLayout>
      <section className="public-page-hero">
        <div className="public-page-hero-inner">
          <div className="marketing-kicker"><span /> THE FAKHRI WORKSPACE</div>
          <h1>Seller tools, organized around <em>what matters.</em></h1>
          <p>Fakhri is being designed to make the everyday work of running an Amazon business easier to follow. Here’s what’s in the preview today and what’s still taking shape.</p>
          <div className="public-page-actions">
            <Link className="marketing-button marketing-button-primary" href="/dashboard">Explore the sample workspace <ArrowRight size={16} /></Link>
            <Link className="marketing-button marketing-button-quiet" href="/pricing">View availability</Link>
          </div>
          <div className="public-page-disclosure"><ShieldCheck size={15} /> Planned tools are not live integrations. The dashboard uses sample data.</div>
        </div>
      </section>

      <section className="public-page-section">
        <div className="public-page-section-heading">
          <div className="marketing-section-kicker">A CLEARER WAY TO WORK</div>
          <h2>One place for the seller essentials.</h2>
          <p>Each area is being built in phases. We’ll distinguish available features from concepts as the product develops.</p>
        </div>
        <div className="public-solution-grid">
          {solutionCards.map(({ icon: Icon, title, description, status }) => (
            <article className="public-solution-card" key={title}>
              <span className="public-solution-icon"><Icon size={20} /></span>
              <span className={`public-status ${status === "Preview available" ? "public-status-live" : ""}`}>{status}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              {status === "Preview available" && <Link href="/dashboard">Open preview <ArrowRight size={14} /></Link>}
            </article>
          ))}
        </div>
      </section>

      <section className="public-page-callout">
        <div>
          <span className="marketing-section-kicker">START WITH THE PREVIEW</span>
          <h2>See the workspace before connecting a store.</h2>
          <p>There is no Amazon account connection in this version. All dashboard figures are sample data.</p>
        </div>
        <Link className="marketing-button marketing-button-dark" href="/dashboard">Open sample dashboard <ArrowRight size={15} /></Link>
      </section>
    </PublicPageLayout>
  );
}
