# API contracts — initial conventions and endpoint inventory

Base `/api/v1`, JSON except uploads/downloads. Same-origin cookie credentials, CSRF header for mutations, no bearer token in localStorage. All IDs opaque strings, times ISO 8601 UTC. Contracts below are baseline proposals; finalize request/response types and OpenAPI per milestone before coding.

Success: `{ "success": true, "message": "OK", "data": {}, "meta": {} }` (meta only when useful). List data array, meta `{page,limit,total,totalPages}`. Error `{ "success": false, "code": "TICKET_VERSION_CONFLICT", "message": "Record changed", "details": [] }` safe field errors only; optional correlation ID. 204 no body. 400 invalid input, 401 missing/expired auth, 403 denied, 404 missing/concealed resource, 409 stale/duplicate/business conflict, 429 throttled with retry guidance, 500 generic error. 201 creation, 200 retrieval/update. Never disclose confidential existence in errors.

Lists: `page=1&limit=20&search=&sortBy=updatedAt&sortOrder=desc` (max 100), allowlisted filters/sorts, deterministic `_id` tie breaker. Ticket filters type/status/priority/departmentId/teamId/assignedAgentId/categoryId/locationId/date range. Scope before counts and pagination. Idempotency-Key on creation/retriable actions; expectedVersion on mutable business actions. Return updated resource/version. Same key + different payload -> conflict. No arbitrary status patch; use transition action.

| Release | Method and path | Input / result / policy |
| --- | --- | --- |
| 1 | GET /health | process health; no secrets |
| 1 | GET /ready | database readiness; 503 if unavailable |
| 2 | POST /auth/login | email,password → identity/session; set cookie |
| 2 | GET /auth/me | user, scoped effective grants, expiry metadata; no idle touch |
| 2 | POST /auth/logout, /auth/logout-all | revoke current/all; clear cookie |
| 2 | POST /auth/session/extend | still-valid session → expiry metadata |
| 2 | POST /auth/invitation/accept | token,password → activation |
| 2 | POST /auth/forgot-password | email → generic acknowledgement |
| 2 | POST /auth/reset-password | token,password → revoke sessions |
| 2 | POST /auth/change-password | currentPassword,newPassword → rotate session |
| 2 | GET /auth/sessions; DELETE /auth/sessions/:id | own sessions, revoke selected |
| 2–3 | GET/POST /users; GET/PATCH /users/:id | scoped employee list/create/update |
| 2–3 | POST /users/:id/invite, /suspend, /deactivate, /reactivate | reason and version where applicable |
| 2 | GET /roles, /permissions; POST /role-assignments; DELETE /role-assignments/:id | authorized grant/revoke; scope mandatory |
| 3 | GET/POST /locations, /departments, /teams, /categories, /routing-rules | scoped list/create |
| 3 | GET/PATCH /departments/:id, /teams/:id, /locations/:id | detail/update with version |
| 3 | GET /departments/:id/teams | scoped dependent dropdown |
| 3 | GET /teams/:id/members; POST /teams/:id/members; DELETE /teams/:id/members/:userId | membership policy |
| 3 | GET /departments/:id/deactivation-preview; POST /departments/:id/deactivate | dependencies; revalidate on commit; same pattern for teams/locations |
| 3 | POST /departments/:id/activate; POST /teams/:id/activate; PATCH /teams/:id/availability | dependency checks |
| 3 | GET /audit | scoped search, entity/action/date filters |
| 4 | GET /tickets; GET /tickets/:id | scoped list/detail; allowedActions from backend |
| 4 | POST /incidents | classification, subject, description, reported impact/urgency, fields, formVersion, attachmentIds; server routes |
| 4 | POST /tickets/:id/assign, /claim, /transfer, /transition, /priority | version, target and reason as required |
| 4 | GET/POST /tickets/:id/comments | public/internal visibility checks |
| 4 | GET /tickets/:id/activities; POST /tickets/:id/relationships | scoped timeline/link validation |
| 4 | POST /attachments; GET /attachments/:id/download; DELETE /attachments/:id | private staged upload/download/delete eligible staged files |
| 4 | GET/POST /drafts; PATCH/DELETE /drafts/:id | owner-only, versioned autosave |
| 5 | GET /catalog; GET /catalog/:id | eligible published items and schema/version |
| 5 | POST /catalog-items; PATCH /catalog-items/:id; POST /catalog-items/:id/publish | draft/version publishing |
| 5 | POST /service-requests | catalogVersionId, fields, attachments, idempotency key |
| 5 | GET /approvals; POST /approvals/:id/decision | approve/reject, reason/version, authorized approver |
| 5 | GET /tickets/:id/tasks; POST /tasks/:id/transition | version, outcome, dependency/approval checks |
| 6 | GET/POST/PATCH /sla-policies, /business-calendars | scoped configuration; concrete item routes in R6 |
| 6 | GET /tickets/:id/sla; GET /notifications; POST /notifications/:id/read | authorized clock/status and unread state |
| 6 | GET/POST /knowledge-articles; PATCH /knowledge-articles/:id | scoped article publication |
| 7 | POST /problems, /changes; POST /tickets/:id/relationships | type-specific plans and transitions |
| 8 | GET /reports/:metric; POST /exports; GET /exports/:id; POST /exports/:id/cancel | scoped aggregation/job status and authorized download |
| 8 | POST /tickets/:id/feedback | eligible requester, rating 1–5 |

Example assignment body: `{ "agentId": "opaque-id", "expectedVersion": 4, "reason": "Workload reassignment" }`. Verify current actor scope, confidentiality, active assignee membership, valid status/version, audit transaction. Return 409 if stale; client reloads, never silently retries a conflicting write.

WebSocket events (R6): `ticket.updated`, `notification.created`, `authorization.changed`, `session.revoked`, `job.updated`. Envelope `{eventId,type,resourceId,version,occurredAt}` plus minimum authorized payload. Authenticate handshake and authorize subscriptions/delivery; no confidential body in generic broadcast; reconnect refetch, dedup eventId, ignore older versions. REST remains authoritative.
