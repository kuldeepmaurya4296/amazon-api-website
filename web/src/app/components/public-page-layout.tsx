import type { ReactNode } from "react";
import { MarketingFooter, MarketingHeader } from "./marketing-shell";

export default function PublicPageLayout({ children }: { children: ReactNode }) {
  return (
    <main className="marketing-page">
      <MarketingHeader />
      {children}
      <MarketingFooter />
    </main>
  );
}
