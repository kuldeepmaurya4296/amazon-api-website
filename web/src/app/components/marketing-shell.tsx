"use client";

import {
  ArrowRight,
  Bot,
  Boxes,
  ChevronDown,
  ClipboardList,
  Globe,
  LayoutDashboard,
  Menu,
  Package,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type MenuName = "amazon" | "solutions";

const megaMenus = {
  amazon: [
    {
      heading: "LISTING",
      links: [
        { label: "Keyword Researcher", detail: "Find relevant search terms", href: "/keyword-researcher", icon: Search },
        { label: "Listing Analyzer", detail: "Review listing quality signals", href: "/listing-analyzer", icon: LayoutDashboard },
        { label: "Listing Optimizer", detail: "Improve product detail pages", href: "/solutions", icon: Sparkles },
        { label: "Listing Tracker", detail: "Keep an eye on catalog changes", href: "/solutions", icon: TrendingUp },
        { label: "Keyword Tracker", detail: "Follow keyword performance", href: "/solutions", icon: Search },
        { label: "AI Title Optimizer", detail: "Explore planned listing guidance", href: "/solutions", icon: ShieldCheck },
      ],
    },
    {
      heading: "PROMOTION",
      links: [
        { label: "Ad Suggestion", detail: "Explore campaign recommendations", href: "/solutions", icon: Sparkles },
        { label: "Campaign Manager", detail: "Organize advertising campaigns", href: "/solutions", icon: ClipboardList },
        { label: "Rules And Automation", detail: "Plan repeatable campaign actions", href: "/solutions", icon: Boxes },
        { label: "Dayparting", detail: "Schedule ads around the day", href: "/solutions", icon: TrendingUp },
        { label: "Feedback Automation", detail: "Plan customer follow-up workflows", href: "/solutions", icon: ShoppingCart },
        { label: "Ads Analytics", detail: "Review advertising performance", href: "/solutions", icon: LayoutDashboard },
      ],
    },
    {
      heading: "WINNING SALES",
      links: [
        { label: "Inventory Management", detail: "Keep stock levels in view", href: "/dashboard", icon: Boxes },
      ],
    },
    {
      heading: "MAKE PROFIT",
      links: [
        { label: "Profit And Loss", detail: "Understand revenue and costs", href: "/solutions", icon: TrendingUp },
        { label: "Reimbursement", detail: "Review possible reimbursement items", href: "/solutions", icon: ClipboardList },
        { label: "Analytics And Reporting", detail: "Explore business performance", href: "/dashboard", icon: LayoutDashboard },
      ],
    },
  ],
  solutions: [
    {
      heading: "SEE THE BIG PICTURE",
      links: [
        { label: "Sales and orders", detail: "Understand your store activity", href: "/solutions", icon: TrendingUp },
        { label: "Business overview", detail: "A focused start to your day", href: "/dashboard", icon: LayoutDashboard },
      ],
    },
    {
      heading: "MANAGE PRODUCTS",
      links: [
        { label: "Listing visibility", detail: "Find key catalog details", href: "/solutions", icon: Package },
        { label: "Inventory signals", detail: "Know what may need a restock", href: "/dashboard", icon: Boxes },
      ],
    },
    {
      heading: "KEEP IT PRACTICAL",
      links: [
        { label: "Simple reports", detail: "Search and export sample data", href: "/dashboard", icon: ClipboardList },
        { label: "One clear workspace", detail: "Less jumping between screens", href: "/solutions", icon: Globe },
      ],
    },
    {
      heading: "EXPLORE FAKHRI",
      links: [
        { label: "Open the preview", detail: "See the product experience", href: "/dashboard", icon: Store },
        { label: "Common questions", detail: "What is live and what is next", href: "/#faq", icon: ClipboardList },
      ],
    },
  ],
} as const;

export function BrandMark() {
  return (
    <span className="marketing-brand-mark" aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

export function MarketingHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setActiveMenu(null);
  };

  return (
    <header
      className="marketing-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setActiveMenu(null);
      }}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="clara-announcement">
        <div className="clara-announcement-inner">
          <p className="clara-announcement-copy">
            <span className="clara-announcement-icon"><Bot size={19} /></span>
            <span>Meet Clara, Fakhri’s AI seller sidekick—coming soon to help make your day clearer.</span>
          </p>
          <Link className="clara-announcement-link" href="/clara">Meet Clara <ArrowRight size={15} /></Link>
        </div>
      </div>
      <div className="marketing-nav-shell">
        <Link className="marketing-brand" href="/" aria-label="Fakhri home">
          <BrandMark />
          <span>fakhri<span className="brand-dot">.</span></span>
        </Link>
        <button
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          className="marketing-mobile-toggle"
          onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen);
            setActiveMenu(null);
          }}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`marketing-nav ${mobileMenuOpen ? "marketing-nav-open" : ""}`} aria-label="Main navigation">
          {(["amazon", "solutions"] as const).map((menu) => (
            <button
              aria-controls={`${menu}-mega-menu`}
              aria-expanded={activeMenu === menu}
              className={`marketing-nav-trigger ${activeMenu === menu ? "is-open" : ""}`}
              key={menu}
              onClick={() => setActiveMenu(menu)}
              onFocus={() => setActiveMenu(menu)}
              onMouseEnter={() => setActiveMenu(menu)}
              type="button"
            >
              {menu === "amazon" ? "Amazon" : "Solutions"}
              <ChevronDown size={14} />
            </button>
          ))}
          <Link href="/clara" onClick={closeMenus}>Meet Clara</Link>
          <Link href="/pricing" onClick={closeMenus}>Pricing</Link>
          <Link href="/contact" onClick={closeMenus}>Contact Us</Link>
          <div className="marketing-nav-actions">
            <Link className="marketing-login" href="/login" onClick={closeMenus}>Login</Link>
            <Link className="marketing-button marketing-button-nav" href="/signup" onClick={closeMenus}>
              Get started <ArrowRight size={15} />
            </Link>
          </div>
          {activeMenu && (
            <div
              aria-label={`${activeMenu === "amazon" ? "Amazon" : "Solutions"} navigation menu`}
              className="marketing-mega-menu"
              id={`${activeMenu}-mega-menu`}
              role="region"
            >
              <div className="mega-menu-columns">
                {megaMenus[activeMenu].map((column) => (
                  <div className="mega-menu-column" key={column.heading}>
                    <h2>{column.heading}<ArrowRight size={13} /></h2>
                    {column.links.map(({ label, detail, href, icon: Icon }) => (
                      <Link className="mega-menu-link" href={href} key={label} onClick={closeMenus}>
                        <span className="mega-menu-icon"><Icon size={16} /></span>
                        <span><strong>{label}</strong><small>{detail}</small></span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mega-menu-foot">
                <span><ShieldCheck size={14} /> Product preview only · Amazon connection is not live yet</span>
                <button aria-label="Close menu" onClick={() => setActiveMenu(null)} type="button"><X size={15} /></button>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="marketing-footer">
      <div className="marketing-footer-main">
        <div className="footer-brand-block">
          <Link className="marketing-brand" href="/" aria-label="Fakhri home"><BrandMark /><span>fakhri<span className="brand-dot">.</span></span></Link>
          <p>One clear workspace for the people building their business on Amazon.</p>
          <span className="footer-preview-note"><ShieldCheck size={15} /> Amazon-first product preview</span>
        </div>
        <div className="footer-links">
          <div>
            <strong>TOOLS</strong>
            <Link href="/solutions">Listings & keywords</Link>
            <Link href="/solutions">Advertising</Link>
            <Link href="/dashboard">Sales & inventory</Link>
            <Link href="/dashboard">Profit & reports</Link>
          </div>
          <div>
            <strong>RESOURCES</strong>
            <Link href="/#how-it-works">How it works</Link>
            <Link href="/#faq">Frequently asked questions</Link>
            <Link href="/dashboard">Product preview</Link>
            <Link href="/pricing">Plans</Link>
          </div>
          <div>
            <strong>COMPANY</strong>
            <Link href="/solutions">About Fakhri</Link>
            <Link href="/contact">Contact us</Link>
            <Link href="/#faq">Account connection</Link>
          </div>
          <div className="footer-contact-column">
            <strong>GET IN TOUCH</strong>
            <p>Questions about the product preview?</p>
            <Link className="footer-contact-link" href="/contact">
              Contact Fakhri <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
      <div className="marketing-footer-bottom">
        <span>© 2026 Fakhri IT. Product preview only.</span>
        <span><ShieldCheck size={14} /> Amazon account connection is not live yet.</span>
      </div>
    </footer>
  );
}
