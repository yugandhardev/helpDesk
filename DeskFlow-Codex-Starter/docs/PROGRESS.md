# Progress

Release 1 (Project Foundation) is complete for local development. Release 2 implementation is pending.

## Finished requirements

- **R1.1–R1.3 and R1.9.** The frontend and backend share pinned npm dependencies and a lockfile. The strict Angular NgModule app builds with Angular Material, Tailwind and SCSS. Formatting, lint, type checking, production builds and baseline tests are runnable from the workspace root.
- **R1.4–R1.5.** Express serves `GET /api/v1/health` for process liveness and `GET /api/v1/ready` for database readiness. Local MongoDB is configured for DeskFlow and Compass at `mongodb://127.0.0.1:27017/deskflow`. Readiness returns HTTP 503 when the database is unavailable. [API contracts](API_CONTRACTS.md)
- **R1.6 and R1.8.** The application opens the lazy-loaded system status page at `/status`. The page checks the API through the Angular development proxy, shows failures and lets the user retry. Unknown URLs offer a route back to system status.
- **R1.7 and the foundation portion of NFR-01.** The application shell has a responsive sidebar and a keyboard-operable mobile drawer. The status page displays check-in-progress, success and error states. [Screen specifications](SCREEN_SPECIFICATIONS.md) · [Requirements](REQUIREMENTS.md)

## Release 1 milestone log

All entries verified on 2026-12-11.

| Milestone                         | Status   | Changes and verification                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1.1 Environment and dependencies | Complete | Verified Node 20.19.3, npm 10.8.2, Angular CLI 18.2.20 and Git 2.40.1.windows.1. Checked package engine and peer metadata with `npm view`, installed pinned direct dependencies, and verified the tree with `npm ls`. The first build exposed duplicate RxJS versions. Aligning the frontend with Angular CLI's RxJS 7.8.1 and running `npm dedupe --offline` resolved the conflict.                                       |
| R1.2 Repository and frontend      | Complete | Used the existing Git repository and set up npm workspaces and a shared lockfile. The Angular 18 application boots through `AppModule`, with strict TypeScript, template checking and SCSS. Production build passed.                                                                                                                                                                                                       |
| R1.3 Styling and quality          | Complete | Configured Angular Material, Tailwind, PostCSS, ESLint and Prettier. Tailwind Preflight is disabled to preserve Material defaults. Verified Angular template parsing and utility sorting with a deliberately unsorted class list, and inspected the rendered Material card and controls in Chrome.                                                                                                                         |
| R1.4 Backend                      | Complete | Added an Express TypeScript workspace, startup configuration, health endpoint and safe error responses. Typecheck, build, compiled startup and development watch startup passed. Supertest verified liveness, unknown routes and safe unexpected errors.                                                                                                                                                                   |
| R1.5 MongoDB                      | Complete | Local MongoDB replaces Atlas for R1 per project direction. The ignored `backend/.env` and the example use `mongodb://127.0.0.1:27017/deskflow`. Mongoose pinged the MongoDB 5.0.16 standalone server. The live readiness endpoint returned HTTP 200 with the local connection and HTTP 503 when started without the URI.                                                                                                   |
| R1.6 API integration              | Complete | Angular calls the relative `/api/v1/health` URL through the development proxy. Verified live success, the API-down state, and retry after an HTTP failure in the frontend tests.                                                                                                                                                                                                                                           |
| R1.7 Layouts                      | Complete | Added main and auth layouts and compared the main shell with reference 02. Captured Chrome screenshots at 1440×900, 820×960 and 390×844. Verified the skip link is keyboard reachable, Enter opens the mobile drawer, Escape closes it, and the page has no horizontal overflow at those sizes. The desktop menu hides the sidebar fully. The header and navigation expose the system status experience appropriate to R1. |
| R1.8 Routing                      | Complete | The root redirects to the lazy `/status` NgModule. The production build reports a separate lazy chunk. A browser test covers recovery from an unknown URL.                                                                                                                                                                                                                                                                 |
| R1.9 Baseline checks              | Complete | `npm run format`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm test` passed. ChromeHeadless passed 2 Angular tests and Node/Supertest passed 3 API tests. The README documents startup and local database configuration.                                                                                                                                                          |

## Resolved dependency baseline

- Angular, Material and CDK 18.2.14, Angular CLI and builder 18.2.20, TypeScript 5.5.4, RxJS 7.8.1 and Zone.js 0.14.10.
- Tailwind 3.4.19, PostCSS 8.5.6, Autoprefixer 10.4.21, Prettier 3.5.3, Tailwind Prettier plugin 0.6.14, ESLint 9.39.1 and Angular ESLint 18.4.3.
- Express 5.1.0, Mongoose 8.19.1, tsx 4.20.6 and Supertest 7.1.4.

## Next milestone

R2.1 adds employee identity, initial role setup, invitations, email/password sign-in and account lifecycle enforcement ([AUTH-01, AUTH-02 and AUTH-05](REQUIREMENTS.md#auth--identity-and-sessions-r2)). The [release plan](RELEASE_PLAN.md) calls for validating invitation, login and reset flows and enforcing active account status. Session management and CSRF follow in R2.2.

The current standalone MongoDB instance serves R1 readiness. A transaction-capable MongoDB deployment will be needed when implementing milestones that require transactions.
