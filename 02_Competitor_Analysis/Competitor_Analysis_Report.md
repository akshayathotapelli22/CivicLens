# CivicLens — Phase 2: Competitor Analysis

**Objective:** Evaluate how existing platforms in India serve undergraduate, diploma, and postgraduate students seeking scholarships and internships, and identify real product gaps CivicLens can solve.

> **PM Rigor Note:** Public capabilities below are sourced from official portals and current 2026 listings. Before finalizing the PRD, test each portal yourself as a student (sign up, filter opportunities, check eligibility rules) to verify UX friction firsthand.

---

## 1. Platform Breakdown

### A. Internshala (`internshala.com`)
- **Primary Focus:** Internship & job discovery, plus a growing scholarships directory (under `/competitions/scholarships/`) and paid/free courses.
- **Main Features:** Searchable internships and remote/in-office filters, stipend & duration details, scholarship listings (private, foundation, and select state schemes like Nabanna Scholarship, Alkem Healthcare, L&T Build India), and application guides.
- **Strengths:** Strong brand recognition among Indian college students; clean internship discovery experience; wide variety of corporate and startup internships; lists both private and government scholarships in its scholarships section.
- **Gaps / Areas to Verify:** Scholarship discovery sits inside a secondary section (`/competitions/scholarships/`) rather than being a core personalized pillar alongside internships; students still need to manually read each listing's eligibility criteria (academic merit, category, income, domicile) and gather documents separately.

### B. National Scholarship Portal — NSP (`scholarships.gov.in`)
- **Primary Focus:** Official Government of India portal for central and select state/UT scholarship schemes.
- **Main Features:** Mandatory **One Time Registration (OTR)** — a unique 14-digit Aadhaar/EID-linked ID reusable across a student's entire academic career; scheme listings with FAQs and opening/closing timelines; basic "Scholarship Eligibility" checker; application status & PFMS payment tracking; Aadhaar seeding checks; **VANI** virtual assistant (general guidance only, warns against sharing personal data).
- **Strengths:** Authoritative, official government source; direct application & verification workflow (institute + L2 verification); reusable OTR removes annual re-registration; built-in payment tracking via PFMS.
- **Gaps / Areas to Verify:** Scholarships only (no internships); OTR requires mobile OTP, captcha, Android NSP OTR app + Aadhaar Face RD face-authentication, and fields cannot be edited after submission — high friction for first-time or rural users; does not cover private/corporate scholarships; virtual assistant cannot give personalized, profile-based recommendations.

### C. AICTE National Internship Portal (`internship.aicte-india.org`)
- **Primary Focus:** Verified internships for AICTE, UGC, IGNOU, and other Indian students, backed by the Ministry of Education.
- **Main Features:** Live, no-reload filters across skill, city, state/UT (23 states & UTs covered), scheme/category (MSME, Corporate, NGO, TULIP urban local bodies, Government/PSU/ISRO, C-DAC), stipend range, duration, PPO pathway, and "Closing This Week"; flagship government internships (Indian Army, CPWD, NHAI, Panchayati Raj, AMRUT 2.0); ₹0 application fee; AICTE-verified postings with bookmarking ("Saved by me").
- **Strengths:** High trust (every posting vetted/AICTE-verified with transparent stipend & seat counts); strong coverage of government, PSU, MSME, and rural/urban local body internships; clear live filters and closing-soon cues.
- **Gaps / Areas to Verify:** Focused on internships on this portal (while AICTE also administers separate scholarship schemes elsewhere, they are not unified inside the internship discovery workflow); no AI-driven profile matching or conversational Q&A assistant.

### D. Unstop (`unstop.com`)
- **Primary Focus:** Internships, jobs, hackathons, competitions, and career courses.
- **Main Features:** Unified student engagement hub for hiring challenges, case competitions, hackathons, internships, jobs, and courses; also lists a small selection of UG/PG scholarships (`unstop.com/scholarships`).
- **Strengths:** High engagement for tech/business students seeking competitions, hackathons, and employer hiring challenges; modern student-friendly UI.
- **Gaps / Areas to Verify:** Scholarships are a relatively small secondary tab compared to hackathons and hiring challenges; no dedicated cross-scheme scholarship eligibility engine or unified government + private scholarship deadline tracker.

---

## 2. Strategic Takeaways for CivicLens

| Opportunity Gap | What Existing Platforms Do | How CivicLens Differentiates |
|---|---|---|
| **True Unified Discovery** | Portals specialize in either internships (AICTE, Internshala core), competitions (Unstop), or government scholarships (NSP). | One dashboard uniting Central/State/Private scholarships **and** internships for UG, Diploma, and PG students. |
| **Actionable Eligibility Checking** | Students manually read PDFs/listings or use separate portal-specific checks; NSP locks details post-submission. | Pre-application **Smart Eligibility Checker** showing *Eligible / Potentially Eligible / Not Eligible / Missing Info* before students invest effort. |
| **Hybrid Personalization** | Mostly manual keyword/category filtering. | **Profile-based + AI recommendations** tailored to degree, year, location, CGPA, skills, and interests (with optional sensitive fields). |
| **Deadline Management** | Scattered closing dates across multiple portals (NSP, AICTE, corporate sites). | Centralized **Save + Deadline Tracker + Reminders** with official application links. |
| **Trust & Grounded AI** | NSP's VANI restricts personal questions; private sites mix sponsored courses/ads. | **AI Opportunity Assistant** strictly grounded in verified opportunity data and official source links. |

---

## 3. Quick Hands-On Testing Checklist (Your PM Assignment)
To add real screenshots & usability observations to your portfolio, spend 15 minutes testing each site:
- [ ] On **NSP**, try checking eligibility for 1 central scheme without logging in. Note how many clicks it takes.
- [ ] On **AICTE Internship Portal**, filter for your degree/city + "Remote". Note how fast and clear the filters feel.
- [ ] On **Internshala**, try finding 1 scholarship relevant to your background vs. 1 internship.
- [ ] On **Unstop**, open the Scholarships tab and compare how many live listings appear compared to Internships/Hackathons.

Save any screenshots in this folder (`02_Competitor_Analysis/`)—they make great evidence slides in your final Google APM portfolio!
