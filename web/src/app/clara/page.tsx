import type { Metadata } from "next";
import { ArrowRight, Bot, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import PublicPageLayout from "../components/public-page-layout";

export const metadata: Metadata = {
  title: "Meet Clara | Fakhri",
  description: "Meet Clara, the planned AI seller sidekick for the Fakhri workspace.",
};

const ideas = [
  "A concise start-of-day view of important store signals",
  "Plain-language context for changes that may need attention",
  "A helpful starting point for exploring seller data",
];

export default function ClaraPage() {
  return (
    <PublicPageLayout>
      <section className="public-page-hero public-clara-hero">
        <div className="public-page-hero-inner">
          <div className="public-clara-mark"><Bot size={29} /></div>
          <div className="marketing-kicker"><span /> A FUTURE FAKHRI COMPANION</div>
          <h1>Meet Clara, your planned <em>seller sidekick.</em></h1>
          <p>Clara is a concept for making store signals easier to understand and act on. She is still in development and is not available in the current preview.</p>
          <div className="public-page-actions">
            <Link className="marketing-button marketing-button-primary" href="/dashboard">Explore Fakhri <ArrowRight size={16} /></Link>
            <Link className="marketing-button marketing-button-quiet" href="/solutions">See planned tools</Link>
          </div>
        </div>
      </section>

      <section className="public-page-section public-clara-details">
        <div className="public-page-section-heading">
          <div className="marketing-section-kicker"><Sparkles size={14} /> THE IDEA</div>
          <h2>Less noise. More useful context.</h2>
          <p>Clara’s direction is to support sellers with clear explanations—not to make account changes on their behalf.</p>
        </div>
        <ul className="public-clara-list">
          {ideas.map((idea) => <li key={idea}><span><Check size={15} /></span>{idea}</li>)}
        </ul>
        <p className="public-page-disclosure">These are product concepts, not available features or performance promises.</p>
      </section>
    </PublicPageLayout>
  );
}
