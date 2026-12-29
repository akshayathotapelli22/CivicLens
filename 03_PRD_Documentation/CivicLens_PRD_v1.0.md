# CivicLens — Product Requirements Document (PRD) v1.0

| Field | Detail |
|---|---|
| **Product Name** | CivicLens — Student Opportunity Navigator |
| **Tagline** | *"Every opportunity, one place."* |
| **Version** | v1.0 (Pre-Validation Draft — to be updated after Phase 1 interviews) |
| **Target Market** | India (English at launch; regional languages planned for P2) |
| **Target Users** | Undergraduate (UG), Diploma, and Postgraduate (PG) students |
| **Design Identity** | Pastel Green (`#B7DDBB`), Soft Sage (`#DDEBDD`), Off-White (`#F8FAF7`), Deep Sage (`#739B7B`), Dark Forest (`#263B30`) |
| **Tech Stack** | HTML/CSS/JS · Python Flask · MySQL · Gemini API · Figma · Power BI · GitHub |

---

## 1. Executive Summary
**CivicLens** is an AI-powered student opportunity platform that unifies **scholarship** and **internship** discovery for undergraduate, diploma, and postgraduate students across India. By combining **profile-based matching**, **AI recommendations**, a **4-state pre-application eligibility checker**, and a **centralized deadline tracker**, CivicLens reduces the time, confusion, and missed deadlines caused by fragmented portals.

---

## 2. Problem Statement & Market Context
Indian students currently have to juggle separate platforms to find financial aid and career opportunities:
- **National Scholarship Portal (NSP)** covers official central/select state schemes with reusable OTR IDs, but excludes internships and private scholarships, imposes strict Aadhaar/Face-RD onboarding, and offers no personalized AI guidance.
- **AICTE National Internship Portal** offers trusted, verified internships (MSME, Corporate, NGO, TULIP, PSU/Govt), but keeps scholarship discovery separate and lacks AI matching.
- **Internshala** and **Unstop** excel at corporate internships or hackathons/challenges, but treat scholarships as secondary tabs with manual eligibility reading.

As a result, students—especially first-year students and those at rural or tier-2/tier-3 colleges—struggle to:
1. Discover relevant opportunities across central, state, private, and corporate sources.
2. Decode eligibility rules (academic thresholds, category, income, domicile) *before* spending hours applying.
3. Track scattered closing dates and required documents without missing deadlines.
4. Trust which links are official and up to date.

---

## 3. Product Vision, Goals & Non-Goals

### Vision
> *"To make scholarships and internships accessible to every undergraduate, diploma, and postgraduate student in India through one intelligent platform."*

### Goals (v1.0)
- **Unify discovery** of verified scholarships and internships inside one dashboard.
- **Reduce eligibility guesswork** with transparent, 4-state pre-application checks.
- **Increase application follow-through** with saved lists, required document checklists, and deadline reminders.
- **Personalize relevance** via a Hybrid Recommendation Engine (profile rules + AI ranking).

### Non-Goals (Out of Scope for v1.0)
- Replacing official government application workflows (CivicLens links directly to **official portals**—we do not process Aadhaar eKYC, OTR generation, or scholarship payouts).
- Hosting live hackathon/competition submissions (covered by Unstop/Devfolio).
- Launching full regional-language UI in MVP (deferred to P2 once English product-market fit is validated).

---

## 4. Target Audience & Initial Personas
*(Hypotheses to be validated and updated with real quotes after Phase 1 user interviews.)*

| Persona | Profile | Core Need | Primary Pain Point |
|---|---|---|---|
| **Aarav — 1st-Year Scholarship Seeker** | B.Sc / Diploma / B.Tech 1st year, semi-urban or rural college | Financial aid to cover tuition & living costs | Doesn't know which Central vs. State vs. Private schemes apply; intimidated by NSP rules |
| **Priya — 2nd/3rd-Year Internship Explorer** | B.Tech CSE / BBA 2nd–3rd year, building resume | First remote/summer internship matching skills | Spends hours scrolling irrelevant listings across Internshala, AICTE, and LinkedIn |
| **Rohan — Final-Year Career & Aid Planner** | Final-year UG / PG student (e.g., AI & ML, MBA) | High-fit internships/research roles + PG fellowships | Misses overlapping deadlines while managing exams and placements |

---

## 5. Core User Journeys

1. **First-Time Discovery:** Landing Page → Register/Login → Guided Student Profile Setup (Education, Degree, Year, Location, CGPA, Skills, Interests; sensitive fields optional with clear explanation) → Personalized Dashboard showing top recommended scholarships, internships, and match percentages.
2. **Pre-Application Eligibility Check:** User opens an opportunity card → Runs **Smart Eligibility Checker** → Sees status (*Eligible*, *Potentially Eligible*, *Not Eligible*, or *Missing Info*) with the exact criteria matched/unmatched + required documents list → Clicks **Apply on Official Site**.
3. **Deadline Tracking:** User saves an opportunity → Adds to **My Applications** → Tracks status (*Saved / In Progress / Applied / Closed*) and receives upcoming deadline reminders.

---

## 6. Functional Requirements (with Acceptance Criteria)

### FR-1: Student Authentication & Profile
- Users can register, log in, and edit their profile: Qualification (`UG / Diploma / PG`), Degree & Specialisation, Current Year, College & State/Location, CGPA/Percentage, Skills, Interests, and Opportunity Preference (`Scholarships / Internships / Both`).
- **Sensitive fields** (e.g., family income range, reservation category) are strictly **optional**, requested only when needed for relevant scholarship checks, accompanied by a plain-language privacy note.

