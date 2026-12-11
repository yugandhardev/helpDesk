# Screen specifications and visual references

Six generated PNGs are supplied under `design/references/`. They are static desktop concepts, not approved pixel-perfect designs or functional prototypes. Requirements override every mockup discrepancy. Reference 02 is a dashboard-based shell illustration, not a separate empty shell. Normalize navigation, icon placement, sample user names and tokens across references.

| Screen / release | Route / layout | Reference |
| --- | --- | --- |
| UI-AUTH-01 / R2 | /login, auth shell | [01-login](design/references/01-login.png) |
| UI-SHELL-01 / R1 | main layout, child router outlet | [02-application-shell](design/references/02-application-shell.png) |
| UI-DASH-01 / R8 (shell R1) | /dashboard | [03-dashboard](design/references/03-dashboard.png) |
| UI-TKT-01 / R4 | /tickets or /incidents | [04-ticket-queue](design/references/04-ticket-queue.png) |
| UI-TKT-02 / R4 | /tickets/:id | [05-ticket-details](design/references/05-ticket-details.png) |
| UI-INC-01 / R4 | /incidents/create | [06-create-incident](design/references/06-create-incident.png) |

## Login

Split white form and light blue illustration on desktop, form only/stacked on mobile. Work email, password visibility toggle, sign in, forgot password, contact administrator. Remove Remember me and Microsoft sign-in shown in image; no registration/MFA. Generic auth error, pending submit protection, valid-session redirect; invitation/reset screens use same shell.

## Application shell and dashboard

Navy sidebar, brand, collapse, top bar, profile/session menu, authorized navigation, breadcrumb and content outlet. Mobile drawer, keyboard focus, skip link. Dashboard widgets scoped by role, date filter, ticket trends/status, assigned work and permitted quick actions. Independent loading/errors, preserve refresh data, no pretend metrics or enabled future features. Charts get text alternatives and verified totals. R1 shell can use clearly labeled placeholders; analytics arrive R8.

## Queue

Title, create action, scoped counters, search/status tabs, advanced filters (type, department, team, priority, category, location, assignee, date), sorting and server pagination. Columns ID, subject, requester where allowed, priority, status, assignee, SLA when implemented, updated time. Page default 20 despite image showing 10. URL query parameters, reset page when filters change, refresh/back/forward restore, stable order, cancellable reads. Permission-scoped bulk actions, confirmation, partial results. Skeleton first load, error retry, empty state, mobile cards or accessible scroll. SLA columns only when real SLA supported.

## Ticket details

Breadcrumb, ID/subject/status, permission-scoped action bar, conversation/details/related/history and approval/SLA tabs only where applicable. Main conversation plus properties sidebar; mobile stacked or drawer. Public reply vs internal note visually distinct, requester never receives internal notes. Attachments private, 10 MB not 25 MB in image. Show support department separately from requester department. Assignment/priority/transition controls use backend eligibility, version conflicts refresh; activity timeline; accessible compose, draft, upload progress/cancel. Do not show fake timer or approvals on incident if not applicable.

## Create incident

Title, subject/description, requester (self fixed unless authorized on-behalf), support department/category/subcategory, affected service/location, reported impact/urgency, optional issue start, dynamic category fields, attachments. Image shows team/assignee/priority selectors: ordinary requester must not control them; server routes and calculates priority, staff override only with permission. Required/conditional validation, draft autosave, unsaved warning, duplicate-submit prevention and idempotency, stale schema recovery. Five files per upload, 10 MB each; server checks content/type. Responsive two columns to one. Cancel and submit actions, success navigation.

## Remaining screens (design at milestone)

R2 invitation, forgot/reset/change password, session list/warning; R3 employee/department/team/location list and forms, membership, routing, deactivation preview, audit; R5 catalog cards/search, version editor, dynamic request, approval inbox/detail, fulfillment; R6 SLA policy/calendar/monitor, notifications, knowledge articles; R7 problem/change forms, schedule/review, major incident, task dependencies, role editor/delegation; R8 reports/export progress, feedback and dashboards. Each uses same shell/tokens and defines route, permissions, actions, fields, loading/error/empty, mobile and reference before implementation. No nonexistent image paths are claimed for these screens.
