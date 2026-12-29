"""CivicLens Grounded AI Opportunity Assistant (Phase 7 — Google GenAI SDK)."""
import json
import os
from typing import Dict, List

SYSTEM_INSTRUCTION = """You are CivicLens AI, an assistant helping Indian UG, Diploma, and PG students discover scholarships and internships.

STRICT GROUNDING RULES:
1. Answer ONLY using the verified opportunities JSON provided in the prompt.
2. NEVER invent deadlines, stipend amounts, eligibility rules, or URLs.
3. Always include the exact official_url when recommending an opportunity.
4. If the provided dataset does not contain the answer, clearly state that you don't have verified information for it and suggest checking the official portal.
5. Keep responses concise, warm, and bullet-pointed."""

# Fields safe to share with the LLM (strictly excludes email, password, phone, Aadhaar, income)
SAFE_PROFILE_FIELDS = ("qualification", "degree_specialisation", "academic_year", "state_location", "skills", "interests")


def sanitize_profile_for_ai(raw_profile: Dict) -> Dict:
    return {k: raw_profile[k] for k in SAFE_PROFILE_FIELDS if raw_profile.get(k)}


def ask_grounded_assistant(question: str, opportunities: List[Dict], raw_profile: Dict) -> str:
    """Calls Gemini using the modern google-genai SDK with strict DB grounding."""
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return (
            "GEMINI_API_KEY is not set yet. Add it to 06_Backend/.env to enable live Gemini responses. "
            "Meanwhile, you can test the Eligibility Checker and Opportunities endpoints!"
        )

    from google import genai
    from google.genai import types

    safe_profile = sanitize_profile_for_ai(raw_profile or {})
    context_payload = {
        "student_profile_non_sensitive": safe_profile,
        "verified_opportunities": opportunities,
    }
    prompt = (
        f"Student question: {question}\n\n"
        f"Verified CivicLens Data (JSON):\n{json.dumps(context_payload, ensure_ascii=False, indent=2)}"
    )

    model_name = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")
    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model=model_name,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            temperature=0.2,  # Low temperature for factual grounding
            max_output_tokens=512,
        ),
    )
    return response.text or "I couldn't generate a grounded response right now. Please try again."
