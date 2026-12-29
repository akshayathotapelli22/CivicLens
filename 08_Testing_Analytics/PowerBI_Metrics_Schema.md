# CivicLens — Phase 8: Power BI Metrics & Analytics Schema

Track product validation against the **PRD v1.0 proposed targets** without collecting unnecessary personal data.

---

## 1. Recommended Event Tracking Table (`analytics_events`)

Export this table from MySQL (or a CSV log during MVP testing) into Power BI:

| Column | Type | Example | Purpose |
|---|---|---|---|
| `event_id` | INT | `1042` | Unique row identifier |
| `anon_user_id` | TEXT | `u_84f1` | Anonymized student ID (no email/name) |
| `event_date` | DATE | `2026-12-29` | Time-series trends |
| `event_name` | TEXT | `eligibility_check` | `signup`, `profile_completed`, `view_opportunity`, `eligibility_check`, `save_opportunity`, `click_official_apply`, `ai_question`, `broken_link_report` |
| `opportunity_id` | TEXT | `nsp-csss` | Join key to `opportunities` table |
| `opp_type` | TEXT | `Scholarship` | `Scholarship` or `Internship` |
| `eligibility_status` | TEXT | `Potentially Eligible` | Outcome of 4-state checker |
| `qualification` | TEXT | `UG` | `UG`, `Diploma`, `PG` |
| `state_location` | TEXT | `Telangana` | Regional adoption view |
| `csat_score` | INT | `5` | Optional post-task rating (`1–5`) |

---

## 2. Core KPIs & Sample DAX Measures

*(Targets below are **proposed initial validation targets**, not achieved results.)*

- **North Star — Official Apply Clicks (High-Fit):**
  ```dax
  Official_Apply_Clicks =
    CALCULATE(
      COUNTROWS(analytics_events),
      analytics_events[event_name] = "click_official_apply"
    )
  ```
- **Total Student Registrations (Target: `100`):**
  ```dax
  Student_Registrations =
    DISTINCTCOUNT(analytics_events[anon_user_id])
  ```
- **Profile Completion Rate (Target: `70%`):**
  ```dax
  Profile_Completion_Pct =
    DIVIDE(
      CALCULATE(DISTINCTCOUNT(analytics_events[anon_user_id]), analytics_events[event_name] = "profile_completed"),
      [Student_Registrations],
      0
    )
  ```
- **Eligibility Checker Users (Target: `50+` students):**
  ```dax
  Eligibility_Users =
    CALCULATE(
      DISTINCTCOUNT(analytics_events[anon_user_id]),
      analytics_events[event_name] = "eligibility_check"
    )
  ```
- **Positive User Satisfaction (Target: `80%`):**
  ```dax
  Positive_CSAT_Pct =
    DIVIDE(
      CALCULATE(COUNTROWS(analytics_events), analytics_events[csat_score] >= 4),
      CALCULATE(COUNTROWS(analytics_events), NOT ISBLANK(analytics_events[csat_score])),
      0
    )
  ```
- **Guardrail — Broken Link Report Rate (Target: `< 5%`):**
  ```dax
  Broken_Link_Rate =
    DIVIDE(
      CALCULATE(COUNTROWS(analytics_events), analytics_events[event_name] = "broken_link_report"),
      [Official_Apply_Clicks],
      0
    )
  ```

---

## 3. Suggested 1-Page Power BI Dashboard Layout
1. **Top KPI Cards (Pastel Green `#B7DDBB` accent):** Registrations · Profile Completion % · Eligibility Checker Users · Official Apply Clicks · CSAT %.
2. **Funnel Visual:** `Signup → Profile Completed → Eligibility Checked → Saved → Clicked Official Apply`.
3. **Stacked Bar Chart:** Opportunities checked by **Eligibility Status** (`Eligible`, `Potentially Eligible`, `Not Eligible`, `Missing Info`).
4. **Map / Bar Chart:** Registrations by **State** and **Qualification (`UG / Diploma / PG`)**.
5. **Line Chart:** Weekly active students and deadline saves over time.
