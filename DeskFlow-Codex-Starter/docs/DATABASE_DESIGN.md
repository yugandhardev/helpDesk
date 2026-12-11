# Database design — progressive baseline

MongoDB Atlas + Mongoose. This is a logical design, not an implemented schema. Refine field constraints, transaction predicates and indexes before each release. Use ObjectId internal identifiers, immutable public ticket numbers, UTC timestamps, version integers, explicit status enums. Store bounded snapshots embedded; growing histories/comments/tasks as references. Use unique indexes for invariants, normalize email/name keys, never hard delete referenced business entities.

| Collection | Key fields / relationships | Proposed indexes |
| --- | --- | --- |
| organizations | name, timezone, settings | singleton key unique |
| locations | organizationId, code, name, status | org+code unique |
| departments | orgId, code, nameKey, serviceEnabled, status, managerId, deputyIds, fallbackTeamId | org+code, org+nameKey unique |
| users | employeeId, emailKey, passwordHash, primaryDepartmentId, locationId, reportingManagerId, workMode, status, authVersion | employeeId/emailKey unique |
| teams | departmentId, nameKey, status, leadId, deputies, locationIds, acceptsTickets | departmentId+nameKey unique |
| teamMemberships | userId, teamId, status, joinedAt, endedAt | userId+teamId unique; teamId+status |
| roles / permissions | immutable code, name, protected, allowedScopes, permissionCodes (bounded) | code unique |
| roleAssignments | userId, roleId, scopeType, scopeId, validFrom/Until, status, grantor | active equivalent grant uniqueness; userId+status |
| sessions | store-specific sessionId, userId, createdAt, lastActivity, absoluteExpiry, authVersion | sessionId unique, userId, TTL cleanup |
| invitationTokens / passwordResetTokens | userId, tokenHash, expiresAt, consumedAt | tokenHash unique, userId, TTL |
| categories | departmentId, parentId, nameKey, status, type applicability, confidentiality | department+parent+nameKey unique |
| services | affected service identity, department, status | department+nameKey |
| routingRules | department, category, optional subcategory/location, targetTeamId, active | normalized route key unique |
| tickets | ticketNumber, type, subject, description, requesterId, reportedById, departmentId, teamId, assignedAgentId, categoryId, subcategoryId, locationId, status, priority, confidentiality, version, details, createdAt, updatedAt | number unique; team/status/updatedAt/_id; requester/updatedAt; department/status; assignee/status |
| ticketRelationships | sourceId, targetId, kind | source+target+kind unique; reverse lookup |
| ticketAccessGrants | ticketId, userId, capabilities, expiry, grantor | ticket+user; user+expiry |
| ticketComments | ticketId, authorId, visibility, body, createdAt | ticketId+createdAt+_id |
| ticketActivities | ticketId, actorId, event, changes, visibility, createdAt | ticketId+createdAt+_id |
| attachments | ownerId, ticketId/commentId, storageKey, size, mediaType, status, expiresAt | ticketId; ownerId+status; cleanup index |
| catalogItems | code, departmentId, categoryId, status, publishedVersionId | code unique; department+status |
| catalogItemVersions | itemId, version, immutable form/eligibility/approval/fulfillment config | itemId+version unique |
| formDefinitions / formVersions | identity, version, field/condition definitions | definitionId+version unique |
| approvalPolicies / approvalInstances | policy version; ticketId, stage, approverId, status, decision, expectedVersion | ticket+stage; approver+status |
| fulfillmentTasks | ticketId, teamId, assigneeId, mandatory, dependencyIds, status, version | ticketId; team+status |
| slaPolicies / slaInstances | versioned targets; ticketId, clock type, deadline, pauses, state | ticket+clock; state+deadline |
| businessCalendars | timezone, weekly schedule, holidays, version | code+version unique |
| notifications / notificationPreferences | userId, eventId, sanitized payload, readAt; preferences | user+event unique; user+readAt+createdAt |
| knowledgeArticles | title, body, scope, status, version | status+updatedAt; search index as needed |
| ticketFeedback | ticketId, requesterId, rating, comment | ticket+requester unique |
| auditLogs / securityLogs | actor, action, entity, scope, redacted changes, reason, correlation, timestamp | scope+timestamp; entity+timestamp |
| ticketDrafts | ownerId, type, formVersion, data, version | owner+updatedAt |
| idempotencyRecords / counters | actor/action/key, hash, result; ticket prefix sequence | composite unique; prefix unique |
| jobs / outbox | kind, dedupKey, payload, state, nextRunAt, leaseUntil, attempts | dedupKey unique; state+nextRunAt |

## Typed ticket details

Incident: affected service, issue start, reported/validated impact/urgency, resolution summary, major flag/coordinator. Request: catalog version, submitted field values, approval plan snapshot, fulfillment summary. Problem: root cause, known error, workaround, resolution plan. Change: type, affected services, risk/impact, implementation/rollback plans, scheduled window, review/outcome. Validate discriminated details per type; status enum per type. Do not put unbounded comment/history arrays in ticket.

## Consistency and lifecycle

Use transactions for required audit with domain changes, token consumption and password/session revocation, assignment/transfer and approval progression as applicable. Conditional write matches expected version and valid state; increment version. Avoid read-then-write races on eligibility and deactivation (coordinate writes/locks or version predicates on relevant entities). Unique indexes are final duplicate guard, not UI async validators. Sequence numbers can have gaps; never recycle. TTL is cleanup only, not authorization. Audit retention cleanup deferred; do not enable TTL for audit by default. Preserve historical membership and catalog versions. Prevent cycles in reporting, ticket hierarchy and task dependencies. Restrict queries/projections before pagination and aggregation, validate indexes with representative data. Store credential hashes and secrets with restricted access; never return them in API projections.
