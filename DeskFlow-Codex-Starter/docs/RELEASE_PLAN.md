# Nine-release implementation plan

Do not implement all releases in one task. Each milestone includes requirements, acceptance tests, comments, formatting and progress updates. Routine decisions may be refined without separate approval; record deviations. Gates require actual results, not claims.

| Milestone | Scope and requirement references                                | Acceptance gate                                                                                      |
| --------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| R1.1      | Verify local Node/npm/CLI/Git, peer compatibility               | record exact versions and supported dependency matrix                                                |
| R1.2      | Git/root scripts, NgModule Angular workspace, strict TS, SCSS   | app builds; no standalone/signals                                                                    |
| R1.3      | Material, Tailwind, PostCSS, Prettier plugin, ESLint, VS Code   | utility sorting and Material controls verified                                                       |
| R1.4      | Express TypeScript workspace, config, health                    | dev/build/start/typecheck, safe errors                                                               |
| R1.5      | Local MongoDB connection, env example, readiness                | connect to the local instance; missing URI reported, no secrets                                      |
| R1.6      | API proxy and Angular HttpClient health integration             | frontend calls relative API, handles error                                                           |
| R1.7      | auth/main layouts, responsive sidebar/header                    | compare references, keyboard/mobile check                                                            |
| R1.8      | lazy feature route skeletons only as needed                     | routing and not-found tested; no fake auth                                                           |
| R1.9      | lint/format/build/test scripts, baseline tests                  | checks run, README and progress current                                                              |
| R2.1      | AUTH-01/02/05, bootstrap roles and user identity                | invite/login/reset validation, active-state enforcement                                              |
| R2.2      | AUTH-03/04 sessions and CSRF                                    | idle/absolute expiry, revocation, rotation                                                           |
| R2.3      | RBAC-01–04, permission catalog, scope checks                    | mixed-role scope isolation, last-admin guard                                                         |
| R2.4      | AUTH-06 Angular forms/guards/interceptor/state                  | restore/deep link, concurrent 401, cross-tab sync                                                    |
| R3.1      | ORG-01–03 locations/users/departments/teams                     | validation, lifecycle, responsive forms                                                              |
| R3.2      | ORG-04–05 memberships/deactivation                              | dependencies and historical preservation                                                             |
| R3.3      | ORG-06 classification/routing                                   | precedence, fallback and availability                                                                |
| R3.4      | AUD-01 admin audit UI                                           | transactional audit, scoped filtering                                                                |
| R4.1      | INC-01/TKT-01/FORM-01/PRI-01 create/drafts                      | dynamic fields, idempotency, routing                                                                 |
| R4.2      | INC-02/ORG-07 queue, assignment, filters                        | URL state, concurrency, scoped action controls                                                       |
| R4.3      | COM-01 details/comments/files                                   | notes isolation, upload progress and cleanup plan                                                    |
| R4.4      | INC-03–05 lifecycle, related incidents                          | transition matrix, reopen rules, parent-child isolation; auto-close worker may await R6              |
| R5.1      | REQ-01–03 catalog/version/forms                                 | eligibility and immutable historical display                                                         |
| R5.2      | REQ-04/APR-01 single/sequential approvals                       | fallback, no self approval, stale decision handling                                                  |
| R5.3      | REQ-05–07 single fulfillment, cancellation/reapproval           | approval gate, material edits, completion audit                                                      |
| R6.1      | SLA-01 calendar/clock engine                                    | boundary, pause, holidays and clock snapshots                                                        |
| R6.2      | persistent jobs, auto-close/escalation/email retry              | restart/duplicate safe, no silent job loss                                                           |
| R6.3      | NOT-01 Socket.IO/notifications                                  | scoped events, reconnect recovery, unread state                                                      |
| R6.4      | KB-01 knowledge base                                            | search, scoped publishing, safe rendering                                                            |
| R7.1      | PRB problem/known error relationships                           | root cause and independent incident closure                                                          |
| R7.2      | CHG change management                                           | risk/approval/schedule/rollback/review                                                               |
| R7.3      | major incidents, advanced approvals/tasks                       | dependency graph, parallel/conditional decisions, partial failure                                    |
| R7.4      | RBAC-05 custom roles/delegation                                 | scoped granting, expiry without jobs                                                                 |
| R8.1      | RPT-01 reports, dashboard, feedback, exports                    | independent widget errors, scoped totals, job progress                                               |
| R8.2      | advanced RxJS/state, cache, bulk, offline/cross-tab             | dedup/invalidation, race/rollback, safe offline data                                                 |
| R8.3      | performance, security, accessibility, E2E, deployment prep      | regression suite, risk review, supported upgrade still required                                      |
| R9.1      | upgrade to supported Angular/Node/TS                            | verified compatibility and migration tests                                                           |
| R9.2      | incremental standalone, functional guards, Signals where useful | parity, no unnecessary rewrite, regression checks                                                    |
| R9.3      | production readiness verification                               | supported runtime, secrets, HTTPS, backups, monitoring and security review; MFA exclusion documented |

## Learning deliverables per milestone

Business requirement and edge cases; API/model contracts; actual backend/frontend files; execution walkthrough; operator/design choice rationale; tests and debugging; review notes. Prefer feature-sized slices. R1 has no production business feature; R2 may introduce minimal organization/role seed dependencies needed for authentication, expand in R3. Testing begins in R1 and is not deferred to R8.
