# Product Requirements Document (PRD)

## Amazon Seller Management Platform

| Document detail | Value |
|---|---|
| Status | Draft — product assumptions need confirmation |
| Version | 1.0 |
| Prepared for | Fakhri IT |
| Product type | Web-based SaaS for Amazon sellers |
| Date | 10 December 2026 |

## 1. Executive summary

The Amazon Seller Management Platform is a web application that helps Amazon sellers connect an authorized seller account and view core selling information in one dashboard. The initial product focuses on account access, listings, orders, inventory, basic reporting, and data export.

The platform is intended to help sellers understand their Amazon business more easily. It does not replace Amazon Seller Central and will only display or act on information made available through Amazon's approved authorization and APIs.

## 2. Important product assumption

This PRD assumes the product is a **seller-management SaaS tool**: each customer is an Amazon seller who connects their own Amazon account.

It is **not** a new multi-vendor marketplace where customers buy products from sellers on Fakhri IT's website. A consumer marketplace would need a different PRD covering buyers, seller onboarding, catalog ownership, checkout, payments, shipping, refunds, and marketplace operations.

## 3. Problem statement

Amazon sellers may need to switch between different pages and reports to understand their products, orders, and inventory. They need a straightforward place to review essential information, identify synchronization problems, and export data for their own workflows.

The first release should validate that sellers can safely connect their accounts and find the core information they need without introducing advanced analytics or automation too early.

## 4. Product goals

1. Let a user create and securely access a platform account.
2. Let a seller authorize an Amazon account using Amazon's supported authorization flow.
3. Show the seller's available listings, orders, and inventory data in a clear dashboard.
4. Make data searchable, filterable, and exportable where the connected Amazon API permits.
5. Clearly communicate connection and synchronization status, including actionable errors.
6. Keep each customer's data isolated from every other customer.

## 5. Non-goals for the MVP

- Building a separate consumer-facing marketplace or checkout.
- Replacing Amazon Seller Central.
- Amazon Ads campaign management or optimization.
- Automated repricing, listing changes, or inventory changes.
- AI-generated listing content.
- Keyword research or third-party marketplace data.
- Advanced profit-and-loss accounting or tax calculations.
- Subscription billing, unless required for the initial launch.
- Large-scale analytics infrastructure such as ClickHouse or TimescaleDB.

These features may be considered after the core product has been validated.

## 6. Target users

### Primary user: Amazon seller

- Owns or manages an Amazon seller account.
- Wants a quick overview of business data.
- Needs to find particular orders or listings and export records.
- May not be a technical user.

### Later user: seller team member

- Is invited by a seller account owner.
- Needs access to selected workspace information.
- Requires role-based permissions.

Team invitations and fine-grained permissions are optional for the MVP and should be included only if early customers require them.

## 7. Main user journeys

### 7.1 Create an account and sign in

1. User creates a platform account.
2. User verifies their email if email verification is enabled.
3. User signs in and reaches their private workspace.
4. User can sign out and request a password reset.

### 7.2 Connect an Amazon seller account

1. User selects **Connect Amazon account**.
2. The platform redirects the user through Amazon's supported authorization flow.
3. The user reviews and grants the requested permissions on Amazon.
4. Amazon returns the user to the platform.
5. The platform displays whether the connection succeeded and when data will be available.
6. The user can disconnect the account.

The platform must never ask the user to enter or share their Amazon password.

### 7.3 Review seller data

1. User opens the dashboard.
2. User sees the latest available overview and last synchronization time.
3. User opens listings, orders, or inventory.
4. User searches, filters, paginates, and optionally exports the visible data.
5. If data is unavailable, the platform explains whether the account is not connected, still syncing, or has encountered an error.

## 8. Functional requirements

### 8.1 Authentication and workspace

- Users can register, sign in, sign out, and reset their password.
- A user can access only their own workspace and authorized seller accounts.
- The application must enforce workspace ownership on the server for every protected operation.
- The interface must provide useful empty, loading, success, and error states.
- Multi-factor authentication for the platform account is a security enhancement; it is separate from Amazon's own MFA.

### 8.2 Amazon account connection

