// CivicLens MVP Frontend Prototype — Seed Data & Client-Side Logic
// Note: Sample seed dataset for demonstration. Always verify final rules on official portals.

const OPPORTUNITIES = [
  {
    id: "nsp-csss",
    title: "PM-USP Central Sector Scheme (CSSS)",
    type: "Scholarship",
    provider: "Ministry of Education (NSP)",
    source: "NSP",
    amount: "₹12,000 – ₹20,000 / yr",
    mode: "Online",
    location: "All India",
    daysLeft: 6,
    deadlineLabel: "Closing in 6 days",
    url: "https://scholarships.gov.in/",
    quals: ["UG", "PG"],
    minCgpa: 7.5,
    years: [1, 2, 3, 4],
    incomeMax: "mid",
    skills: [],
    docs: ["Aadhaar / OTR ID", "Class 12 / Latest Marksheet", "Bank Passbook (Aadhaar-seeded)", "Income Certificate"]
  },
  {
    id: "aicte-pragati",
    title: "AICTE Technical Merit Scholarship (Sample)",
    type: "Scholarship",
    provider: "AICTE — Govt. of India",
    source: "AICTE",
    amount: "Up to ₹50,000 / yr",
    mode: "Online",
    location: "All India",
    daysLeft: 18,
    deadlineLabel: "Closing in 18 days",
    url: "https://scholarships.gov.in/",
    quals: ["UG", "Diploma"],
    minCgpa: 6.5,
    years: [1, 2, 3, 4],
    incomeMax: "mid",
    skills: ["Engineering", "Tech"],
    docs: ["Bonafide College Certificate", "Income Certificate", "Previous Year Marksheet", "ID Proof"]
  },
  {
    id: "private-stem",
    title: "Merit-Cum-Means Foundation Scholarship",
    type: "Scholarship",
    provider: "Private Foundation (Seed Example)",
    source: "Private",
    amount: "₹40,000 / yr",
    mode: "Online",
    location: "All India",
    daysLeft: 4,
    deadlineLabel: "Closing in 4 days",
    url: "https://internshala.com/competitions/scholarships/",
    quals: ["UG", "Diploma", "PG"],
    minCgpa: 7.0,
    years: [1, 2, 3, 4],
    incomeMax: "low",
    skills: [],
    docs: ["Academic Transcript", "Income Proof", "Short Statement of Purpose"]
  },
  {
    id: "state-telangana",
    title: "State Post-Matric Scholarship (Seed Example)",
    type: "Scholarship",
    provider: "State Welfare Department",
    source: "State Portal",
    amount: "Tuition Fee Reimbursement",
    mode: "Online",
    location: "Telangana",
    stateReq: "Telangana",
    daysLeft: 25,
    deadlineLabel: "Closing in 25 days",
    url: "https://scholarships.gov.in/",
    quals: ["UG", "Diploma", "PG"],
    minCgpa: 5.5,
    years: [1, 2, 3, 4],
    incomeMax: "low",
    skills: [],
    docs: ["Domicile / Bonafide Certificate", "Income Certificate", "Aadhaar Card", "Fee Receipt"]
  },
  {
    id: "aicte-ai-intern",
    title: "AI & Data Analytics Virtual Internship",
    type: "Internship",
    provider: "AICTE Verified Partner",
    source: "AICTE",
    amount: "₹15,000 / month",
    mode: "Remote",
    location: "Pan India",
    daysLeft: 5,
    deadlineLabel: "Closing in 5 days",
    url: "https://internship.aicte-india.org/internships",
    quals: ["UG", "PG"],
    minCgpa: 7.0,
    years: [2, 3, 4],
    skills: ["Python", "SQL", "ML", "AI", "Data"],
    docs: ["Updated Resume (PDF)", "GitHub / Project Link", "College ID"]
  },
  {
    id: "internshala-web",
    title: "Frontend Web Development Intern",
    type: "Internship",
    provider: "EdTech Startup (Seed Example)",
    source: "Internshala",
    amount: "₹12,000 / month",
    mode: "Remote",
    location: "Pan India",
    daysLeft: 12,
    deadlineLabel: "Closing in 12 days",
    url: "https://internshala.com/",
    quals: ["UG", "Diploma", "PG"],
    minCgpa: 6.0,
    years: [1, 2, 3, 4],
    skills: ["HTML", "CSS", "JavaScript", "React", "UI"],
    docs: ["Resume", "Portfolio / Mini-project Link"]
  },
  {
    id: "unstop-product",
    title: "Associate Product Management Intern",
    type: "Internship",
    provider: "Consumer Tech Co. (Seed Example)",
    source: "Unstop",
    amount: "₹20,000 / month",
    mode: "Hybrid",
    location: "Hyderabad / Bengaluru",
    daysLeft: 14,
    deadlineLabel: "Closing in 14 days",
    url: "https://unstop.com/",
    quals: ["UG", "PG"],
    minCgpa: 7.0,
    years: [3, 4],
    skills: ["SQL", "Product", "Analytics", "Research", "Figma"],
    docs: ["Product Case Study / Resume", "Academic Transcript"]
  },
  {
    id: "aicte-research",
    title: "Summer Research Intern — Smart Cities",
    type: "Internship",
    provider: "Government / TULIP Partner",
    source: "AICTE",
    amount: "₹10,000 / month",
    mode: "In-Office",
    location: "Multiple Cities",
    daysLeft: 21,
    deadlineLabel: "Closing in 21 days",
    url: "https://internship.aicte-india.org/",
    quals: ["UG", "PG"],
    minCgpa: 6.5,
    years: [2, 3, 4],
    skills: ["Research", "Python", "Data", "GIS"],
    docs: ["College Recommendation Letter", "Resume", "ID Proof"]
  },
  {
    id: "internshala-data",
    title: "Business & Data Analytics Intern",
    type: "Internship",
    provider: "Analytics Studio (Seed Example)",
    source: "Internshala",
    amount: "₹14,000 / month",
    mode: "Remote",
    location: "Pan India",
    daysLeft: 9,
    deadlineLabel: "Closing in 9 days",
    url: "https://internshala.com/",
    quals: ["UG", "PG"],
    minCgpa: 6.5,
    years: [2, 3, 4],
    skills: ["SQL", "Excel", "Power BI", "Data", "Analytics"],
    docs: ["Resume (PDF)", "Sample Dashboard or Project Link"]
  },
  {
    id: "aicte-cloud-sec",
    title: "Cybersecurity & Cloud Operations Intern",
    type: "Internship",
    provider: "MSME Tech Partner (Seed Example)",
    source: "AICTE",
    amount: "₹18,000 / month",
    mode: "Hybrid",
    location: "Hyderabad / Pune",
    daysLeft: 16,
    deadlineLabel: "Closing in 16 days",
    url: "https://internship.aicte-india.org/internships",
    quals: ["UG", "Diploma", "PG"],
    minCgpa: 6.8,
    years: [3, 4],
    skills: ["Linux", "Python", "Cloud", "Security", "Networking"],
    docs: ["Resume (PDF)", "College ID", "Basic GitHub / Lab Portfolio"]
  }
];

