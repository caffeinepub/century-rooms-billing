# Design Brief

**App**: Century Rooms Billing | Modern professional hotel accounting system

**Tone**: Premium, authoritative, clean — billing interface that builds trust through clarity not decoration

**Palette**

| Token | OKLCH | Use |
|-------|-------|-----|
| Primary | 0.28 0.24 15 | Maroon sidebar, invoice headers, highlights |
| Secondary | 0.92 0.01 0 | Light grey accents, muted states |
| Foreground | 0.25 0 0 | Dark charcoal text |
| Background | 0.98 0 0 | Clean white surfaces |
| Destructive | 0.55 0.22 25 | Warnings, delete actions |

**Typography**

- Display: Fraunces (serif, sophisticated) — Invoice titles, card headers, section headings
- Body: DM Sans (sans-serif, neutral) — Form labels, body text, table data
- Mono: JetBrains Mono — Amounts, invoice numbers, codes

**Elevation & Depth**

| Zone | Treatment |
|------|-----------|
| Sidebar | Solid maroon background, full-height navigation |
| Header (Invoice) | Maroon with rounded top corners, white text |
| Card | White background, light shadow (`shadow-invoice`), 4px radius |
| Table | White rows with light grey (0.92 L) alternating, tight borders |
| Footer | Light grey background, border-top, right-aligned signature |

**Spacing & Rhythm**

- Compact: 8px (form inputs, small gaps)
- Standard: 16px (card padding, section margins)
- Loose: 24px (major section breaks)
- Table rows: tight vertical padding (12px)

**Component Patterns**

- Buttons: Primary maroon (full width on mobile), secondary grey outline
- Forms: Left-aligned labels, below input pattern, no asterisks
- Tables: Alternate row colors, left-aligned text, right-aligned amounts
- Invoices: Maroon header card → customer section → table → calculation box → footer

**Motion**

- Transition default: cubic-bezier(0.4, 0, 0.2, 1) @ 0.3s for all interactive elements
- No bouncy animations, no decorative motion

**Structural Zones**

Header: Sidebar (constant) + Top bar (optional breadcrumbs/user menu)
Content: Two-column (sidebar + main) on desktop, full-width mobile
Invoice: Header card → customer info → item table → totals → footer (A4 print-optimized)
Footer: Light grey bar with meta info

**Constraints**

- No gradients, no animated backgrounds
- Maroon used strategically (sidebar, accents) not saturated across entire UI
- Mobile-first responsive: sidebar collapses to hamburger on `sm` breakpoint
- Print-friendly invoice layout, A4 optimized
- Dark mode supported but light mode is primary

**Signature Detail**

Maroon sidebar with white typography creates premium hospitality aesthetic distinct from generic blue finance apps. Invoice header with rounded top corners and company branding establishes visual identity. Tight spacing and professional typography (serif display + sans body) elevate billing into premium service experience.
