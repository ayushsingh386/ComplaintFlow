# ComplaintFlow — Implementation Plan

## Scope and approach

Build a complete, polished responsive complaint-management frontend for the college mini-project demonstration. Use Next.js App Router with static export, React, TypeScript, Tailwind CSS, reusable shadcn-style UI primitives, Lucide icons, Recharts, and Sonner toasts. Supabase Auth now provides real email/password sign-up, sign-in, sign-out, email confirmation, and password recovery. Complaint records, notifications, and preferences remain realistic seeded data persisted to browser localStorage; no complaint database or server API has been connected. Keep data access behind typed repository/service functions so the mock adapter can later be replaced with Supabase/PostgreSQL APIs. Do not enable a managed server or database in this initial frontend-only stage.

The app has demo User and Admin roles. Login, registration, forgot-password, password-reset completion, and password visibility use Supabase Auth with client-side validation. User/Admin access is derived from Supabase app_metadata.role; Admin must be provisioned as a trusted claim outside the client. The user workspace includes a dashboard, new complaint form, complaint list/detail, notifications, and profile. The admin workspace includes dashboard analytics, all-complaints management, complaint detail/actions, notifications, user management, and settings. Shared app-shell navigation is role-aware and collapses into a mobile drawer. Complaint records, comments, status history, attachments metadata, notifications, and user profile/preferences are typed and stored through a local mock repository.

All requested interactions are represented: submit a complaint and generate its ID; search, filter, sort, and paginate; view status history and comments; add a reply; for admins assign staff, add internal notes, change priority/status, and resolve/reject complaints; update dashboard figures/charts from current data; mark notifications read; export filtered analytics as CSV; switch theme; edit profile; and log out. File selection will be supported in the form and shown as attachment metadata in this mock-only version rather than uploaded to a server. Use clear empty, validation, loading, and confirmation states.

## Design direction

Three visual directions considered: **Indigo Operations Console** (0.06), a restrained enterprise command center with clear data hierarchy; **Civic Service Journal** (0.04), a warmer editorial public-service aesthetic; **Campus Helpdesk Workspace** (0.03), a brighter student-first dashboard. Choose **Indigo Operations Console**, matching the requested indigo/blue SaaS palette, white surfaces, subtle gray sections, rounded cards, and soft shadows.

- **Design Movement:** Contemporary enterprise SaaS dashboard, using calm operational UI rather than a consumer landing-page style.
- **Core Principles:** High information clarity; status and urgency visible at a glance; consistent and accessible controls; compact but breathable layouts that adapt cleanly to mobile.
- **Color Philosophy:** Indigo anchors navigation and primary actions; blue supports informational states; green/amber/red are reserved for outcome and urgency meaning; white and cool gray keep dense data legible.
- **Layout Paradigm:** Persistent narrow desktop rail/sidebar with a flexible content canvas; page-level headings and action rows; dashboard metrics and charts grouped by decision relevance; mobile navigation becomes a drawer.
- **Signature Elements:** A small indigo-to-blue mark formed from overlapping message/check shapes; compact colored status/priority pills; a vertical, softly connected status-history rail.
- **Interaction Philosophy:** Immediate, reversible feedback for routine actions; confirmation for destructive or consequential admin actions; toast feedback and inline validation; keyboard-visible focus and touch-friendly mobile targets.
- **Animation:** Brief 150–220ms easing for drawer, hover, dropdown, and state transitions; restrained chart entrance; respect reduced-motion preferences; no persistent decorative motion.
- **Typography System:** Geist Sans (or system sans fallback) for interface and data; strong compact page titles, medium-weight card labels, tabular numerals for metrics, and readable body copy with consistent line-height.
- **Brand Essence:** The campus service desk that makes every report traceable and actionable. Personality: dependable, clear, responsive.
- **Brand Voice:** Direct and reassuring; action-oriented without bureaucratic language. Examples: “Every report has a next step.” “Your update is saved to the complaint timeline.”
- **Wordmark & Logo:** Custom compact speech-bubble/check symbol paired with the ComplaintFlow wordmark, drawn with CSS/SVG rather than an unmodified icon beside default text.
- **Signature Brand Color:** Indigo `#4F46E5`, supported by deep navy `#111827` and cool gray surfaces.

## Routes and project structure

- `src/app/` — App Router pages for `/login`, `/register`, `/forgot-password`, `/dashboard`, `/complaints`, `/complaints/new`, `/complaints/detail?id=<complaintId>`, `/notifications`, `/profile`, `/admin/dashboard`, `/admin/complaints`, `/admin/analytics`, `/admin/users`, and `/admin/settings`; root redirects to the correct demo entry/workspace.
- `src/components/layout/` — shared responsive sidebar, top bar, breadcrumbs, role-aware navigation, mobile drawer, theme menu, and account menu.
- `src/components/ui/` — small reusable accessible controls (buttons, cards, badges, inputs, select, textarea, dialog, table, tabs, empty state, skeleton) styled consistently with Tailwind.
- `src/components/complaints/` — complaint form, list/table and mobile cards, filters, status/priority badges, detail header, timeline, comments, admin action panel, attachment display.
- `src/components/dashboard/` — metric cards, trend/category/status charts, activity and recent-complaint sections.
- `src/lib/` — typed domain model and enums; mock seed data; localStorage-backed repository; derived analytics; CSV utility; validation and formatting helpers; role/session/theme utilities.
- `src/app/globals.css` and `tailwind.config.ts` — tokens, typography, theme variables, and responsive styling.
- `public/manus-routes.json` — full source route manifest, served before the first dev-server start.
- `tests/` — targeted tests for complaint transitions, derived statistics, and CSV serialization where the selected toolchain supports them.

## Runtime and dependencies

Use Next.js static export, React, and TypeScript on port 3000 for the development preview and produce the production site under `out/`. Add Tailwind CSS and PostCSS, `lucide-react`, `recharts`, and `sonner`; implement focused reusable UI primitives in-project instead of depending on a generated external shadcn scaffold. Use a package-manager version pinned in `package.json`, with lifecycle permissions checked in before the first install. The Supabase JS SDK and protected NEXT_PUBLIC_SUPABASE_URL/NEXT_PUBLIC_SUPABASE_ANON_KEY settings are required for authentication; never commit project keys to source control. Declare the app as a foreground managed development command after meaningful pages exist, then verify the preview responds over HTTP.

## Delivery boundary

Deliver the working development preview and source in the initialized ComplaintFlow project. Real Supabase credentials are required to sign in; the signed-in Supabase user receives User access unless its trusted app_metadata.role is admin. Data remains local to the browser and may be cleared; complaint data remains browser-local and is not protected by server-side row-level security; Supabase controls identity/password recovery, and email delivery follows the Supabase project configuration. Keep the data-service seam explicit for a later Supabase/PostgreSQL implementation. Do not publish unless separately requested.
