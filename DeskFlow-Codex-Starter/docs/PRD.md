# Product requirements — DeskFlow

## Product and goals

Centralized internal employee support for a single organization with multiple locations. Replace fragmented email/phone support with accountable queues, service requests, approvals, SLA tracking and operational analytics. Learning goal: senior-level Angular competence through a complete realistic codebase, beginning with traditional modules and migrating in R9.

## Personas

Requester (own requests), Agent (scoped support work), Team Lead (team operations), Department Manager (department operations), Administrator (configuration), Super Administrator (privileged security administration). One employee identity can hold multiple scoped roles and memberships. No role automatically bypasses confidentiality.

## Scope

Organization, locations, employees, departments, teams, memberships, category/location routing and fallback queues; authentication and scoped authorization; incidents, service catalog and requests, problems, changes, approvals, fulfillment, SLA, communication, attachments, knowledge base, notifications, audit, reports and feedback. All four ticket types share infrastructure but have distinct workflows. Service provision is manually tracked; no actual payroll, procurement, network provisioning or HRMS processing.

## Delivery boundaries

R1 foundation; R2 auth; R3 organization; R4 incidents; R5 service requests; R6 SLA/collaboration; R7 advanced service management; R8 production readiness; R9 modern Angular migration. No public deployment on unsupported baseline. MFA explicitly excluded; production security risk must be reviewed before deployment. Public registration, remember me, multi-tenancy, enterprise SSO, HRMS sync, intelligent assignment and external provisioning integrations excluded/deferred. Custom roles, temporary delegation, major incidents, parallel/conditional approvals and multi-team tasks arrive in advanced releases.

## Success criteria

Employees create and track authorized requests; teams reliably route, assign and resolve work; sensitive data never crosses authorization boundaries; approvals and SLA measurements are traceable; configuration history is preserved; users can recover from errors and stale updates; screens are accessible and responsive; build/test/format checks are reproducible. Detailed measurable targets are defined per release, not fabricated as business KPIs.
