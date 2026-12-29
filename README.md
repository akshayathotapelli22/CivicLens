# CivicLens — Student Opportunity Navigator

> *"Every opportunity, one place."*

**CivicLens** is an AI-powered student opportunity platform designed for **undergraduate, diploma, and postgraduate students across India**. It unifies **scholarship** and **internship** discovery with a **4-state pre-application eligibility checker**, **hybrid recommendations** (profile rules + Gemini AI), and a **deadline tracker**—built end-to-end as a Product Management & Full-Stack portfolio project.

---

## Problem
Indian students juggle fragmented portals for financial aid and internships (NSP, AICTE, Internshala, Unstop, state sites), making it hard to:
- Discover relevant central, state, private, and corporate opportunities in one place.
- Know whether they are actually eligible *before* spending time applying.
- Track scattered closing dates and required documents.

---

## Key Features
- **Unified Discovery:** Central, state, private scholarships + tech, AI/ML, research, analytics, and business internships.
- **4-State Smart Eligibility Checker:** Rule-by-rule breakdown outputting *Eligible*, *Potentially Eligible*, *Not Eligible*, or *Missing Info*, plus required documents checklists.
- **Hybrid Recommendation Engine:** Deterministic rule filtering first, followed by skill/interest ranking and grounded Gemini AI Q&A.
- **Closing-Soon Alerts:** Bell notification dropdown surfacing opportunities closing within 7 days.
- **Privacy by Design:** Sensitive fields (like family income) are strictly optional and stripped before any external LLM request.
- **Deadline & Application Tracker:** Save opportunities and track progress (`Saved → In Progress → Applied`).

---

## Design Theme
Calm, mobile-friendly **Pastel Green + White + Soft Sage** dashboard:
- Primary: `#B7DDBB` · Secondary: `#DDEBDD` · Background: `#F8FAF7`
- Cards: `#FFFFFF` · Text: `#263B30` · Buttons: `#739B7B` · Highlights: `#E8F5E9`

---

## Project Structure
```text
CIVICLENS/
├── 01_Product_Research/      # Interview script, Google Forms survey, response tracker
├── 02_Competitor_Analysis/   # NSP, AICTE, Internshala, Unstop comparison
├── 03_PRD_Documentation/     # Product Requirements Document (PRD v1.0)
├── 04_UI_UX_Design/          # Design tokens, wireframes & Figma checklist
├── 05_Frontend/              # Interactive HTML/CSS/JS dashboard prototype
├── 06_Backend/               # Python Flask REST API & MySQL schema
├── 07_AI_Integration/        # Privacy-safe grounded Gemini API module
├── 08_Testing_Analytics/     # QA checklist, Power BI DAX schema, GitHub README draft
└── 09_Portfolio/             # Google APM case study
```

---

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Python Flask
- **Database:** MySQL
- **AI:** Google Gemini API (`google-genai` SDK)
- **Design & Analytics:** Figma · Power BI

---

## Quick Start
1. **Frontend prototype (zero setup):** Open `05_Frontend/index.html` in any browser.
2. **Backend API:** See `06_Backend/README.md` to install dependencies, configure `.env` with `GEMINI_API_KEY`, and launch Flask on port `5000`.
3. **Secrets safety:** `.gitignore` excludes `.env`, `venv/`, and Python cache files automatically.

---

## Disclaimer
Sample opportunities included in the MVP prototype are seed entries for demonstration. Always verify eligibility rules and final deadlines on official portals.
