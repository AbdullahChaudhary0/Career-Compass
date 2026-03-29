# Career Compass

An AI-powered career guidance MVP that helps students and professionals discover their ideal career path through a personalised assessment quiz, rule-based recommendations, and a detailed skill-gap analysis.

---

## Features

| Feature | Description |
|---|---|
| User Registration & Login | Secure accounts stored in SQLite with Werkzeug password hashing |
| Career Assessment Quiz | 8-step guided quiz collecting CGPA, skills, interests, experience, and preferences |
| AI Career Recommendations | Deterministic scoring engine ranks 6 career paths and returns your top 3 matches |
| Skill Gap Analysis | Per-career breakdown of current skills, missing skills, recommended courses, and a learning roadmap |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router v6, plain CSS |
| Backend | Python, Flask, Flask-CORS, python-dotenv |
| AI / Logic | Pure Python rule-based scoring engine |
| Database | SQLite (via Python `sqlite3` standard library) |
| Password Hashing | Werkzeug `pbkdf2:sha256` |

---

## Project Structure

```
career_compass/
│
├── backend/
│   ├── app.py              # Flask app + all REST routes
│   ├── ai_engine.py        # Rule-based career recommendation scoring
│   ├── career_data.py      # Career metadata + skill-gap generation
│   ├── database.py         # SQLite connection helper + schema init
│   ├── models.py           # Lightweight DB helper functions
│   ├── requirements.txt    # Python dependencies
│   ├── .env                # Environment variables (Flask config)
│   └── career_compass.db   # SQLite database (auto-created on first run)
│
├── frontend/
│   ├── index.html          # Vite entry HTML
│   ├── package.json        # npm config + dependencies
│   ├── vite.config.js      # Vite config with proxy to Flask
│   └── src/
│       ├── main.jsx        # React entry point
│       ├── App.jsx         # Router + ProtectedRoute wrapper
│       ├── assets/
│       │   └── logo.png    # Compass icon placeholder
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Hero.jsx
│       │   ├── HowItWorks.jsx
│       │   ├── AuthForm.jsx
│       │   ├── ProgressBar.jsx
│       │   ├── RecommendationCard.jsx
│       │   └── SkillTag.jsx
│       ├── pages/
│       │   ├── LandingPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── AssessmentPage.jsx
│       │   ├── RecommendationsPage.jsx
│       │   └── SkillGapPage.jsx
│       ├── services/
│       │   └── api.js      # Centralised fetch wrappers for all API calls
│       ├── styles/
│       │   └── styles.css  # Global CSS (blue/white/grey palette)
│       └── utils/
│           └── storage.js  # localStorage helpers (user, results, career)
│
└── README.md
```

---

## Backend Setup

### Prerequisites
- Python 3.9+

### Steps

```bash
# 1. Enter the backend directory
cd career_compass/backend

# 2. Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate        # macOS / Linux
# venv\Scripts\activate         # Windows

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Start the Flask development server
python3 app.py
```

The backend will start at **http://localhost:5000**

The SQLite database file (`career_compass.db`) is created automatically on first startup inside the `backend/` folder.

---

## Frontend Setup

### Prerequisites
- Node.js 18+ and npm

### Steps

```bash
# 1. Enter the frontend directory
cd career_compass/frontend

# 2. Install npm dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

The frontend will start at **http://localhost:5173**

---

## Running the Full Project

Open two terminal windows:

**Terminal 1 — Backend**
```bash
cd career_compass/backend
source venv/bin/activate
python3 app.py
```

**Terminal 2 — Frontend**
```bash
cd career_compass/frontend
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## Environment File

`backend/.env` contains:

```
FLASK_ENV=development
FLASK_APP=app.py
FLASK_DEBUG=1
PORT=5000
SECRET_KEY=career-compass-secret-key-change-in-production
```

Change `SECRET_KEY` to a long random string before any public deployment.

---

## SQLite Notes

- The database file is `backend/career_compass.db`.
- Tables (`users`, `assessments`, `recommendations`) are auto-created by `database.py` on startup.
- No migrations or external database server required.
- To reset the database: delete `career_compass.db` and restart the Flask server.

---

## How Frontend and Backend Connect

- The Vite dev server proxies `/api/*` requests to `http://localhost:5000` (configured in `vite.config.js`).
- `src/services/api.js` uses `fetch` directly against `http://localhost:5000` for simplicity.
- Flask has CORS enabled via `Flask-CORS` so the browser can call the backend directly.

---