### FR-2: Unified Scholarship & Internship Discovery
- **Scholarships:** Central govt, State govt, Private/Foundation, and University schemes.
- **Internships:** Tech, AI/ML, Business, Research, Remote & In-Office roles.
- **Every listing must display:** Title, Provider, Category, Stipend/Award Amount, Deadline, Verification/Source Tag, and **Official Application Link**.
- Search & filters by opportunity type, state/location, mode (remote/onsite), deadline window, and eligibility status.

### FR-3: Smart Eligibility Checker (Core Differentiator)
Compares student profile attributes against structured opportunity criteria and outputs **one of four transparent states**:
- **Eligible** — Meets all known mandatory requirements.
- **Potentially Eligible** — Meets academic/core criteria; requires verifying 1+ optional/document conditions.
- **Not Eligible** — Fails one or more mandatory criteria (explicitly showing *which* rule failed, e.g., graduation year or minimum CGPA).
- **Missing Information** — Profile lacks a required field (with a 1-click prompt to fill it in).

### FR-4: Hybrid Recommendation Engine (P1)
- **Stage 1 (Rule-Based Filter):** Hard-filters by qualification, degree, year, and location so irrelevant opportunities never appear.
- **Stage 2 (AI Ranking via Gemini API):** Ranks remaining matches by skills, interests, and career goals, generating a concise 1-line *"Why this matches you"* explanation and match percentage.

### FR-5: Deadline Tracker & Application Status (P1)
- Bookmark/save opportunities to **My Applications**.
- Update status (`Saved → In Progress → Applied`) and view sorted **"Closing Soon"** cards.
- In-app reminders at 7 days and 2 days before closing deadlines.

### FR-6: AI Opportunity Assistant (P2)
- Conversational Q&A powered by Gemini API where students ask natural questions (e.g., *"What documents do I need for Central Sector Scheme?"* or *"Find AI internships closing this month"*).
- **Grounding requirement:** Answers must reference **only verified CivicLens database records and official URLs**; if unknown, the assistant must say so instead of guessing.

---

## 7. Non-Functional Requirements
- **Trust & Data Integrity:** Display official source URLs and a `Last Verified` date on every listing; zero fake/expired "live" listings.
- **Privacy & Security:** Hash passwords (never plaintext), minimize collection of sensitive demographic/financial fields, and never send personally identifiable data (e.g., Aadhaar/phone) to external LLM APIs.
- **Performance & Accessibility:** Lightweight, mobile-first layout (fast load on 3G/4G connections common in rural colleges); clean WCAG-friendly contrast (`#263B30` Dark Forest text on `#F8FAF7` Off-White and `#FFFFFF` cards).

---

## 8. Feature Prioritisation (MVP Roadmap)

| Priority | Features | Rationale |
|---|---|---|
| **P0 — MVP Launch** | Student Auth & Profile, Unified Scholarship + Internship Listings, Search & Filtering, 4-State Smart Eligibility Checker, Official Links | Proves the core value prop (*unified discovery + eligibility clarity*) with minimal complexity |
| **P1 — Fast Follow** | Hybrid AI Recommendation Engine, Match %, Saved Opportunities, Deadline Tracker & Reminders, Student Dashboard Analytics | Drives retention, repeat visits, and personalization |
| **P2 — Future Expansion** | Grounded AI Opportunity Assistant, Regional Language Support (Telugu, Hindi, etc.), Skill Gap Analysis, Power BI Impact Dashboard | Scales accessibility and long-term differentiation across India |

---

## 9. Success Metrics & Validation Targets
*(All figures below are **proposed initial validation targets**, not achieved results.)*

- **North Star Metric:** Number of **Eligible / High-Fit Opportunities Clicked to Official Application** per active student per month.
- **Activation:** `100` student registrations · `70%` profile completion rate (core non-sensitive fields).
- **Core Value:** `70%` successful match rate (student sees ≥ 3 relevant opportunities on dashboard) · `50+` students using the Smart Eligibility Checker.
- **Quality & Satisfaction:** `80%` positive user satisfaction score (post-task survey).
- **Guardrail Metric:** `< 5%` dead/broken or inaccurate official link reports.

---

## 10. Key Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| **Stale / Incorrect Deadlines** | High (destroys trust) | Store official source URL + `last_verified_date` on every record; allow 1-click *"Report outdated info"* button |
| **AI Hallucinations** | High | Ground Gemini API strictly via retrieval from verified DB entries; never let AI invent stipends, rules, or URLs |
| **Cold Start (Empty Listings)** | Medium | Curate a high-quality seed dataset of 25–40 verified Indian scholarships & internships before launch |
| **Reluctance to Share Income/Category** | Medium | Make all sensitive fields strictly optional with transparent *"Used only to check need-based scholarships"* copy |

---

## 11. Application Pages (for Phase 4 Figma & Phase 5 Frontend)
1. **Landing Page** — Value prop, trust badge, pastel green hero, CTA.
2. **Registration / Login** — Clean onboarding.
3. **Student Profile Setup** — Stepped form with optional sensitive fields.
4. **Main Dashboard** — Recommended scholarships, internships, eligibility match %, upcoming deadlines, quick AI widget.
5. **Scholarships** — Filterable directory.
6. **Internships** — Filterable directory.
7. **Eligibility Checker** — 4-state breakdown + required documents checklist.
8. **AI Opportunity Assistant** — Grounded Q&A panel.
9. **My Applications** — Saved items, status tracker, deadline alerts.