const DEFAULT_PROFILE = {
  name: "Akshaya",
  qual: "UG",
  degree: "B.Tech AI & ML",
  year: 3,
  state: "Telangana",
  cgpa: 8.1,
  skills: "Python, SQL, Machine Learning, HTML",
  interests: "AI internships, merit scholarships, product management",
  income: ""
};

let state = {
  profile: loadJSON("cl_profile", DEFAULT_PROFILE),
  saved: loadJSON("cl_saved", {}), // { id: "Saved" | "In Progress" | "Applied" }
  search: "",
  selectedCheckerId: OPPORTUNITIES[0].id
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem("cl_profile", JSON.stringify(state.profile));
  localStorage.setItem("cl_saved", JSON.stringify(state.saved));
}

// Evaluate 4-State Eligibility + Match Score
function evaluateOpportunity(opp, p) {
  const checks = [];
  let missing = false;
  let failed = false;

  // Qualification
  const qualPass = opp.quals.includes(p.qual);
  checks.push({
    label: "Qualification",
    required: opp.quals.join(" / "),
    actual: p.qual || "Missing",
    result: qualPass ? "Pass" : "Fail"
  });
  if (!qualPass) failed = true;

  // Academic Year
  const yearPass = opp.years.includes(Number(p.year));
  checks.push({
    label: "Academic Year",
    required: `Year ${opp.years.join(", ")}`,
    actual: `Year ${p.year}`,
    result: yearPass ? "Pass" : "Fail"
  });
  if (!yearPass) failed = true;

  // CGPA
  const hasCgpa = p.cgpa !== "" && !isNaN(Number(p.cgpa));
  if (!hasCgpa) {
    missing = true;
    checks.push({ label: "Minimum CGPA", required: `≥ ${opp.minCgpa}`, actual: "Not provided", result: "Missing" });
  } else {
    const cgpaPass = Number(p.cgpa) >= opp.minCgpa;
    checks.push({ label: "Minimum CGPA", required: `≥ ${opp.minCgpa}`, actual: `${p.cgpa}`, result: cgpaPass ? "Pass" : "Fail" });
    if (!cgpaPass) failed = true;
  }

  // State requirement (if any)
  if (opp.stateReq) {
    if (!p.state.trim()) {
      missing = true;
      checks.push({ label: "State / Domicile", required: opp.stateReq, actual: "Not provided", result: "Missing" });
    } else {
      const statePass = p.state.trim().toLowerCase() === opp.stateReq.toLowerCase();
      checks.push({ label: "State / Domicile", required: opp.stateReq, actual: p.state, result: statePass ? "Pass" : "Fail" });
      if (!statePass) failed = true;
    }
  }

  // Optional Income criterion
  let needsVerification = false;
  if (opp.incomeMax) {
    const rank = { low: 1, mid: 2, high: 3 };
    if (!p.income) {
      needsVerification = true;
      checks.push({
        label: "Family Income (Optional)",
        required: opp.incomeMax === "low" ? "≤ ₹2.5L / yr" : "≤ ₹8L / yr",
        actual: "Not shared (verify manually)",
        result: "Verify"
      });
    } else {
      const incPass = rank[p.income] <= rank[opp.incomeMax];
      checks.push({
        label: "Family Income",
        required: opp.incomeMax === "low" ? "≤ ₹2.5L / yr" : "≤ ₹8L / yr",
        actual: p.income === "low" ? "≤ ₹2.5L" : p.income === "mid" ? "₹2.5L–₹8L" : "> ₹8L",
        result: incPass ? "Pass" : "Fail"
      });
      if (!incPass) failed = true;
    }
  }

  // Determine 4-state status
  let status = "Eligible";
  if (failed) status = "Not Eligible";
  else if (missing) status = "Missing Info";
  else if (needsVerification) status = "Potentially Eligible";

  // Hybrid Match Score (profile rules + skill/interest overlap)
  let score = failed ? 42 : 76;
  const userTokens = `${p.skills} ${p.interests} ${p.degree}`.toLowerCase();
  if (opp.skills.length) {
    const hits = opp.skills.filter((s) => userTokens.includes(s.toLowerCase())).length;
    score += Math.min(20, hits * 7);
  } else if (opp.type === "Scholarship" && userTokens.includes("scholarship")) {
    score += 14;
  }
  if (opp.stateReq && p.state.toLowerCase() === opp.stateReq.toLowerCase()) score += 8;
  score = Math.min(98, Math.max(25, score));

  return { status, score, checks };
}