- Use Amazon's supported authorization mechanism, such as Login with Amazon, together with the applicable Selling Partner API authorization flow.
- Request only the permissions needed for explicitly supported product features.
- Show connection status and the connected marketplace/region when available.
- Provide a way to disconnect and revoke or delete stored authorization data according to the product's retention policy.
- Handle denied authorization, expired/revoked access, API throttling, and temporary Amazon errors with clear status messages.
- Amazon API access, scopes, data availability, and production use are subject to Amazon's current developer requirements and approvals.

### 8.3 Dashboard

- Show a concise overview of supported seller data.
- Show the last successful synchronization time and current sync state.
- Do not display a metric as zero when its data is missing or has not yet loaded.
- Include navigation to listings, orders, inventory, and account settings.

The exact dashboard metrics should be finalized after confirming which Amazon data and API permissions are available for the intended sellers.

### 8.4 Listings

- Display available listing data returned for the connected seller account.
- Support pagination and basic search/filtering where the underlying data supports it.
- Show a useful empty state if no listing data is available.
- MVP is read-only; listing edits are out of scope.

### 8.5 Orders

- Display available order data returned for the connected seller account.
- Support date/status filters and pagination where supported.
- Avoid exposing personal or sensitive order information unless it is necessary, approved, and permitted.
- MVP is read-only; order fulfilment actions are out of scope.

### 8.6 Inventory

- Display available inventory data and its last updated time.
- Make the marketplace/region clear where relevant.
- MVP is read-only; inventory updates and automated replenishment are out of scope.

### 8.7 Data export

- Allow CSV export for supported listings, orders, and inventory views.
- Export only data the user is authorized to access.
- Use clear filenames and include the selected filters or date range where practical.
- Large exports should be generated as background jobs rather than held open in a web request.

### 8.8 Synchronization and errors

- Synchronization must not block normal page requests for long periods.
- Store sync status, start/end time, and a safe user-facing failure summary.
- Retry transient errors with limits and backoff; do not retry permanent authorization failures indefinitely.
- Make processing safe against duplicate records when jobs are retried.
- Do not include access tokens, secrets, or unnecessary personal data in application logs.

## 9. MVP acceptance criteria

The MVP is ready for a controlled pilot when:

1. A user can register, sign in, sign out, and reset their password.
2. A user can connect and disconnect an Amazon account through the approved flow.
3. An unauthenticated user cannot access protected pages or APIs.
4. One workspace cannot read another workspace's records by changing a URL or request parameter.
5. The dashboard communicates loading, empty, connected, disconnected, and failed-sync states.
6. Supported listing, order, and inventory data can be viewed and paginated.
7. CSV export includes only the selected account's authorized data.
8. A temporary sync failure is visible and can be retried safely.
9. Automated tests cover authentication boundaries, workspace isolation, and core data/API behavior.
10. Production secrets are configured outside source control, and HTTPS is enabled.

## 10. Recommended technical architecture

### MVP architecture

```text
Browser
  -> Next.js application (UI and server endpoints, running on Node.js)
  -> PostgreSQL database through Prisma
  -> Amazon authorization and approved Selling Partner APIs

Long-running synchronization/export jobs (when introduced)
  -> Redis + BullMQ
  -> Separate Node.js worker process
```

### Recommended stack

| Area | Recommendation | Why |
|---|---|---|
| Language | TypeScript | Shared types and safer changes across UI and server code |
| Web application | Next.js with App Router | Routing, server-rendered pages, and server endpoints in one MVP application |
| UI | React, Tailwind CSS, shadcn/ui | Reusable interface components and rapid dashboard development |
| Backend for MVP | Next.js Route Handlers and server-side service modules on Node.js | Node.js is the backend runtime; a second API server is not required initially |
| Validation | Zod | Validate incoming data at API boundaries |
| Database | PostgreSQL | Relational storage for users, workspaces, connections, and synchronized records |
| Database access | Prisma | Schema management, migrations, and typed queries |
| Authentication | Auth.js or another reviewed session-based solution | User sign-in and protected application pages |
| Background processing | BullMQ + Redis, added when needed | Reliable retries and long-running sync/export jobs |
| File storage | S3-compatible storage, added when needed | Store generated reports or uploaded files without relying on application disk |
| Error monitoring | Sentry or equivalent | Detect production errors and diagnose failures |
| Testing | Existing framework selected by the implementation team | Unit and integration coverage for core flows |

