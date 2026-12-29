# CivicLens — Phase 4: UI/UX Design System & Wireframe Spec

**Design Direction:** Calm, minimal, modern student dashboard inspired by rounded-card EdTech layouts—adapted to CivicLens's **Pastel Green + White + Soft Sage** palette.  
**Tagline:** *"Every opportunity, one place."*

---

## 1. Colour Tokens

| Token | Hex | Usage |
|---|---|---|
| `--cl-primary` | `#B7DDBB` | Sidebar background, soft accent badges, brand highlights |
| `--cl-secondary` | `#DDEBDD` | Secondary pills, subtle dividers, active nav hover surface |
| `--cl-bg` | `#F8FAF7` | Main dashboard canvas (off-white) |
| `--cl-card` | `#FFFFFF` | Opportunity cards, stat tiles, modals, profile panels |
| `--cl-text` | `#263B30` | Primary headings, body text, icons (Dark Forest — high contrast) |
| `--cl-muted` | `#526A5D` | Secondary labels, dates, helper text |
| `--cl-btn` | `#739B7B` | Primary CTAs (*Check Eligibility*, *Save Profile*, *Apply*) |
| `--cl-btn-hover` | `#5D8465` | Hover/active state for primary CTAs |
| `--cl-mint` | `#E8F5E9` | Positive status tint, match pill background, selected chips |

### Semantic Status Tokens (Eligibility Checker)
- **Eligible:** Text `#1B5E20` · Background `#E8F5E9` · Border `#A5D6A7`
- **Potentially Eligible:** Text `#8D5A00` · Background `#FFF8E1` · Border `#FFE082`
- **Not Eligible:** Text `#9B2C2C` · Background `#FDECEC` · Border `#F5B7B1`
- **Missing Information:** Text `#2C5282` · Background `#EBF4FF` · Border `#BEE3F8`

---

## 2. Typography & Spacing (Figma Setup)
- **Font Family:** `Inter` or `Plus Jakarta Sans` (clean geometric sans, legible on mobile screens).
- **Scale:**
  - Page Title: `24px / 700`
  - Section Heading: `18px / 600`
  - Card Title: `15px / 600`
  - Body / Descriptions: `14px / 400`
  - Badges / Meta: `12px / 600`
- **Spacing Grid:** `8px` base unit (`8`, `16`, `24`, `32`).
- **Corner Radius:** Cards `16px` · Inputs & Buttons `10px` · Badges/Pills `999px`.
- **Elevation:** Soft shadow `0 2px 10px rgba(38, 59, 48, 0.06)` instead of heavy borders.

---

## 3. Layout Architecture (Desktop `1440px` + Mobile `390px`)

```text
+--------------------+-------------------------------------------------------+
|  CivicLens Logo    |  [ Search opportunities... ]    [🔔 Deadlines] [User] |
|  (Pastel Green     +-----------------------------------+-------------------+
|   #B7DDBB Sidebar) |  KPI Row (4 Compact Stat Tiles)   |                   |
|                    |  Matched | Eligible | Closing | Saved                 |
|  • Dashboard       +-----------------------------------+  Right Utility    |
|  • Scholarships    |  Recommended Scholarships         |  Panel:           |
|  • Internships     |  [ Card ]  [ Card ]               |  - Profile % Bar  |
|  • Eligibility     +-----------------------------------+  - Upcoming       |
|  • AI Assistant    |  Recommended Internships          |    Deadlines      |
|  • My Applications |  [ Card ]  [ Card ]               |  - Quick AI Hint  |
|  • My Profile      |                                   |                   |
+--------------------+-----------------------------------+-------------------+
```

- **Mobile (`< 900px`):** Sidebar collapses into a toggleable drawer/top bar; cards stack single-column; touch targets ≥ `44px`.

---

## 4. Core Component Specs

### Opportunity Card
1. **Top Row:** Category tag (`Scholarship` / `Internship`) + Source badge (e.g., `NSP`, `AICTE`, `Private`) + **Match % pill**.
2. **Title & Provider:** Bold title + organization name.
3. **Meta Row:** Award/Stipend · Mode/Location · Closing Date (highlighted amber if ≤ 7 days).
4. **Eligibility Pill:** Auto-computed 4-state pill (`Eligible`, `Potentially Eligible`, `Not Eligible`, `Missing Info`).
5. **Action Row:** `Check Eligibility` (primary sage button) · `Save` bookmark toggle · `Official Site ↗`.

### Smart Eligibility Checker Panel
- Displays an overall verdict banner at the top.
- Below it: **Rule-by-Rule Table** (`Criterion | Required | Your Profile | Result`), making it obvious *why* a student passed, failed, or needs to fill in missing info.
- Lists **Required Documents** checklist before linking to the official portal.

### Student Profile Form
- Grouped into **Core Matching Fields** (Qualification, Degree, Specialisation, Year, State, CGPA, Skills, Interests) and **Optional Sensitive Fields** (Family Income Range, Category) clearly labeled: *"Optional — used only to check need-based scholarships. Never shared with AI."*

---

## 5. Figma Checklist (Your Phase 4 Task)
1. Create a new Figma file named `CivicLens_UI_v1.0`.
2. Add the 9 colour tokens above as **Local Styles / Variables**.
3. Design the 4 key screens first (P0 MVP): **Dashboard**, **Eligibility Checker**, **My Applications**, and **My Profile**.
4. Use the working prototype in `../05_Frontend/index.html` as your live visual reference.