function statusClass(status) {
  if (status === "Eligible") return "status-Eligible";
  if (status === "Potentially Eligible") return "status-Potentially";
  if (status === "Not Eligible") return "status-Not";
  return "status-Missing";
}

function profileCompleteness(p) {
  const fields = [p.name, p.qual, p.degree, p.year, p.state, p.cgpa, p.skills, p.interests];
  const filled = fields.filter((f) => String(f ?? "").trim() !== "").length;
  return Math.round((filled / fields.length) * 100);
}

function filteredOpps(list) {
  const q = state.search.trim().toLowerCase();
  if (!q) return list;
  return list.filter((o) =>
    `${o.title} ${o.provider} ${o.source} ${o.type} ${o.mode} ${o.skills.join(" ")}`.toLowerCase().includes(q)
  );
}

function renderCard(opp) {
  const evalRes = evaluateOpportunity(opp, state.profile);
  const isSaved = Boolean(state.saved[opp.id]);
  const soonClass = opp.daysLeft <= 7 ? "soon" : "";
  return `
    <article class="opp-card">
      <div class="card-top">
        <span class="tag">${opp.type}</span>
        <span class="tag tag-source">${opp.source}</span>
        <span class="match-pill">${evalRes.score}% match</span>
      </div>
      <h4>${opp.title}</h4>
      <div class="opp-provider">${opp.provider} · ${opp.location}</div>
      <div class="opp-meta">
        <span>💰 ${opp.amount}</span>
        <span>📍 ${opp.mode}</span>
        <span class="${soonClass}">⏳ ${opp.deadlineLabel}</span>
      </div>
      <span class="status-pill ${statusClass(evalRes.status)}">${evalRes.status}</span>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" onclick="openChecker('${opp.id}')">Check Eligibility</button>
        <button class="btn ${isSaved ? "btn-secondary" : "btn-outline"} btn-sm" onclick="toggleSave('${opp.id}')">
          ${isSaved ? "★ Saved" : "☆ Save"}
        </button>
        <a class="btn btn-outline btn-sm" href="${opp.url}" target="_blank" rel="noopener noreferrer">Official ↗</a>
      </div>
    </article>
  `;
}

