# CivicLens — Phase 8: QA Test Checklist

Use this checklist before sharing your prototype or pushing a release to GitHub.

---

## 1. Profile & Onboarding
- [ ] New user can enter core fields (`Name`, `Qualification`, `Degree`, `Year`, `State`, `CGPA`, `Skills`, `Interests`) and save without errors.
- [ ] Leaving optional **Family Income Range** blank does **not** block saving or matching.
- [ ] Profile completeness bar updates accurately when fields are added/cleared.
- [ ] Saving profile immediately recalculates match % and eligibility status across Dashboard, Scholarships, and Internships.

## 2. Unified Discovery & Filtering
- [ ] Global search filters both scholarships and internships by title, provider, source, mode, and skills.
- [ ] Empty search returns full opportunity list.
- [ ] Scholarships filter works for all 4 states (`Eligible`, `Potentially Eligible`, `Not Eligible`, `Missing Info`).
- [ ] Internships filter works for Mode (`Remote`, `Hybrid`, `In-Office`) combined with Eligibility Status.
- [ ] No expired or broken official URLs on any live card (**Guardrail target: `< 5%` link error rate**).

## 3. Smart Eligibility Checker (Core P0)
- [ ] **Eligible:** Student meets qualification, year, CGPA, state (if required), and income (if required).
- [ ] **Potentially Eligible:** Student meets core rules, optional income left blank → shows *"Not shared (verify manually)"*.
- [ ] **Not Eligible:** Failing CGPA, year, qualification, or state displays exact failed criterion.
- [ ] **Missing Info:** Clearing CGPA or state triggers *"Missing Info"* with a clear prompt.
- [ ] Required documents checklist renders cleanly for every opportunity.

## 4. Deadline Tracker & Saved Applications
- [ ] Clicking `☆ Save` updates the sidebar badge count and adds the item to **My Applications**.
- [ ] Changing status (`Saved → In Progress → Applied`) persists after refreshing the browser (`localStorage` in prototype; MySQL in backend).
- [ ] Clicking `Remove` decrements the badge count cleanly.
- [ ] Opportunities closing within `≤ 7 days` appear highlighted in amber and inside the **Upcoming Deadlines** panel.

## 5. Grounded AI & Privacy Checks (Phase 7)
- [ ] Calling `/api/assistant` without `GEMINI_API_KEY` returns a graceful message instead of crashing.
- [ ] Confirm `sanitize_profile_for_ai()` strips `email`, `password_hash`, `family_income_range`, phone, and Aadhaar before sending to Gemini.
- [ ] Ask an out-of-scope question (e.g., *"What is the scholarship stipend for a fictional XYZ award?"*) → AI abstains instead of inventing details.
- [ ] Confirm `.env` is listed in `.gitignore` and never committed to GitHub.

## 6. Security, Accessibility & Responsive UX
- [ ] Passwords are always hashed via `werkzeug.security.generate_password_hash()` (never stored plaintext).
- [ ] Dashboard works cleanly on desktop (`1440px`), tablet (`768px`), and mobile (`390px`) with toggleable sidebar drawer.
- [ ] Dark Forest text (`#263B30`) remains legible on Off-White (`#F8FAF7`), White (`#FFFFFF`), and Pastel Green (`#B7DDBB`).
