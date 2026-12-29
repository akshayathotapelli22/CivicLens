# CivicLens — Google APM Portfolio Case Study

**Role:** Product Manager & Solo Builder  
**Market:** India (English at launch; regional languages planned for P2)  
**Target Users:** Undergraduate, Diploma, and Postgraduate students  
**Status:** Functional MVP Prototype (HTML/CSS/JS + Flask/MySQL starter + Gemini AI module) · User interviews pending  
**Tagline:** *"Every opportunity, one place."*

---

## 1. The Problem
Students in India face severe fragmentation when looking for scholarships and internships:
- **Government scholarships** live on portals like NSP (which excels at Aadhaar/OTR workflows and PFMS payment tracking, but covers no internships or private scholarships).
- **Verified internships** live on portals like AICTE National Internship Portal (strong trust and ₹0 fee, but separate from scholarships and no AI matching).
- **Private startups & campus challenges** live on Internshala and Unstop (where scholarships are secondary tabs requiring manual eligibility reading).

**Core user pain:** Students—especially first-year and rural/tier-2/tier-3 college students—spend hours decoding PDFs across multiple sites, unsure if they even qualify, and frequently miss overlapping deadlines.

---

## 2. Strategic Decisions & Trade-Offs (PM Thinking)

| Decision | Options Considered | Chosen Path | Why It Wins |
|---|---|---|---|
| **Initial Market Scope** | Telangana-only vs. Entire India | **Entire India** (with state-level filters) | Broader impact; central, private, and remote internships are already pan-India. |
| **Audience** | UG only vs. UG + Diploma + PG | **UG + Diploma + PG** | Expands addressable market cleanly using the same unified eligibility schema. |
| **Recommendation Model** | Pure rules vs. Pure AI vs. **Hybrid** | **Hybrid (Rules → AI)** | Deterministic rules prevent hallucinated eligibility; Gemini AI handles ranking explanations & Q&A. |
| **Sensitive Data Handling** | Require income/category vs. **Optional** | **Strictly Optional** | Increases onboarding completion & trust; never sent to external LLM APIs (`sanitize_profile_for_ai`). |
| **Official Applications** | Build our own forms vs. **Link out** | **Link to Official Portals** | Avoids replicating Aadhaar/OTR infrastructure while guaranteeing trust and official verification. |

---

## 3. Solution: What CivicLens Delivers
1. **Unified Dashboard** — Scholarships and internships side by side with a calm **Pastel Green (`#B7DDBB`) + Soft Sage (`#DDEBDD`)** mobile-first UI.
2. **4-State Smart Eligibility Checker** — Compares student profile rule-by-rule and shows **Eligible**, **Potentially Eligible**, **Not Eligible**, or **Missing Info**, plus a required documents checklist.
3. **Deadline & Application Tracker** — Save opportunities, monitor items closing within 7 days, and update progress (`Saved → In Progress → Applied`).
4. **Grounded AI Opportunity Assistant** — Uses the Google GenAI SDK (`gemini-3.5-flash`, `temperature=0.2`) restricted strictly to verified CivicLens database records and official URLs.

---

## 4. MVP Prioritisation (P0 / P1 / P2)
- **P0 (MVP):** Auth/profile, unified listings, search & filters, 4-state Eligibility Checker, official links.
- **P1 (Fast Follow):** Hybrid AI match ranking, deadline reminders, saved tracker, dashboard analytics.
- **P2 (Expansion):** Grounded AI assistant chat, regional languages (Telugu/Hindi/etc.), skill-gap analysis, Power BI impact dashboard.

---

## 5. Success Metrics *(Proposed Validation Targets)*
*Note: These are pre-launch validation targets, not achieved results.*
- **North Star Metric:** High-fit **Official Apply Clicks** per active student per month.
- **Activation:** `100` student registrations · `70%` core profile completion.
- **Core Value:** `70%` successful match rate · `50+` students using the Eligibility Checker.
- **Quality & Guardrail:** `80%` positive CSAT (`4–5/5`) · `< 5%` broken/outdated official link reports.

---

## 6. Key Risks & Responsible AI Mitigations
- **Stale deadlines:** Every DB row stores `official_url` + `last_verified_date` with a planned *"Report outdated info"* button.
- **LLM hallucinations:** Rules run deterministically in Python/SQL; Gemini is constrained to verified JSON context and instructed to abstain when unsure.
- **Data privacy:** Passwords hashed via Werkzeug; sensitive fields (e.g., family income) are stripped before any AI API call.

---

## 7. What's Next (How to Make This Unstoppable for Interviews)
1. **Run 10–15 real student interviews** using `01_Product_Research/User_Research_Guide.md` and replace the hypothesis personas in PRD v1.0 with real quotes & findings.
2. **Capture screenshots** of your live `05_Frontend/index.html` dashboard and competitor flows (`02_Competitor_Analysis/`) to drop into a slide deck.
3. **Update this case study with real validation metrics** once your pilot cohort tries CivicLens—turning strong product thinking into measured impact!
