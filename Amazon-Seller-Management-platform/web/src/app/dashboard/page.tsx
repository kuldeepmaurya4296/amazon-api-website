"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Boxes,
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  CircleHelp,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import ThemeToggle from "../components/theme-toggle";
import { useMemo, useState } from "react";

type ViewKey = "Overview" | "Orders" | "Listings" | "Inventory" | "Reports";
type ListingStatus = "Healthy" | "Low stock" | "Restocking";

type SellerRecord = {
  product: string;
  asin: string;
  sku: string;
  category: string;
  sales: string;
  units: number;
  inventory: number;
  status: ListingStatus;
  orderId: string;
  orderDate: string;
  orderStatus: "Shipped" | "Pending" | "Delivered";
  amount: string;
};

const records: SellerRecord[] = [
  {
    product: "Everyday Ceramic Mug",
    asin: "B0D7K2M8Q1",
    sku: "FC-MUG-CRM",
    category: "Home & Kitchen",
    sales: "$8,420.00",
    units: 184,
    inventory: 42,
    status: "Low stock",
    orderId: "114-6283941-0872641",
    orderDate: "Today, 10:42 AM",
    orderStatus: "Shipped",
    amount: "$28.99",
  },
  {
    product: "Linen Blend Cushion Cover",
    asin: "B0B9W5R3P7",
    sku: "FC-CUSH-LN",
    category: "Home Décor",
    sales: "$6,180.50",
    units: 126,
    inventory: 218,
    status: "Healthy",
    orderId: "114-1092837-5501642",
    orderDate: "Today, 9:18 AM",
    orderStatus: "Pending",
    amount: "$34.50",
  },
  {
    product: "Minimalist Desk Organizer",
    asin: "B0C4N8J6L2",
    sku: "FC-DESK-OAK",
    category: "Office Products",
    sales: "$4,895.00",
    units: 98,
    inventory: 16,
    status: "Low stock",
    orderId: "114-7753201-4829017",
    orderDate: "Today, 8:56 AM",
    orderStatus: "Shipped",
    amount: "$42.00",
  },
  {
    product: "Soft Touch Water Bottle",
    asin: "B0F1A3S9T5",
    sku: "FC-BTL-SGE",
    category: "Sports & Outdoors",
    sales: "$3,640.00",
    units: 91,
    inventory: 304,
    status: "Healthy",
    orderId: "114-9301728-3601754",
    orderDate: "Yesterday, 6:24 PM",
    orderStatus: "Delivered",
    amount: "$24.00",
  },
  {
    product: "Cotton Kitchen Towel Set",
    asin: "B0A8E6Y2H4",
    sku: "FC-TWL-SND",
    category: "Home & Kitchen",
    sales: "$2,980.00",
    units: 82,
    inventory: 0,
    status: "Restocking",
    orderId: "114-3186402-0194736",
    orderDate: "Yesterday, 4:07 PM",
    orderStatus: "Delivered",
    amount: "$19.95",
  },
];

const navItems: { label: ViewKey; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Orders", icon: ShoppingCart },
  { label: "Listings", icon: Package },
  { label: "Inventory", icon: Boxes },
  { label: "Reports", icon: FileText },
];

const viewCopy: Record<ViewKey, { title: string; subtitle: string }> = {
  Overview: {
    title: "Your business at a glance",
    subtitle: "Here’s what’s happening across your Amazon store today.",
  },
  Orders: {
    title: "Orders",
    subtitle: "Track recent activity and stay on top of every order.",
  },
  Listings: {
    title: "Your listings",
    subtitle: "Keep an eye on product performance and listing health.",
  },
  Inventory: {
    title: "Inventory",
    subtitle: "Know what’s moving and what may need a restock.",
  },
  Reports: {
    title: "Reports",
    subtitle: "Your key store numbers, ready to review and export.",
  },
};

const chartValues: Record<string, number[]> = {
  "7 days": [39, 48, 42, 59, 52, 70, 65, 78, 71, 88, 82, 96],
  "30 days": [34, 41, 38, 53, 47, 62, 57, 72, 68, 80, 77, 94],
  "90 days": [28, 37, 34, 48, 45, 59, 55, 69, 64, 77, 73, 92],
};

