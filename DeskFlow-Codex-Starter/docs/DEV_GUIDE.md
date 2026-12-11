# Developer guide

## Baseline and setup

Target Windows VS Code terminal or equivalent: Node 20.19.3, npm 10.8.2, Angular CLI 18.2.20. Verify with `node -v`, `npm -v`, `ng version`, `git --version`. This package was assembled without installing application dependencies; Codex must verify actual package compatibility in R1. Angular 18/Node 20 are learning baselines, not production targets. Prefer pinned compatible packages and lockfiles; do not use --force or --legacy-peer-deps to hide incompatibility.

From root, proposed CLI command (verify flags first): `npx --yes --package @angular/cli@18.2.20 ng new frontend --routing --style=scss --standalone=false --strict --skip-git`. Ensure AppModule bootstraps AppComponent. Use Angular Material matching Angular 18, Tailwind CSS 3.4.x as compatibility candidate with PostCSS/autoprefixer, SCSS and compatible Prettier 3/plugin. Disable or carefully scope Preflight to avoid Material conflicts; verify computed styles. Configure Tailwind content scanning `./src/**/*.{html,ts}` and class sorting plugin with correct config path. Do not invent installed versions: record actual resolved versions.

Create backend workspace with Express, TypeScript NodeNext ESM and Mongoose; `tsx watch src/server.ts`, `tsc`, `node dist/server.js`, `tsc --noEmit`. Use compatible Express release and types, validate Node engine constraints. Add sessions, Argon2id, SMTP and attachments in corresponding release, not all at setup. Use `.js` relative import specifiers for NodeNext emitted ESM. Configure strict TS. Root scripts may use npm workspaces or documented workspace commands; avoid duplicate dependency trees without reason.

## Environment example (create backend/.env.example during R1)

```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/deskflow
SESSION_SECRET=
APP_ORIGIN=http://localhost:4200
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

Only require variables when needed; no default production secrets. Use the local MongoDB service for Release 1 and connect Compass with the same URI. When a later milestone needs transactions, verify that its MongoDB deployment supports them. No real credentials in examples. SMTP development may use test transport; do not claim actual email sent without verification.

Angular proxy `/api` to localhost:3000; WS proxy when introduced. Relative `/api/v1` frontend URLs. Dev cookie may omit Secure only on local HTTP; production HTTPS mandatory. CSRF configuration must match Angular header/cookie naming and actual session policy.

## Commands to establish in R1

- Root `npm run format`, `npm run format:check` using local Prettier; target changed files to avoid unrelated churn.
- Frontend `npm start`, `npm run build`, `npm test`, lint and typecheck scripts.
- Backend `npm run dev`, `npm run build`, `npm start`, `npm run typecheck`, `npm test`, lint.
- Root aggregate scripts or documented per-workspace equivalents. Record exact runnable commands after setup.

Install recommended VS Code extensions; open repository root so settings apply. Check Prettier output, ESLint output, Angular template diagnostics. Configure ESLint to avoid formatting conflicts. No dependency upgrades unrelated to milestone. For errors inspect network tab, API logs (redacted), DB readiness, RxJS subscriptions and route query params. For 401 vs 403 distinguish identity from permission. Check stale version 409 and reload current state.
