# CivicLens — Phase 7: Gemini AI Integration & Privacy Architecture

## Why This Matters for Google APM Interviews
Adding AI blindly is a weak portfolio move. CivicLens intentionally applies **three responsible AI product decisions**:

1. **2-Stage Hybrid Matching (Rules First, AI Second):** Hard eligibility rules (`UG/Diploma/PG`, year, minimum CGPA, state domicile) are computed deterministically in SQL/Python—never guessed by an LLM. Gemini handles natural-language Q&A, explanations, and semantic ranking.
2. **Strict Retrieval Grounding:** The prompt injects only **verified CivicLens database records** at `temperature=0.2`, instructing Gemini to cite exact official URLs and abstain when a fact isn't present.
3. **Data Minimization / Privacy Boundary:** `sanitize_profile_for_ai()` strips sensitive or personally identifiable fields (`email`, `password_hash`, `family_income_range`, phone, Aadhaar) **before** any request leaves the Flask server.

## How to Enable Live Gemini Responses
1. Create a free API key in **Google AI Studio** (`aistudio.google.com`).
2. Add it to `06_Backend/.env` as `GEMINI_API_KEY=...` (never push `.env` to GitHub).
3. Send a `POST` request to the `/api/assistant` endpoint on port `5000` with JSON:
```json
{
  "question": "Which AI internships match my skills?",
  "profile": {
    "qualification": "UG",
    "academic_year": 3,
    "skills": "Python, SQL, ML"
  }
}
```