function renderAll() {
  const p = state.profile;
  const initials = (p.name || "ST").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  document.getElementById("avatarInitials").textContent = initials || "ST";
  document.getElementById("topProfileName").textContent = (p.name || "Student").split(" ")[0];
  document.getElementById("welcomeName").textContent = (p.name || "Student").split(" ")[0];

  const evaluated = OPPORTUNITIES.map((o) => ({ opp: o, ...evaluateOpportunity(o, p) }))
    .sort((a, b) => b.score - a.score);

  const eligibleCount = evaluated.filter((x) => x.status === "Eligible" || x.status === "Potentially Eligible").length;
  const urgentCount = OPPORTUNITIES.filter((o) => o.daysLeft <= 7).length;
  const savedCount = Object.keys(state.saved).length;

  document.getElementById("savedCountBadge").textContent = savedCount;
  document.getElementById("urgentCountBadge").textContent = urgentCount;
  renderNotifications();

  // KPI strip
  document.getElementById("kpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Opportunities Tracked</div><div class="kpi-value">${OPPORTUNITIES.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">Eligible / Potential</div><div class="kpi-value">${eligibleCount}</div></div>
    <div class="kpi-card"><div class="kpi-label">Closing ≤ 7 Days</div><div class="kpi-value">${urgentCount}</div></div>
    <div class="kpi-card"><div class="kpi-label">Saved Applications</div><div class="kpi-value">${savedCount}</div></div>
  `;

  // Profile completeness
  const pct = profileCompleteness(p);
  document.getElementById("profilePctText").textContent = `${pct}%`;
  document.getElementById("profileProgressBar").style.width = `${pct}%`;
  document.getElementById("profileHintText").textContent =
    pct === 100
      ? "Core profile complete! Optional income info can further unlock need-based checks."
      : "Fill remaining profile details to improve your eligibility match accuracy.";

  // Upcoming deadlines
  const soonList = [...OPPORTUNITIES].sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 4);
  document.getElementById("upcomingDeadlinesList").innerHTML = soonList
    .map(
      (o) => `
      <div class="deadline-item" onclick="openChecker('${o.id}')">
        <div><strong>${o.title}</strong><div class="opp-provider">${o.type} · ${o.source}</div></div>
        <span class="deadline-days">${o.daysLeft}d left</span>
      </div>`
    )
    .join("");

  // Dashboard cards
  const dashSch = filteredOpps(evaluated.filter((x) => x.opp.type === "Scholarship").map((x) => x.opp)).slice(0, 2);
  const dashInt = filteredOpps(evaluated.filter((x) => x.opp.type === "Internship").map((x) => x.opp)).slice(0, 2);
  document.getElementById("dashScholarships").innerHTML = dashSch.length ? dashSch.map(renderCard).join("") : `<div class="empty-state">No matching scholarships.</div>`;
  document.getElementById("dashInternships").innerHTML = dashInt.length ? dashInt.map(renderCard).join("") : `<div class="empty-state">No matching internships.</div>`;

  // Scholarships directory
  const schFilter = document.getElementById("scholarshipStatusFilter").value;
  const allSch = filteredOpps(evaluated.filter((x) => x.opp.type === "Scholarship" && (schFilter === "all" || x.status === schFilter)).map((x) => x.opp));
  document.getElementById("scholarshipsList").innerHTML = allSch.length ? allSch.map(renderCard).join("") : `<div class="empty-state">No scholarships match this filter.</div>`;

  // Internships directory
  const intMode = document.getElementById("internshipModeFilter").value;
  const intStatus = document.getElementById("internshipStatusFilter").value;
  const allInt = filteredOpps(
    evaluated
      .filter((x) => x.opp.type === "Internship" && (intMode === "all" || x.opp.mode === intMode) && (intStatus === "all" || x.status === intStatus))
      .map((x) => x.opp)
  );
  document.getElementById("internshipsList").innerHTML = allInt.length ? allInt.map(renderCard).join("") : `<div class="empty-state">No internships match this filter.</div>`;

  // Eligibility checker dropdown + result
  const sel = document.getElementById("checkerSelect");
  sel.innerHTML = OPPORTUNITIES.map((o) => `<option value="${o.id}" ${o.id === state.selectedCheckerId ? "selected" : ""}>[${o.type}] ${o.title} — ${o.source}</option>`).join("");
  renderEligibilityResult();

  // Applications view
  renderApplications();
}

function renderEligibilityResult() {
  const opp = OPPORTUNITIES.find((o) => o.id === state.selectedCheckerId) || OPPORTUNITIES[0];
  const res = evaluateOpportunity(opp, state.profile);
  const rows = res.checks
    .map(
      (c) => `
      <tr>
        <td><strong>${c.label}</strong></td>
        <td>${c.required}</td>
        <td>${c.actual}</td>
        <td><span class="status-pill ${
          c.result === "Pass" ? "status-Eligible" : c.result === "Fail" ? "status-Not" : c.result === "Missing" ? "status-Missing" : "status-Potentially"
        }">${c.result}</span></td>
      </tr>`
    )
    .join("");

  document.getElementById("eligibilityResult").innerHTML = `
    <div class="verdict-banner ${statusClass(res.status)}">
      <div>
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;">Eligibility Verdict</div>
        <h3 style="font-size:20px;margin-top:2px;">${res.status} — ${res.score}% Match</h3>
        <div style="font-size:13px;margin-top:2px;">${opp.title} (${opp.provider})</div>
      </div>
      <div class="card-actions" style="margin-top:0;padding-top:0;">
        <button class="btn btn-secondary btn-sm" onclick="toggleSave('${opp.id}')">${state.saved[opp.id] ? "★ Saved" : "☆ Save to Tracker"}</button>
        <a class="btn btn-primary btn-sm" href="${opp.url}" target="_blank" rel="noopener noreferrer">Apply on Official Site ↗</a>
      </div>
    </div>

    <div class="panel">
      <h3>Rule-by-Rule Breakdown</h3>
      <div class="table-wrap" style="margin-top:10px;">
        <table>
          <thead><tr><th>Criterion</th><th>Required</th><th>Your Profile</th><th>Result</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <h3>Required Documents Checklist</h3>
      <ul class="doc-list">${opp.docs.map((d) => `<li>${d}</li>`).join("")}</ul>
    </div>
  `;
}

function renderApplications() {
  const savedIds = Object.keys(state.saved);
  const el = document.getElementById("applicationsContainer");
  if (!savedIds.length) {
    el.innerHTML = `<div class="panel empty-state">You haven't saved any opportunities yet. Click <strong>☆ Save</strong> on any scholarship or internship card to start tracking deadlines.</div>`;
    return;
  }
  const rows = savedIds
    .map((id) => {
      const opp = OPPORTUNITIES.find((o) => o.id === id);
      if (!opp) return "";
      const currentStatus = state.saved[id];
      return `
        <tr>
          <td><strong>${opp.title}</strong><div class="opp-provider">${opp.type} · ${opp.source}</div></td>
          <td class="${opp.daysLeft <= 7 ? "soon" : ""}">${opp.deadlineLabel}</td>
          <td>
            <select onchange="updateAppStatus('${opp.id}', this.value)">
              <option value="Saved" ${currentStatus === "Saved" ? "selected" : ""}>Saved</option>
              <option value="In Progress" ${currentStatus === "In Progress" ? "selected" : ""}>In Progress</option>
              <option value="Applied" ${currentStatus === "Applied" ? "selected" : ""}>Applied</option>
            </select>
          </td>
          <td>
            <a class="btn btn-outline btn-sm" href="${opp.url}" target="_blank" rel="noopener noreferrer">Official ↗</a>
            <button class="btn btn-outline btn-sm" onclick="toggleSave('${opp.id}')">Remove</button>
          </td>
        </tr>`;
    })
    .join("");
  el.innerHTML = `<div class="panel table-wrap"><table><thead><tr><th>Opportunity</th><th>Deadline</th><th>Status</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

// Actions
window.openChecker = function (id) {
  state.selectedCheckerId = id;
  switchView("eligibility");
  renderEligibilityResult();
};

window.toggleSave = function (id) {
  if (state.saved[id]) delete state.saved[id];
  else state.saved[id] = "Saved";
  saveState();
  renderAll();
};

window.updateAppStatus = function (id, status) {
  state.saved[id] = status;
  saveState();
};

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
  document.getElementById("sidebar").classList.remove("open");
}

function populateProfileForm() {
  const p = state.profile;
  document.getElementById("profName").value = p.name;
  document.getElementById("profQual").value = p.qual;
  document.getElementById("profDegree").value = p.degree;
  document.getElementById("profYear").value = p.year;
  document.getElementById("profState").value = p.state;
  document.getElementById("profCgpa").value = p.cgpa;
  document.getElementById("profSkills").value = p.skills;
  document.getElementById("profInterests").value = p.interests;
  document.getElementById("profIncome").value = p.income || "";
}

// Grounded AI Demo Assistant
function addChatMsg(text, sender = "bot") {
  const box = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = `msg msg-${sender}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function answerQuestion(q) {
  const lower = q.toLowerCase();
  const p = state.profile;
  const evaluated = OPPORTUNITIES.map((o) => ({ opp: o, ...evaluateOpportunity(o, p) }));

  if (lower.includes("eligible") || lower.includes("qualify")) {
    const matches = evaluated.filter((x) => x.status === "Eligible" || x.status === "Potentially Eligible");
    return matches.length
      ? `Based on your profile (${p.qual}, Year ${p.year}, CGPA ${p.cgpa || "N/A"}), you're Eligible or Potentially Eligible for ${matches.length} opportunities:\n` +
        matches.map((m) => `• ${m.opp.title} (${m.status}, ${m.score}% match)`).join("\n")
      : "No exact matches right now—try updating your profile details or CGPA in My Profile.";
  }
  if (lower.includes("deadline") || lower.includes("closing") || lower.includes("soon")) {
    const soon = [...OPPORTUNITIES].sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 3);
    return "Soonest closing deadlines in CivicLens seed data:\n" + soon.map((o) => `• ${o.title} — ${o.deadlineLabel} (${o.source})`).join("\n");
  }
  if (lower.includes("document")) {
    return "Typical documents required across scholarships in CivicLens:\n• Aadhaar / OTR ID (for NSP schemes)\n• Latest Marksheet / Academic Transcript\n• Bonafide College Certificate\n• Income Certificate (for need-based aid)\n• Bank Passbook (Aadhaar-seeded)\nOpen any opportunity in the Eligibility Checker for its exact list.";
  }
  if (lower.includes("ai") || lower.includes("tech") || lower.includes("intern")) {
    const interns = evaluated.filter((x) => x.opp.type === "Internship").sort((a, b) => b.score - a.score).slice(0, 3);
    return "Top internships ranked for your skills & profile:\n" + interns.map((m) => `• ${m.opp.title} — ${m.opp.amount}, ${m.opp.mode} (${m.score}% match)`).join("\n");
  }
  return "This frontend demo answers questions strictly from CivicLens's seed dataset. Try asking: 'What am I eligible for?', 'Closing soon?', 'Required documents?', or 'AI/Tech internships'. In Phase 7, this connects to the Gemini API.";
}

