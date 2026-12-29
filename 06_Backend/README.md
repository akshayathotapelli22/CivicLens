# CivicLens — Phase 6: Backend Setup (Windows PowerShell)

## 1. Create a virtual environment & install packages
```powershell
cd C:\Users\ANUSHA\OneDrive\Documents\CIVICLENS\06_Backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 2. Create `.env` (never commit this file to GitHub!)
Create a file named `.env` inside `06_Backend/`:
```env
GEMINI_API_KEY=your_google_ai_studio_api_key_here
GEMINI_MODEL=gemini-3.5-flash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=civiclens
```

## 3. Set up MySQL (optional for initial API testing)
Run `schema.sql` in MySQL Workbench or via CLI to create the `civiclens` database and tables.

## 4. Start the Flask API
```powershell
python app.py
```
The server starts locally on port `5000`. Open the `/api/health` endpoint in your browser to verify it's running.
