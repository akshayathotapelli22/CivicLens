-- CivicLens MySQL Schema (Phase 6)
CREATE DATABASE IF NOT EXISTS civiclens CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE civiclens;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  qualification ENUM('UG', 'Diploma', 'PG') NOT NULL DEFAULT 'UG',
  degree_specialisation VARCHAR(120),
  academic_year TINYINT,
  state_location VARCHAR(80),
  cgpa DECIMAL(4,2),
  skills TEXT,
  interests TEXT,
  -- Optional sensitive field: kept strictly server-side, never sent to external LLM APIs
  family_income_range ENUM('low', 'mid', 'high') NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS opportunities (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  opp_type ENUM('Scholarship', 'Internship') NOT NULL,
  provider VARCHAR(160) NOT NULL,
  source_portal VARCHAR(80) NOT NULL,
  amount_stipend VARCHAR(100),
  mode ENUM('Remote', 'Hybrid', 'In-Office', 'Online') NOT NULL DEFAULT 'Online',
  location VARCHAR(120),
  state_requirement VARCHAR(80) NULL,
  deadline_date DATE NOT NULL,
  official_url VARCHAR(500) NOT NULL,
  allowed_quals VARCHAR(60) NOT NULL,         -- e.g. 'UG,PG'
  allowed_years VARCHAR(40) NOT NULL,         -- e.g. '1,2,3,4'
  min_cgpa DECIMAL(4,2) NOT NULL DEFAULT 0.0,
  income_max_tier ENUM('low', 'mid', 'high') NULL,
  skills_keywords TEXT,
  required_documents TEXT,
  last_verified_date DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS saved_applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  opportunity_id VARCHAR(64) NOT NULL,
  status ENUM('Saved', 'In Progress', 'Applied', 'Closed') NOT NULL DEFAULT 'Saved',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_student_opp (student_id, opportunity_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE
);

-- Sample seed rows (verify actual deadlines on official portals)
INSERT IGNORE INTO opportunities (
  id, title, opp_type, provider, source_portal, amount_stipend, mode, location,
  state_requirement, deadline_date, official_url, allowed_quals, allowed_years,
  min_cgpa, income_max_tier, skills_keywords, required_documents, last_verified_date
) VALUES
(
  'nsp-csss',
  'PM-USP Central Sector Scheme (CSSS)',
  'Scholarship',
  'Ministry of Education (NSP)',
  'NSP',
  '₹12,000 – ₹20,000 / yr',
  'Online',
  'All India',
  NULL,
  '2027-01-15',
  'https://scholarships.gov.in/',
  'UG,PG',
  '1,2,3,4',
  7.50,
  'mid',
  'merit,scholarship',
  'Aadhaar / OTR ID; Latest Marksheet; Aadhaar-seeded Bank Passbook; Income Certificate',
  '2026-12-29'
),
(
  'aicte-ai-intern',
  'AI & Data Analytics Virtual Internship',
  'Internship',
  'AICTE Verified Partner',
  'AICTE',
  '₹15,000 / month',
  'Remote',
  'Pan India',
  NULL,
  '2027-01-10',
  'https://internship.aicte-india.org/internships',
  'UG,PG',
  '2,3,4',
  7.00,
  NULL,
  'python,sql,ml,ai,data',
  'Updated Resume (PDF); GitHub / Project Link; College ID',
  '2026-12-29'
);