## API Summary

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/register` | Create a new user account |
| `POST` | `/login` | Authenticate and return user data |
| `POST` | `/assessment` | Submit quiz answers, get top 3 career recommendations |
| `GET` | `/recommendations?user_id=<id>` | Fetch saved recommendations for a user |
| `GET` | `/skill-gap?target_career=<name>&user_skills=<csv>` | Get skill-gap analysis for a career |

All responses follow the shape:
```json
{ "success": true, "...data fields..." }
{ "success": false, "error": "Reason" }
```

---

## User Flow

1. Open **http://localhost:5173** — see the landing page
2. Click **Register** — create an account
3. Click **Login** — authenticate
4. Complete the **8-step Assessment Quiz**
5. Submit → backend scores and returns **Top 3 Career Recommendations**
6. Click **"View Skill Gap Analysis"** on any card
7. See current skills, missing skills, recommended courses, and a learning roadmap

---

## MVP Limitations

- No JWT or session tokens — user session is stored as plain JSON in `localStorage`. Not suitable for production without proper auth.
- Recommendation engine is rule-based (no ML model). It is deterministic and explainable, but not adaptive.
- No email verification or password reset flow.
- No pagination on recommendations or assessments history.
- SQLite is single-file and not suitable for concurrent multi-server deployments.
- CORS is open (`origins="*"`) — restrict to your domain in production.

---

## Career Paths Supported

| Career | Salary Range | Job Growth |
|---|---|---|
| Software Engineer | $85,000 – $160,000 | 25% |
| Data Scientist | $90,000 – $155,000 | 35% |
| AI Engineer | $110,000 – $185,000 | 40% |
| Cybersecurity Analyst | $80,000 – $145,000 | 32% |
| Cloud Engineer | $95,000 – $165,000 | 28% |
| Product Manager | $95,000 – $170,000 | 19% |

---

## Running Locally — Step by Step

Follow these steps exactly to get the full application running on your machine.

### Prerequisites

Make sure you have these installed before starting:

| Tool | Minimum version | Check with |
|---|---|---|
| Python | 3.9+ | `python3 --version` |
| pip | any | `pip3 --version` |
| Node.js | 18+ | `node --version` |
| npm | any | `npm --version` |

If Node.js is not installed, install it via [nodejs.org](https://nodejs.org) or Homebrew (`brew install node`).

---

### Step 1 — Clone or download the project

If you have the folder already, skip this step.

```bash
# If cloning from a repo:
git clone <repo-url>
cd career_compass
```

---

### Step 2 — Start the Backend (Flask)

Open a terminal and run:

```bash
# Navigate into the backend folder
cd career_compass/backend

# Create a Python virtual environment
python3 -m venv venv

# Activate the virtual environment
source venv/bin/activate          # macOS / Linux
# venv\Scripts\activate           # Windows (Command Prompt)
# venv\Scripts\Activate.ps1       # Windows (PowerShell)

# Install all Python dependencies
pip install -r requirements.txt

# Start the Flask server
python3 app.py
```

You should see output like:
```
* Running on http://0.0.0.0:5000
* Debug mode: on
```

The backend is now running at **http://localhost:5000**. Keep this terminal open.

> The SQLite database file (`career_compass.db`) is created automatically the first time
> Flask starts. You do not need to set it up manually.

---

### Step 3 — Start the Frontend (React + Vite)

Open a **second terminal** (leave the first one running Flask) and run:

```bash
# Navigate into the frontend folder
cd career_compass/frontend

# Install npm packages
npm install

# Start the Vite development server
npm run dev
```

You should see output like:
```
  VITE v5.x  ready in 139 ms
  ➜  Local:   http://localhost:5173/
```

The frontend is now running at **http://localhost:5173**. Keep this terminal open.

---

### Step 4 — Open the App

Open your browser and go to:

```
http://localhost:5173
```

You will see the Career Compass landing page. Both servers must be running at the same
time for the app to work.

---

### Quick Reference — Both Commands at a Glance

```
Terminal 1 (Backend)                    Terminal 2 (Frontend)
─────────────────────────────────────   ─────────────────────────────────────
cd career_compass/backend               cd career_compass/frontend
source venv/bin/activate                npm install
pip install -r requirements.txt         npm run dev
python3 app.py
```

---

### Stopping the Servers

Press `Ctrl + C` in each terminal to stop the backend and frontend servers.

---

### Resetting the Database

If you want to start fresh (clear all users and data):

```bash
# Inside the backend folder (with venv activated)
rm career_compass.db
python3 app.py   # re-creates the database with empty tables
```
