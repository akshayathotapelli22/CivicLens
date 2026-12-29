"""CivicLens Backend Starter API (Phase 6 — Flask + MySQL + Gemini)."""
import os
import sys
from pathlib import Path
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash

# Allow importing Phase 7 AI module directly from ../07_AI_Integration
AI_DIR = Path(__file__).resolve().parent.parent / "07_AI_Integration"
if str(AI_DIR) not in sys.path:
    sys.path.insert(0, str(AI_DIR))

try:
    from gemini_assistant import ask_grounded_assistant
except ImportError:
    ask_grounded_assistant = None

load_dotenv()

app = Flask(__name__)
CORS(app)

INCOME_RANK = {"low": 1, "mid": 2, "high": 3}

# In-memory fallback seed so you can test the API before setting up MySQL
FALLBACK_OPPORTUNITIES = [
    {
        "id": "nsp-csss",
        "title": "PM-USP Central Sector Scheme (CSSS)",
        "opp_type": "Scholarship",
        "provider": "Ministry of Education (NSP)",
        "source_portal": "NSP",
        "amount_stipend": "₹12,000 – ₹20,000 / yr",
        "mode": "Online",
        "location": "All India",
        "state_requirement": None,
        "deadline_date": "2027-01-15",
        "official_url": "https://scholarships.gov.in/",
        "allowed_quals": "UG,PG",
        "allowed_years": "1,2,3,4",
        "min_cgpa": 7.5,
        "income_max_tier": "mid",
        "skills_keywords": "merit,scholarship",
        "required_documents": "Aadhaar / OTR ID; Latest Marksheet; Income Certificate",
    },
    {
        "id": "aicte-ai-intern",
        "title": "AI & Data Analytics Virtual Internship",
        "opp_type": "Internship",
        "provider": "AICTE Verified Partner",
        "source_portal": "AICTE",
        "amount_stipend": "₹15,000 / month",
        "mode": "Remote",
        "location": "Pan India",
        "state_requirement": None,
        "deadline_date": "2027-01-10",
        "official_url": "https://internship.aicte-india.org/internships",
        "allowed_quals": "UG,PG",
        "allowed_years": "2,3,4",
        "min_cgpa": 7.0,
        "income_max_tier": None,
        "skills_keywords": "python,sql,ml,ai,data",
        "required_documents": "Resume (PDF); GitHub / Project Link; College ID",
    },
]


def evaluate_eligibility(opp: dict, profile: dict) -> dict:
    """4-state Smart Eligibility Checker matching CivicLens PRD FR-3."""
    checks = []
    failed = False
    missing = False
    needs_verification = False

    quals = [q.strip() for q in opp["allowed_quals"].split(",")]
    student_qual = profile.get("qualification", "")
    qual_pass = student_qual in quals
    checks.append({"criterion": "Qualification", "required": ", ".join(quals), "actual": student_qual or "Missing", "result": "Pass" if qual_pass else "Fail"})
    if not student_qual:
        missing = True
    elif not qual_pass:
        failed = True

    years = [int(y.strip()) for y in opp["allowed_years"].split(",")]
    student_year = profile.get("academic_year")
    if student_year is None or student_year == "":
        missing = True
        checks.append({"criterion": "Academic Year", "required": f"Year {years}", "actual": "Missing", "result": "Missing"})
    else:
        yr_pass = int(student_year) in years
        checks.append({"criterion": "Academic Year", "required": f"Year {years}", "actual": f"Year {student_year}", "result": "Pass" if yr_pass else "Fail"})
        if not yr_pass:
            failed = True

    student_cgpa = profile.get("cgpa")
    min_cgpa = float(opp.get("min_cgpa", 0))
    if student_cgpa is None or student_cgpa == "":
        missing = True
        checks.append({"criterion": "Minimum CGPA", "required": f">= {min_cgpa}", "actual": "Missing", "result": "Missing"})
    else:
        cgpa_pass = float(student_cgpa) >= min_cgpa
        checks.append({"criterion": "Minimum CGPA", "required": f">= {min_cgpa}", "actual": str(student_cgpa), "result": "Pass" if cgpa_pass else "Fail"})
        if not cgpa_pass:
            failed = True

    income_max = opp.get("income_max_tier")
    if income_max:
        student_inc = profile.get("family_income_range") or ""
        if not student_inc:
            needs_verification = True
            checks.append({"criterion": "Family Income (Optional)", "required": f"<= {income_max} tier", "actual": "Not shared", "result": "Verify"})
        else:
            inc_pass = INCOME_RANK.get(student_inc, 99) <= INCOME_RANK.get(income_max, 0)
            checks.append({"criterion": "Family Income", "required": f"<= {income_max} tier", "actual": student_inc, "result": "Pass" if inc_pass else "Fail"})
            if not inc_pass:
                failed = True

    if failed:
        status = "Not Eligible"
    elif missing:
        status = "Missing Info"
    elif needs_verification:
        status = "Potentially Eligible"
    else:
        status = "Eligible"

    return {"status": status, "checks": checks}


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "CivicLens API", "gemini_ready": bool(os.getenv("GEMINI_API_KEY"))})


@app.get("/api/opportunities")
def list_opportunities():
    opp_type = request.args.get("type", "").strip().lower()
    search = request.args.get("q", "").strip().lower()
    items = FALLBACK_OPPORTUNITIES
    if opp_type:
        items = [o for o in items if o["opp_type"].lower() == opp_type]
    if search:
        items = [o for o in items if search in f"{o['title']} {o['provider']} {o['skills_keywords']}".lower()]
    return jsonify({"count": len(items), "opportunities": items})


@app.post("/api/eligibility/check")
def check_eligibility():
    data = request.get_json(silent=True) or {}
    opp_id = data.get("opportunity_id")
    profile = data.get("profile", {})
    opp = next((o for o in FALLBACK_OPPORTUNITIES if o["id"] == opp_id), None)
    if not opp:
        return jsonify({"error": "Opportunity not found"}), 404
    result = evaluate_eligibility(opp, profile)
    return jsonify({"opportunity_id": opp_id, "title": opp["title"], "official_url": opp["official_url"], **result})


@app.post("/api/register-demo")
def register_demo():
    """Example password-hashing flow (never store plaintext passwords)."""
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not email or len(password) < 8:
        return jsonify({"error": "Valid email and 8+ character password required"}), 400
    _password_hash = generate_password_hash(password)
    return jsonify({"message": "Validation passed; connect MySQL in schema.sql to persist user.", "email": email})


@app.post("/api/assistant")
def assistant():
    data = request.get_json(silent=True) or {}
    question = (data.get("question") or "").strip()
    profile = data.get("profile", {})
    if not question:
        return jsonify({"error": "Question is required"}), 400
    if ask_grounded_assistant is None:
        return jsonify({"error": "AI module not available"}), 500
    reply = ask_grounded_assistant(question=question, opportunities=FALLBACK_OPPORTUNITIES, raw_profile=profile)
    return jsonify({"reply": reply})


if __name__ == "__main__":
    app.run(debug=True, port=int(os.getenv("PORT", 5000)))