### Is a separate Node.js backend needed?

Not for the initial MVP. Next.js can serve the UI and backend endpoints while running on Node.js. Keep business logic in server-only service modules so it can later be reused by a worker or moved into a dedicated API.

Consider a separate NestJS or Fastify API later if the product needs independent mobile/partner APIs, multiple backend teams, or substantially more complex domain services. Avoid maintaining two backend applications before there is a clear need.

### Hosting notes

- A managed Next.js host can be used for the web application if its runtime, execution limits, and data-region requirements fit the product.
- Run long-lived workers separately from serverless web requests.
- Use managed PostgreSQL for production; add managed Redis only when background jobs are introduced.
- Select hosting based on Amazon integration requirements, customer data location, availability, backups, and operational capability.

## 11. Data and security requirements

- Use HTTPS for all production traffic.
- Store passwords using a recognized password-hashing solution if password authentication is used; never store plaintext passwords.
- Protect Amazon authorization tokens using a suitable encryption/key-management approach. Restrict access to the keys and secrets.
- Store secrets in a managed secret store or protected deployment configuration, never in source code.
- Apply tenant/workspace authorization on the server for every data access.
- Use least-privilege Amazon permissions and request only the data the feature needs.
- Redact tokens and sensitive data from logs, errors, analytics, and support tooling.
- Define retention, account disconnection, deletion, backup, and incident-response procedures before public launch.
- Review Amazon's current policies and applicable privacy/legal requirements before production use.

## 12. Phased delivery

### Phase 0 — Product and integration validation

- Confirm this is a seller-management SaaS, not a consumer marketplace.
- Interview target sellers and identify the first required workflow.
- Confirm target Amazon marketplaces/regions and required data.
- Review Amazon developer registration, API access, authorization, and approval requirements.
- Create initial data model and clickable dashboard prototype.

### Phase 1 — Secure MVP foundation

- User authentication and private workspaces.
- Core dashboard shell and account settings.
- PostgreSQL/Prisma setup and migrations.
- Amazon authorization integration in the permitted development environment.
- Read-only listings, orders, and inventory experience for the approved scope.
- Basic CSV export, logging, error monitoring, and focused tests.

### Phase 2 — Reliable operations

- Separate Node.js worker.
- Redis and BullMQ for synchronization and larger exports.
- Retries, job status, and operational alerts.
- Managed file storage if report files are required.
- Optional team invitations and role-based permissions.

### Phase 3 — Expansion

- Ads API, advanced analytics, notifications, billing, AI suggestions, or other integrations only after customer validation and required approvals.

## 13. Risks and dependencies

| Risk/dependency | Impact | Mitigation |
|---|---|---|
| Amazon API access or approval is unavailable or delayed | Core integration cannot launch as planned | Validate the application and permissions early; prototype with permitted test data |
| API limits or data availability differ by marketplace | Some views or metrics may be incomplete | Confirm each endpoint and region; show timestamps and missing-data states |
| Token compromise | Seller account data may be exposed | Encrypt tokens, minimize access, redact logs, rotate secrets, and define incident procedures |
| Cross-tenant authorization defect | One seller may access another seller's data | Enforce ownership server-side and test isolation at API boundaries |
| Scope grows before core workflows are validated | Delayed and more expensive MVP | Keep Ads, AI, billing, and advanced analytics out of the first release |
| Long-running sync exceeds web request limits | Incomplete or unreliable sync | Move long-running work to a separate worker when required |

## 14. Decisions still required

These product decisions cannot be confirmed from the currently empty project folder:

1. Is the target product definitely a seller-management SaaS rather than a new marketplace?
2. Which Amazon marketplace regions should be supported first?
3. Which seller data is essential for the first pilot: listings, orders, inventory, or something else?
4. Is the first release read-only, or must it change listings/inventory?
5. Will the pilot be free/internal, or does it require subscription billing?
6. Are team members and role-based permissions required at launch?
7. What hosting region and data-retention policy are required?

## 15. Definition of MVP success

The MVP is successful when a small group of target sellers can securely connect an eligible account, reliably find the agreed core data, understand synchronization status, and complete their chosen workflow without needing manual help for routine operations.

Quantitative targets for activation, sync reliability, and support volume should be set after pilot users and baseline measurements are known.
