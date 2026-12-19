# TheCorent CRM — UI/UX Audit Report & Design System

**Prepared:** December 17, 2026  
**Scope:** Lead Pipeline, All Leads Table, Calendar & Smart Routing Hub, New Lead & Schedule Meeting Modals, Quick Guides & Feedback Modals  
**Deliverables Included:** UI Audit Report, Interactive React Prototype (3 Dashboard Concepts), Reusable Design System & Motion Specification  
**Confidentiality:** All prototype data is 100% synthetic; live CRM was not modified.

---

## 1. Executive Summary & Existing UI/UX Issues

Reviewing the current CRM interface across Light and Dark themes revealed five systemic usability and visual issues:

1. **Badge & Pill Saturation ("Filter & Table Pill Soup")**
   - *Observed:* The top filter bar stacks `Cold (105)`, `Warm (2)`, `Hot (1)`, `Due (36)`, `All Services`, and summary counters as competing pill badges. In *All Leads*, every row repeats 3–4 colored pills (`AI / Web`, `COLD`, `New`).
   - *Impact:* High visual noise slows down scanning; primary actions lose hierarchy.
   - *Fix:* Replaced filter badges with a clean segmented control (`All`, `Due`, `Cold`, `Warm`, `Hot`) and replaced table badges with clean text + a subtle 6px stage dot.

2. **Overloaded Pipeline Cards & Repeated Controls**
   - *Observed:* Every Kanban card repeats `Follow-up Overdue`, `Custom`, `Dismiss`, `+2 Hrs`, `Tom 11 AM`, `Tom 4 PM`, `Note:`, drag handle, and 5 icon buttons. Names and companies are rendered in `ALL CAPS`, reducing legibility.
   - *Impact:* Cards become tall, repetitive walls of buttons; fewer leads fit above the fold.
   - *Fix:* Consolidated follow-up actions (`+2 Hrs`, `Tom 11 AM`, `Tom 4 PM`, `Dismiss`) into a single anchored `Follow-up` popover, converted names to Title Case, removed the redundant `Note:` prefix, and added a single `Move to Warm/Hot` promotion action.

3. **Redundant Labels & Chrome Clutter**
   - *Observed:* Labels such as `WORKSPACE`, `CRM / Pipeline`, `PRICING TIER / QUOTED AMOUNT (INR)`, and `YOUR MESSAGE (Screen: pipeline)` add vertical bloat without adding meaning.
   - *Fix:* Dropped redundant section headers and simplified form labels (e.g., `Quoted Amount (₹)`).

4. **Contrast & Dark Mode Legibility**
   - *Observed:* In Dark Mode, secondary text (`Note:`, `Follow-up Overdue`, company names) sits on dark green-tinted surfaces with low contrast, and colored top borders on columns create unnecessary visual weight.
   - *Fix:* Introduced semantic surface and text tokens (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--text-secondary`) tuned for WCAG AA/AAA contrast in both light and dark concepts.

5. **Inconsistent Geometry, Typography & Motion**
   - *Observed:* Inconsistent border radii between containers and inner inputs, missing `tabular-nums` on counts/currency, and no tactile/spatial feedback when moving leads.
   - *Fix:* Enforced `Inner Radius = Outer - Padding`, `tabular-nums` for all numeric columns/counters, `JetBrains Mono` strictly for phone numbers/IDs/tokens, `44px` minimum tap targets, and sub-300ms GPU-accelerated motion primitives.

---

## 2. Three Distinct CRM Dashboard Concepts

All three concepts are live and switchable inside the React prototype (`src/App.jsx` via `data-concept`):

| Concept | Aesthetic & Theme | Layout Ergonomics | Best For |
| :--- | :--- | :--- | :--- |
| **1. Clean Precision** | Light editorial (`#F8FAFC` canvas, `#FFFFFF` cards, `#0D9488` teal accent) | 3-column Kanban Pipeline + KPI strip | Daily BDE pipeline review & management |
| **2. Executive Slate** | Focused dark (`#0B1117` canvas, `#121A22` surface, `#14B8A6` accent) | High-contrast 3-column Kanban + low-glare surfaces | Extended evening/low-light sessions |
| **3. Compact Velocity** | High-density alabaster (`#F3F4F6` canvas, `#0F766E` accent) | Split-pane Master-Detail queue + live Call/Schedule inspector | Rapid outbound calling & high-volume BDEs |

---

## 3. Reusable Design System Specification

### Color Tokens (`src/index.css`)
- **Primary Brand Accent:** `#0D9488` (Light) / `#14B8A6` (Dark) — used for primary CTAs (`New Lead`, `Save Lead`, `Schedule Meeting`, `Call`).
- **Secondary Brand Highlight:** `#C89B3C` (Corent Gold, from brand mark).
- **Semantic Status:** Danger `#DC2626`, Warning `#D97706`, Info `#2563EB`.

### Typography
- **UI Sans:** `Inter` (`font-variant-numeric: tabular-nums` on all counts, `₹` values, dates, and table metrics; `text-wrap: balance` on headings).
- **Monospace:** `JetBrains Mono` — used **only** for phone numbers, lead IDs (`LD-1041`), and CSS token names.

### Geometry (`Inner Radius = Outer - Padding`)
- **Modals:** `20px` outer radius − `12px` padding = `8px` inner radius.
- **Cards:** `16px` outer radius − `8px` padding = `8px` inner radius.
- **Panels:** `14px` outer radius − `6px` padding = `8px` inner radius.

### Motion & Interaction Rules (`src/components/motion/MotionPrimitives.jsx`)
- **Speed:** All UI transitions under `300ms` (`140ms` button press, `180ms` popovers/selects, `220ms` view crossfades, `280ms` arc flight).
- **Buttons:** Scale to `0.97` on `:active` with `will-change: transform`.
- **Entrances:** Start at `scale: 0.95`, `opacity: 0` (never `scale: 0`).
- **Easing:** `ease-out` for entering/leaving; `ease-in-out` for on-screen movement; custom `cubic-bezier(0.645, 0.045, 0.355, 1)` curve.
- **Tooltips:** Subsequent tooltips open with `0ms` delay and no animation once any tooltip is active.
- **Popovers:** `transform-origin` anchored to the trigger button.
- **Arc Travel & Odometer:** Stage promotions travel along a curved arc peaking at `scale: 1.3` with elevated shadow; KPI counters roll digits vertically like an odometer.
- **Accessibility & Ergonomics:** `44px` minimum tap targets via `::before`, hover effects scoped to `@media (hover: hover) and (pointer: fine)`, and zero animation on keyboard `↑`/`↓` table navigation.
