# DeskFlow — Codex instructions

## Source of truth

Read `docs/PROGRESS.md`, `docs/RELEASE_PLAN.md`, and the relevant requirements, system design, database and API contracts before editing. For UI work also read the three UI documents and inspect the referenced PNGs. Approved business requirements override images and proposed defaults. Do not silently change scope. Resolve routine implementation details using documented defaults; record significant decisions and blockers. Ask only about genuinely blocking decisions. Work on the requested milestone, not the whole application at once.

## Stack and architecture

- Target Node 20.19.3, npm 10.8.2, Angular CLI 18.2.20 and Angular 18.2.x for the learning baseline. Verify package peer dependencies, pin compatible versions and commit lockfiles; never force peer resolution. Upgrade to supported versions before public deployment (R9).
- Traditional Angular NgModules, lazy feature routes, class-based guards/interceptors, RxJS 7, strict TypeScript and Reactive Forms. No standalone components, Signals or modern template control flow until R9. Angular Material + Tailwind CSS + SCSS; no Bootstrap. Use OnPush where appropriate.
- Express, TypeScript, Mongoose, MongoDB Atlas, server-managed sessions with connect-mongo, Argon2id, SMTP/Nodemailer, private attachments, Socket.IO and Chart.js/ng2-charts as their milestones require. Prefer simple direct imports, feature modules, controllers/services/models; avoid generic CRUD wrappers, microservices and premature abstractions.
- No MFA, remember-me, public registration or automatic administrator access bypass. No SSO or multi-tenancy in current scope.
- Backend validates all inputs, resource authorization and transitions. Use transactions for required audit events, atomic version checks for conflicts, idempotency for retriable creation, safe projections and scoped queries. Do not expose secrets or confidential content in logs, events or exports.

## Mandatory readability and comments

Backend code MUST include clear, useful English comments. Add JSDoc to important services, business functions and complex utilities; explain why validation, authorization, queries, aggregation, transactions, race prevention, jobs, error handling and edge cases work as they do. Explain non-obvious business rules and maintain comments with code changes. Avoid comments that merely repeat obvious statements. Frontend comments should explain non-obvious RxJS operator choices, cancellation, caching and state flows. Prefer conventional synchronous ngOnInit, AsyncPipe or takeUntil cleanup, no unnecessary nested subscriptions or god components.

## Mandatory formatting and quality

Use local Prettier, ESLint, EditorConfig and workspace VS Code settings. R1 must install compatible Prettier and prettier-plugin-tailwindcss; configure plugin and Tailwind config path, verify Angular template parsing and class sorting. Format every new/modified supported file with Prettier, then run format:check; do not just claim formatting. Avoid unrelated formatting churn. Root scripts: format, format:check, lint, typecheck, build, test (or documented per-workspace equivalents). Keep ESLint and Prettier compatible. Do not disable checks to hide failures. Report commands and actual results; if blocked, explicitly state not run. Test each release, including failures, permission boundaries and concurrency. Never commit credentials.

## UI/UX

Follow `docs/UI_UX_GUIDELINES.md`, `docs/DESIGN_SYSTEM.md`, `docs/SCREEN_SPECIFICATIONS.md` and the reference PNGs. Use consistent components and responsive layouts; handle loading, empty, error, disabled and success states. Images are inspiration, not business contracts. Remove Microsoft login and Remember me; use 10 MB attachment limit; requester cannot select final priority/team/assignee without permission. Capture browser screenshots when tooling exists and record deviations.

## Delivery workflow

1. Inspect existing files and milestone acceptance criteria.
2. Define or refine feature contracts and tests; implement the smallest coherent vertical slice.
3. Format, lint, typecheck, build and test relevant work. Verify UI where applicable.
4. Update `docs/PROGRESS.md` with actual status, decisions, commands/results, blockers and next milestone; update contracts if needed.
5. Explain changed files, execution flow, RxJS choices, alternatives, edge cases and how to run/debug. Keep learning explanations separate from production code. Do not mark unfinished or untested work complete.