function renderNotifications() {
  const urgent = [...OPPORTUNITIES].filter((o) => o.daysLeft <= 7).sort((a, b) => a.daysLeft - b.daysLeft);
  document.getElementById("notifSubtitle").textContent = `${urgent.length} urgent alert${urgent.length === 1 ? "" : "s"}`;
  const listEl = document.getElementById("notifList");
  if (!urgent.length) {
    listEl.innerHTML = `<div class="notif-empty">No deadlines closing in the next 7 days.</div>`;
    return;
  }
  listEl.innerHTML = urgent
    .map((o) => {
      const isSaved = Boolean(state.saved[o.id]);
      return `
        <div class="notif-item">
          <div class="notif-item-top">
            <strong>${o.title}</strong>
            <span class="deadline-days">${o.daysLeft}d left</span>
          </div>
          <div class="opp-provider">${o.type} · ${o.source} · ${o.amount}</div>
          <div class="notif-actions">
            <button class="btn btn-primary btn-sm" onclick="closeNotifDropdown(); openChecker('${o.id}')">Check Eligibility</button>
            <button class="btn ${isSaved ? "btn-secondary" : "btn-outline"} btn-sm" onclick="toggleSave('${o.id}')">${isSaved ? "★ Saved" : "☆ Save"}</button>
          </div>
        </div>`;
    })
    .join("");
}

