# Design system — proposed baseline

| Token | Value |
| --- | --- |
| primary | #2563EB |
| sidebar | #0F172A |
| canvas | #F8FAFC |
| surface | #FFFFFF |
| border | #E2E8F0 |
| text | #334155 |
| heading | #0F172A |
| muted | #64748B |
| success | #16A34A |
| warning | #D97706 |
| error | #DC2626 |

Use Inter or system sans-serif; base 14px, labels 14px, headings 20–28px, captions 12px with legible contrast. Sidebar 248px expanded/64px collapsed, header 64px, page padding 16–24px, radii 6–8px, spacing scale 4/8/12/16/24/32px. Minimal shadows. Material icons with accessible text/labels. Use token-derived accessible foreground/background pairs rather than raw accent text on white when contrast fails. Centralize in Material theme SCSS and Tailwind theme, avoid duplicate diverging values. Light first; dark optional later.

Status: New neutral, Assigned blue, In Progress amber, Pending amber with distinct label, Resolved green, Closed neutral, Cancelled/Rejected red. Priority P1 red, P2 orange, P3 amber, P4 green/neutral; always include label. SLA met/at risk/breached distinct text and icon, no color-only status. Standard/confidential/restricted labels only visible to authorized staff.

Components: page header, data table, filter panel, status/priority indicator, skeleton/empty/error state, confirmation dialog, file upload, activity timeline, dashboard card, drawer, SLA indicator, pagination and dynamic form fields. Use native/Material semantics; keyboard/focus management and sufficient hit areas. Desktop 1280+ spacious table; tablet 768–1279 responsive columns; below 768 drawer and stacked forms/cards. Verify actual widths and overflow, not just breakpoints.
