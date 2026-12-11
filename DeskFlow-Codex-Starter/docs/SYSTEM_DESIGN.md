# System design

## Architecture

Single repository, frontend and backend independent workspaces, root formatting scripts. Modular monolith: Angular browser → same-origin `/api/v1` REST / authenticated Socket.IO → Express routes → auth/validation → controller → domain service → Mongoose → MongoDB Atlas. Private file storage and SMTP adapters; persistent worker for jobs in later release. No microservices, CQRS, generic repository or factory DI. Use direct imports and narrowly scoped services. Central HTTP error mapping is proposed for consistent responses; keep it minimal.

## Frontend

`src/app/core` authentication, authorization, guards, interceptors, navigation, singletons; `shared` reusable components/directives/pipes/validators; `layouts` auth/main shells; `features` lazy NgModules for auth, dashboard, users, roles, departments, teams, locations, categories, incidents, service-catalog, service-requests, problems, changes, approvals, SLA, knowledge-base, notifications, reports, audit. Each feature uses pages, components, services, models and utilities as needed, feature routing and module. No future feature code until needed. SharedModule does not re-provide singleton services. Class guards/interceptors; use UrlTree for redirects, no blind 403 logout. Use strict TypeScript and templates, Reactive Forms, OnPush where appropriate, Angular Material + Tailwind + SCSS. Avoid standalone/signals/@if until R9.

State: local component fields, form state, URL query params for filters (normalize, dedupe, reset page on filter changes, restore back/forward/refresh), AuthService reactive identity, PermissionService scoped grants, feature service for shared state only where necessary. HTTP cold observables: shareReplay with explicit lifetime and invalidation; do not assume refCount clears completed HTTP cache. switchMap reads/search, exhaustMap duplicate submit/poll triggers, concatMap ordered writes, bounded mergeMap bulk independent operations; catchError inside polling, preserve old data, stop on destroy. Handle loading/refresh/error/empty independently. Use stable cache keys including relevant scope and clear on logout/revocation; no unauthorized persistent caching. Explain imperative vs declarative alternatives in learning notes, ship one maintainable implementation.

## Backend

`src/config`, `database`, `middleware`, `modules/<feature>/{*.routes,*.controller,*.service,*.model,*.validation,*.types}.ts`, `shared/{errors,types,constants,utilities}`, `jobs`, `realtime`, `app.ts`, `server.ts`. Create folders only as needed. Routes wire middleware, controllers translate HTTP, services enforce domain rules/transactions, models hold schemas/indexes. Validate runtime input explicitly; TypeScript alone not validation. Use allowlisted updates and projections, ObjectId validation, no raw user query operators. Central minimal error mapping, safe unexpected errors, correlation IDs, no secrets. Graceful shutdown and readiness checks.

## Authentication and authorization

Session store is shared MongoDB; cookie opaque HttpOnly, Secure in production, appropriate SameSite, scoped path, CSRF token and origin validation for mutations. Rotate identifiers, enforce expiry and account state on server even if cookie/store TTL remains. Distinguish idle-touch user actions from automatic GET polling, session restore and WS. Session policy tightens on role elevation; reauthenticate where necessary. Auth state initializing/authenticated/anonymous/error. Permission check joins action with scope within each grant; evaluate active memberships and resource predicates, confidentiality, assignment and status. List queries apply same access policy before count/page. No role name checks as sole authorization. Role changes invalidate authorization and socket subscriptions; verify at event delivery. Recheck before critical commit using atomic predicates/transactions where needed.

## Tickets and forms

Common ticket identity with discriminated type-specific details; separate lifecycle policies, no monolithic component. Versioned immutable form/catalog schemas and approval plans, current security always enforced. Use allowlisted field types/conditions, validate dependency graph and values on backend. Draft version conflicts prompt revalidation. Attachments staged under authenticated owner, authorized linking/download, size/type/content verification, private storage, cleanup jobs. Store rich text sanitized or plain text initially.

## Reliability

Atomic conditional updates with version, 409 stale response; idempotency key scoped to actor/action with payload fingerprint and stored result; reject same key different payload. Multi-document changes and mandatory audit in transaction, retry transient transaction failures safely. MongoDB deployment must support transactions. For durable notifications/job side effects use persisted job/outbox records in same transaction and retry with stable dedup keys; no sending email before commit. R2 invitations need durable retry or explicit resend state; R4/R5 automatic closure may be staged until R6 worker, document limitation. Worker leases, retry/backoff, dead-letter state, recovery after restart, no browser timer as authority. Socket events after commit, scoped delivery, minimal payload, reconnect refetch; revoke subscriptions on access changes. Store UTC, business calendar calculations timezone-aware.

## Deployment and testing

Local Angular proxy to backend, same-origin deployment preferred. Validate environment at boot; never expose server secrets in frontend. CI runs formatting, lint, typecheck, builds, unit/integration/E2E; use Jasmine/Karma for Angular baseline, Supertest with compatible runner backend, Playwright for browser flows. Test authorization and concurrency on transaction-capable database. R8 security/performance review; R9 upgrade unsupported Angular/Node/tooling before public production. MFA excluded by product decision; record production security risk. No deployment claim without actual environment verification.