function closeNotifDropdown() {
  const dd = document.getElementById("notifDropdown");
  const btn = document.getElementById("deadlineBellBtn");
  if (dd) dd.hidden = true;
  if (btn) btn.setAttribute("aria-expanded", "false");
}

// Event Listeners
document.querySelectorAll(".nav-item").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));
document.querySelectorAll("[data-goto]").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.goto)));
document.getElementById("topProfileBtn").addEventListener("click", () => switchView("profile"));
document.getElementById("deadlineBellBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  const dd = document.getElementById("notifDropdown");
  const willOpen = dd.hidden;
  dd.hidden = !willOpen;
  e.currentTarget.setAttribute("aria-expanded", String(willOpen));
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".notif-wrap")) closeNotifDropdown();
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));

document.getElementById("globalSearch").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderAll();
});

document.getElementById("scholarshipStatusFilter").addEventListener("change", renderAll);
document.getElementById("internshipModeFilter").addEventListener("change", renderAll);
document.getElementById("internshipStatusFilter").addEventListener("change", renderAll);
document.getElementById("checkerSelect").addEventListener("change", (e) => {
  state.selectedCheckerId = e.target.value;
  renderEligibilityResult();
});

document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.profile = {
    name: document.getElementById("profName").value.trim() || "Student",
    qual: document.getElementById("profQual").value,
    degree: document.getElementById("profDegree").value.trim(),
    year: Number(document.getElementById("profYear").value),
    state: document.getElementById("profState").value.trim(),
    cgpa: document.getElementById("profCgpa").value === "" ? "" : Number(document.getElementById("profCgpa").value),
    skills: document.getElementById("profSkills").value.trim(),
    interests: document.getElementById("profInterests").value.trim(),
    income: document.getElementById("profIncome").value
  };
  saveState();
  renderAll();
  const toast = document.getElementById("profileSavedToast");
  toast.textContent = "Saved! All matches & eligibility checks updated.";
  setTimeout(() => (toast.textContent = ""), 3000);
});

document.querySelectorAll(".chip").forEach((c) => {
  c.addEventListener("click", () => {
    const q = c.dataset.prompt;
    addChatMsg(q, "user");
    addChatMsg(answerQuestion(q), "bot");
  });
});

document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const q = input.value.trim();
  if (!q) return;
  addChatMsg(q, "user");
  addChatMsg(answerQuestion(q), "bot");
  input.value = "";
});

// Boot
populateProfileForm();
addChatMsg("Hi! I'm your CivicLens Assistant (Phase 5 demo). Ask me what you're eligible for, which deadlines close soon, or what documents to prepare.");
renderAll();