const chartLabels: Record<string, string[]> = {
  "7 days": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  "30 days": ["May 1", "May 5", "May 10", "May 15", "May 20", "May 25", "May 30"],
  "90 days": ["Mar 1", "Mar 15", "Apr 1", "Apr 15", "May 1", "May 15", "May 30"],
};

function Logo() {
  return (
    <Link className="brand-lockup" aria-label="Fakhri home" href="/">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">fakhri<span>.</span></span>
    </Link>
  );
}

function SalesChart({ period }: { period: string }) {
  const values = chartValues[period];
  const points = values.map((value, index) => {
    const x = 20 + (index * 660) / (values.length - 1);
    const y = 170 - value * 1.36;
    return `${x},${y}`;
  });
  const line = points.join(" ");
  const area = `20,180 ${line} 680,180`;

  return (
    <div className="chart-wrap">
      <div className="chart-y-labels" aria-hidden="true">
        <span>$1.5k</span>
        <span>$1.0k</span>
        <span>$500</span>
        <span>$0</span>
      </div>
      <div className="chart-plot">
        <svg
          className="sales-chart"
          viewBox="0 0 700 190"
          preserveAspectRatio="none"
          role="img"
          aria-label={`Sales trend over the last ${period}`}
        >
          <defs>
            <linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--green)" stopOpacity=".2" />
              <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="salesStroke" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="var(--green)" />
              <stop offset="100%" stopColor="var(--cyan)" />
            </linearGradient>
          </defs>
          {[12, 62, 112, 162].map((y) => (
            <line
              key={y}
              x1="20"
              x2="680"
              y1={y}
              y2={y}
              stroke="var(--line)"
              strokeDasharray="4 5"
            />
          ))}
          <polygon points={area} fill="url(#salesFill)" />
          <polyline
            points={line}
            fill="none"
            stroke="url(#salesStroke)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
          {points.filter((_, index) => index % 2 === 0).map((point) => {
            const [cx, cy] = point.split(",");
            return (
              <circle
                key={point}
                cx={cx}
                cy={cy}
                r="3.5"
                fill="var(--white)"
                stroke="var(--green)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        <div className="chart-x-labels">
          {chartLabels[period].map((label) => <span key={label}>{label}</span>)}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ListingStatus | SellerRecord["orderStatus"] }) {
  const statusClass = status.toLowerCase().replace(" ", "-");
  return <span className={`status-badge ${statusClass}`}><span />{status}</span>;
}

export default function Home() {
  const [activeView, setActiveView] = useState<ViewKey>("Overview");
  const [period, setPeriod] = useState("30 days");
  const [query, setQuery] = useState("");
  const [showConnectDialog, setShowConnectDialog] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return records;
    return records.filter((record) =>
      [record.product, record.asin, record.sku, record.orderId]
        .some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [query]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  };

  const exportCsv = () => {
    const headings = ["Product", "ASIN", "SKU", "Category", "Sales", "Units sold", "Available inventory", "Status"];
    const rows = filteredRecords.map((record) => [
      record.product,
      record.asin,
      record.sku,
      record.category,
      record.sales,
      record.units,
      record.inventory,
      record.status,
    ]);
    const csv = [headings, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "fakhri-seller-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    notify("Your CSV report has been downloaded.");
  };

  const pageCopy = viewCopy[activeView];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Logo />
          <button
            className="mobile-close icon-button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <button className="store-switcher" onClick={() => setShowConnectDialog(true)}>
          <span className="store-avatar">F</span>
          <span className="store-meta">
            <strong>Fakhri Home</strong>
            <small>Amazon US</small>
          </span>
          <ChevronDown size={16} className="store-chevron" />
        </button>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activeView === label ? "active" : ""}`}
              onClick={() => {
                setActiveView(label);
                setMobileMenuOpen(false);
              }}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "Orders" && <span className="nav-count">12</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-plan">
            <span className="plan-icon"><Sparkles size={16} /></span>
            <div>
              <strong>Make more of your data</strong>
              <p>Unlock deeper insights as you grow.</p>
              <button onClick={() => notify("Plans will be available soon.")}>
                Explore plans <ArrowRight size={13} />
              </button>
            </div>
          </div>
          <button className="nav-item support-link" onClick={() => notify("Support is coming soon.")}>
            <CircleHelp size={18} strokeWidth={1.8} /><span>Help & support</span>
          </button>
          <button className="profile-button" onClick={() => notify("Account settings are coming soon.")}>
            <span className="profile-avatar">FA</span>
            <span className="profile-meta"><strong>Fakhri Admin</strong><small>Owner account</small></span>
            <MoreHorizontal size={19} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu icon-button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeView}</strong></div>
          <div className="topbar-actions">
            <span className="demo-pill"><span /> Demo data</span>
            <ThemeToggle />
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={18} />
                <span className="notification-dot" />
              </button>
              {showNotifications && (
                <div className="notification-popover">
                  <div className="popover-heading"><strong>Notifications</strong><span>2 new</span></div>
                  <div className="notification-item">
                    <span className="notice-icon warning"><CircleAlert size={16} /></span>
                    <div><strong>Stock running low</strong><p>Everyday Ceramic Mug · 42 units left</p><small>18 min ago</small></div>
                  </div>
                  <div className="notification-item">
                    <span className="notice-icon success"><Check size={16} /></span>
                    <div><strong>Report is ready</strong><p>Your weekly summary is ready to view.</p><small>2 hours ago</small></div>
                  </div>
                </div>
              )}
            </div>
            <button className="top-avatar" aria-label="Open profile" onClick={() => notify("Account settings are coming soon.")}>FA</button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> STORE SNAPSHOT · DEMO ACCOUNT</div>
              <h1>{pageCopy.title}<span className="title-period">.</span></h1>
              <p>{pageCopy.subtitle}</p>
            </div>
            <div className="welcome-actions">
              <button className="button button-outline" onClick={exportCsv}>
                <Download size={16} /> Export report
              </button>
              <button className="button button-primary" onClick={() => setShowConnectDialog(true)}>
                <Plus size={17} /> Connect account
              </button>
            </div>
          </section>

          <section className="metrics-grid" aria-label="Store metrics">
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-label">Total sales</span>
                <span className="metric-icon mint"><ShoppingCart size={17} /></span>
              </div>
              <div className="metric-value">$24,680<span className="metric-cents">.50</span></div>
              <div className="metric-foot"><span className="trend positive"><ArrowUpRight size={14} /> 12.8%</span><span>vs. previous period</span></div>
              <div className="mini-bars" aria-hidden="true">{[26, 40, 32, 54, 46, 61, 43, 74, 58, 84, 68, 92].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-label">Orders</span>
                <span className="metric-icon peach"><Package size={17} /></span>
              </div>
              <div className="metric-value">684</div>
              <div className="metric-foot"><span className="trend positive"><ArrowUpRight size={14} /> 8.2%</span><span>vs. previous period</span></div>
              <div className="mini-bars peach-bars" aria-hidden="true">{[45, 32, 60, 42, 65, 52, 74, 58, 82, 66, 72, 94].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-label">Units sold</span>
                <span className="metric-icon lavender"><Boxes size={17} /></span>
              </div>
              <div className="metric-value">1,248</div>
              <div className="metric-foot"><span className="trend positive"><ArrowUpRight size={14} /> 6.4%</span><span>vs. previous period</span></div>
              <div className="mini-bars lavender-bars" aria-hidden="true">{[36, 54, 44, 66, 50, 72, 57, 80, 62, 74, 88, 96].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-label">Avg. order value</span>
                <span className="metric-icon blue"><Sparkles size={17} /></span>
              </div>
              <div className="metric-value">$36<span className="metric-cents">.08</span></div>
              <div className="metric-foot"><span className="trend negative"><ArrowDownRight size={14} /> 2.1%</span><span>vs. previous period</span></div>
              <div className="mini-bars blue-bars" aria-hidden="true">{[82, 66, 74, 56, 68, 52, 63, 46, 58, 42, 53, 37].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
          </section>

          <section className="insights-grid">
            <article className="panel sales-panel">
              <div className="panel-heading">
                <div>
                  <div className="panel-title-row"><h2>Sales overview</h2><span className="live-tag"><span /> SAMPLE</span></div>
                  <p>Your store performance over time</p>
                </div>
                <label className="select-wrap">
                  <CalendarDays size={15} />
                  <select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Sales chart period">
                    <option>7 days</option>
                    <option>30 days</option>
                    <option>90 days</option>
                  </select>
                  <ChevronDown size={14} />
                </label>
              </div>
              <div className="chart-summary"><strong>$24,680.50</strong><span><ArrowUpRight size={14} /> 12.8%</span><small>compared to previous {period}</small></div>
              <SalesChart period={period} />
            </article>

            <article className="panel pulse-panel">
              <div className="panel-heading">
                <div><div className="panel-title-row"><h2>Seller pulse</h2><span className="pulse-spark"><Sparkles size={14} /></span></div><p>A few things worth your attention</p></div>
                <button className="plain-icon" aria-label="Seller pulse options" onClick={() => notify("More insights coming soon.")}><MoreHorizontal size={20} /></button>
              </div>
              <div className="pulse-score-row">
                <div className="pulse-score">82<span>/100</span></div>
                <div className="pulse-score-copy"><strong>Looking good</strong><small>Store health is up 4 pts this week</small></div>
                <div className="pulse-ring"><span>82</span></div>
              </div>
              <div className="pulse-divider" />
              <div className="insight-item">
                <span className="insight-icon amber"><CircleAlert size={16} /></span>
                <div className="insight-copy"><strong>2 products need a restock</strong><span>One may run out in about 5 days.</span></div>
                <button className="arrow-button" aria-label="View inventory" onClick={() => setActiveView("Inventory")}><ArrowRight size={16} /></button>
              </div>
              <div className="insight-item">
                <span className="insight-icon green"><Sparkles size={16} /></span>
                <div className="insight-copy"><strong>Sales are trending up</strong><span>You&apos;re ahead of last month by 12.8%.</span></div>
                <ArrowUpRight size={16} className="insight-trend" />
              </div>
              <div className="pulse-footer"><ShieldCheck size={14} /> Illustrative insights from sample data</div>
            </article>
          </section>

          <section className="panel products-panel">
            <div className="panel-heading products-heading">
              <div>
                <div className="panel-title-row"><h2>{activeView === "Orders" ? "Recent orders" : activeView === "Inventory" ? "Inventory health" : activeView === "Reports" ? "Top performers" : "Top products"}</h2><span className="record-count">{filteredRecords.length}</span></div>
                <p>{activeView === "Orders" ? "A quick look at your latest customer orders" : activeView === "Inventory" ? "Products that may need your attention" : "Your best-performing products this month"}</p>
              </div>
              <div className="table-actions">
                <label className="search-field">
                  <Search size={16} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={activeView === "Orders" ? "Search orders..." : "Search products..."}
                    aria-label={activeView === "Orders" ? "Search orders" : "Search products"}
                  />
                  {query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={14} /></button>}
                </label>
                <button className="button button-small button-outline" onClick={() => notify("Filters are coming soon.")}><Settings2 size={15} /> Filter</button>
                <button className="plain-icon table-more" aria-label="More table options" onClick={() => notify("More options coming soon.")}><MoreHorizontal size={19} /></button>
              </div>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    {activeView === "Orders" ? (
                      <>
                        <th>ORDER</th><th>DATE</th><th>PRODUCT</th><th>STATUS</th><th className="align-right">TOTAL</th><th />
                      </>
                    ) : activeView === "Inventory" ? (
                      <>
                        <th>PRODUCT</th><th>SKU</th><th>AVAILABLE</th><th>SALES / 30D</th><th>INVENTORY STATUS</th><th />
                      </>
                    ) : (
                      <>
                        <th>PRODUCT</th><th>SKU / ASIN</th><th>CATEGORY</th><th>SALES</th><th>STATUS</th><th />
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length ? filteredRecords.map((record) => (
                    <tr key={record.asin}>
                      {activeView === "Orders" ? (
                        <>
                          <td><span className="order-id">{record.orderId}</span></td>
                          <td className="muted-cell">{record.orderDate}</td>
                          <td><div className="product-cell"><span className={`product-thumb thumb-${record.sku.slice(-3).toLowerCase()}`}>{record.product.slice(0, 1)}</span><span className="product-name">{record.product}</span></div></td>
                          <td><StatusBadge status={record.orderStatus} /></td>
                          <td className="align-right amount-cell">{record.amount}</td>
                          <td><button className="plain-icon row-action" aria-label={`Open order ${record.orderId}`} onClick={() => notify(`Order ${record.orderId} details will be available soon.`)}><ExternalLink size={15} /></button></td>
                        </>
                      ) : activeView === "Inventory" ? (
                        <>
                          <td><div className="product-cell"><span className={`product-thumb thumb-${record.sku.slice(-3).toLowerCase()}`}>{record.product.slice(0, 1)}</span><span className="product-name">{record.product}</span></div></td>
                          <td className="muted-cell">{record.sku}</td>
                          <td><strong className="inventory-number">{record.inventory}</strong><span className="muted-inline"> units</span></td>
                          <td className="muted-cell">{record.units} units</td>
                          <td><StatusBadge status={record.status} /></td>
                          <td><button className="plain-icon row-action" aria-label={`View ${record.product}`} onClick={() => notify(`${record.product} details will be available soon.`)}><ArrowRight size={15} /></button></td>
                        </>
                      ) : (
                        <>
                          <td><div className="product-cell"><span className={`product-thumb thumb-${record.sku.slice(-3).toLowerCase()}`}>{record.product.slice(0, 1)}</span><span className="product-name">{record.product}</span></div></td>
                          <td><div className="id-stack"><span>{record.sku}</span><small>{record.asin}</small></div></td>
                          <td className="muted-cell">{record.category}</td>
                          <td><div className="sales-stack"><strong>{record.sales}</strong><small>{record.units} units sold</small></div></td>
                          <td><StatusBadge status={record.status} /></td>
                          <td><button className="plain-icon row-action" aria-label={`View ${record.product}`} onClick={() => notify(`${record.product} details will be available soon.`)}><ArrowRight size={15} /></button></td>
                        </>
                      )}
                    </tr>
                  )) : (
                    <tr><td className="empty-row" colSpan={6}>No results found. Try a different search.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>Showing <strong>{filteredRecords.length}</strong> of <strong>{records.length}</strong> {activeView === "Orders" ? "orders" : "products"}</span>
              <button onClick={() => setActiveView(activeView === "Orders" ? "Orders" : "Listings")}>{activeView === "Orders" ? "View all orders" : "View all products"} <ArrowRight size={14} /></button>
            </div>
          </section>

          <footer className="page-footer">
            <span><Clock3 size={13} /> Demo data · Preview workspace</span>
            <button onClick={() => notify("Amazon sync is not configured in this demo yet.")}><RefreshCw size={13} /> Sync now</button>
            <span className="footer-demo-note">Not connected to Amazon</span>
          </footer>
        </div>
      </main>

      {showConnectDialog && (
        <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowConnectDialog(false);
        }}>
          <section className="connect-dialog" role="dialog" aria-modal="true" aria-labelledby="connect-title">
            <button className="dialog-close icon-button" aria-label="Close dialog" onClick={() => setShowConnectDialog(false)}><X size={18} /></button>
            <div className="dialog-icon"><ShoppingCart size={22} /></div>
            <div className="dialog-kicker">ACCOUNT CONNECTION</div>
            <h2 id="connect-title">Bring your store into focus.</h2>
            <p>Connect an Amazon seller account to see your real orders, listings, and inventory here.</p>
            <div className="connect-safe"><ShieldCheck size={17} /><span><strong>Your account stays yours.</strong> Fakhri never asks for your Amazon password.</span></div>
            <button className="button button-primary dialog-primary" onClick={() => {
              setShowConnectDialog(false);
              notify("Amazon connection will be enabled after SP-API authorization is configured.");
            }}>Continue with Amazon <ArrowRight size={16} /></button>
            <button className="dialog-cancel" onClick={() => setShowConnectDialog(false)}>Maybe later</button>
            <div className="dialog-foot"><ShieldCheck size={13} /> Secure authorization · Read-only demo</div>
          </section>
        </div>
      )}

      {toast && <div className="toast-message"><Check size={16} /> {toast}</div>}
    </div>
  );
}
