# Career Compass — Complete Code Structure Explanation

This document explains every file in the project, what it does, how it works internally,
and how all the pieces connect. It is written so that anyone — including someone who did
not write the code — can read it and confidently explain the project.

---

## Table of Contents

1. [Big Picture Architecture](#1-big-picture-architecture)
2. [How the Two Sides Talk to Each Other](#2-how-the-two-sides-talk-to-each-other)
3. [The Complete User Journey](#3-the-complete-user-journey)
4. [Backend — File by File](#4-backend--file-by-file)
   - [database.py](#41-databasepy)
   - [models.py](#42-modelspy)
   - [career_data.py](#43-career_datapy)
   - [ai_engine.py](#44-ai_enginepy)
   - [app.py](#45-apppy)
   - [requirements.txt and .env](#46-requirementstxt-and-env)
5. [Frontend — File by File](#5-frontend--file-by-file)
   - [Entry Point: index.html and main.jsx](#51-entry-point-indexhtml-and-mainjsx)
   - [App.jsx — Router and Route Protection](#52-appjsx--router-and-route-protection)
   - [utils/storage.js — localStorage Helper](#53-utilsstoragejs--localstorage-helper)
   - [services/api.js — API Client](#54-servicesapijs--api-client)
   - [components/Navbar.jsx](#55-componentsnavbarjsx)
   - [components/Hero.jsx](#56-componentsherojsx)
   - [components/HowItWorks.jsx](#57-componentshowitworksjsx)
   - [components/AuthForm.jsx](#58-componentsauthformjsx)
   - [components/ProgressBar.jsx](#59-componentsprogressbarjsx)
   - [components/RecommendationCard.jsx](#510-componentsrecommendationcardjsx)
   - [components/SkillTag.jsx](#511-componentsskilltags)
   - [pages/LandingPage.jsx](#512-pageslandingpagejsx)
   - [pages/RegisterPage.jsx](#513-pagesregisterpagejsx)
   - [pages/LoginPage.jsx](#514-pagesloginpagejsx)
   - [pages/AssessmentPage.jsx](#515-pagesassessmentpagejsx)
   - [pages/RecommendationsPage.jsx](#516-pagesrecommendationspagejsx)
   - [pages/SkillGapPage.jsx](#517-pagesskillgappagejsx)
   - [styles/styles.css](#518-stylessylescss)
   - [vite.config.js and package.json](#519-viteconfigjs-and-packagejson)
6. [The SQLite Database Schema](#6-the-sqlite-database-schema)
7. [The AI Recommendation Engine — How Scoring Works](#7-the-ai-recommendation-engine--how-scoring-works)
8. [The Skill Gap Engine — How It Works](#8-the-skill-gap-engine--how-it-works)
9. [Data Flow Diagrams](#9-data-flow-diagrams)
10. [Key Design Decisions](#10-key-design-decisions)

---

## 1. Big Picture Architecture

The project is split into two completely independent applications that communicate over HTTP:

```
┌──────────────────────────────────┐        HTTP / JSON        ┌──────────────────────────────────┐
│        FRONTEND                  │ ─────────────────────────▶│         BACKEND                  │
│   React + Vite                   │                           │   Python + Flask                 │
│   Runs on port 5173              │ ◀─────────────────────────│   Runs on port 5000              │
│                                  │        JSON responses     │                                  │
│  Browser                         │                           │   SQLite database                │
│  localStorage (session data)     │                           │   AI scoring engine              │
└──────────────────────────────────┘                           └──────────────────────────────────┘
```

- The **frontend** is a React Single-Page Application (SPA). The browser loads it once and
  React Router handles all page changes without full page reloads.
- The **backend** is a Flask REST API. It receives JSON, processes it, reads/writes the
  SQLite database, and sends JSON back.
- The two applications are completely decoupled. You could replace either side without
  touching the other, as long as the API contract (URL + JSON shape) stays the same.

---

## 2. How the Two Sides Talk to Each Other

Every time the frontend needs data, it calls one of 5 API endpoints on the backend:

| Action | Frontend calls | Backend does |
|---|---|---|
| Register | `POST /register` | Validate → hash password → write to `users` table |
| Login | `POST /login` | Look up user → verify password hash → return user object |
| Submit quiz | `POST /assessment` | Save quiz data → run AI scoring → return top 3 careers |
| Fetch saved recs | `GET /recommendations?user_id=N` | Read `recommendations` table → return list |
| Skill gap | `GET /skill-gap?target_career=X&user_skills=a,b` | Compare skills → return gap analysis |

All responses follow the same shape:
```json
{ "success": true,  ...payload fields... }
{ "success": false, "error": "Reason why it failed" }
```

Flask-CORS is enabled so the browser can make requests from `localhost:5173` to `localhost:5000`
without being blocked by browser security policies.

---

## 3. The Complete User Journey

Here is the full flow a user experiences, and what happens in code at each step:

```
Step 1  Open http://localhost:5173
        → React loads, BrowserRouter renders LandingPage at route "/"

Step 2  Click "Register"
        → React Router navigates to /register
        → RegisterPage renders an AuthForm with 4 fields

Step 3  Submit registration form
        → Frontend validates: name not empty, email has @, password ≥ 6 chars, passwords match
        → api.js sends: POST /register with JSON body
        → Flask validates again (server-side), hashes password with pbkdf2:sha256,
          inserts row into users table in SQLite
        → Returns: { success: true, user_id: 3 }
        → Frontend shows success message, redirects to /login after 1.5 seconds

Step 4  Login
        → LoginPage sends POST /login
        → Flask looks up user by email in SQLite, calls check_password_hash()
        → Returns: { success: true, user: { id, full_name, email } }
        → storage.js writes the user object to localStorage under key "cc_user"
        → Frontend navigates to /assessment

Step 5  Complete the 8-step quiz
        → AssessmentPage manages a single form object in React state
        → User moves forward/back through 8 steps, each step validates before proceeding
        → ProgressBar shows "Step 3 of 8" and a % fill bar

Step 6  Submit quiz (Step 8, final)
        → api.js sends POST /assessment with all 8 answers + user_id
        → Flask saves the answers to the assessments table in SQLite
        → ai_engine.get_recommendations() scores all 6 careers and returns top 3
        → Flask saves top 3 to recommendations table, returns them in JSON
        → storage.js writes recommendations + quiz answers to localStorage
        → Frontend navigates to /recommendations

Step 7  View recommendations
        → RecommendationsPage reads from localStorage (no extra API call needed)
        → Shows 3 RecommendationCard components with match %, salary, growth, skills
        → User clicks "View Skill Gap Analysis" on one card

Step 8  View skill gap
        → storage.js saves the selected career name under "cc_selected_career"
        → SkillGapPage reads selectedCareer + quiz answers from localStorage
        → api.js sends GET /skill-gap?target_career=AI+Engineer&user_skills=Python,SQL,...
        → career_data.generate_skill_gap() compares the user's skills against required skills
        → Returns: current skills, missing skills, courses, roadmap, readiness %
        → Page renders the full analysis with coloured skill tags and a numbered roadmap
```

---

## 4. Backend — File by File

The backend has exactly 5 Python source files. Each has a single responsibility.

```
backend/
├── database.py     ← SQLite connection + table creation
├── models.py       ← All database read/write functions
├── career_data.py  ← Career definitions + skill gap logic
├── ai_engine.py    ← Recommendation scoring engine
└── app.py          ← Flask routes (the public API)
```

### 4.1 `database.py`

**Responsibility:** Know where the database file lives, open connections to it, and create
tables if they do not already exist.

```python
DB_PATH = os.path.join(os.path.dirname(__file__), "career_compass.db")
```
This line builds the absolute path to the `.db` file relative to `database.py` itself.
It means the database file is always created next to the Python files, regardless of
which directory the user runs the app from.

```python
def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row   # makes rows behave like dicts
    conn.execute("PRAGMA foreign_keys = ON")
    return conn
```
`row_factory = sqlite3.Row` is important: it means when you do `cursor.fetchone()`,
you get a Row object you can access by column name (`row["email"]`) instead of by
position (`row[2]`). This makes the code much more readable.

```python
def init_db():
    # Creates users, assessments, and recommendations tables
    # Uses CREATE TABLE IF NOT EXISTS so it is safe to call every time Flask starts
```
`init_db()` is called once at Flask startup in `app.py`. If the database file does not
exist, SQLite creates it automatically. The `IF NOT EXISTS` guard means running this
multiple times never causes an error.

**Three tables are created:**
- `users` — stores registered accounts
- `assessments` — stores each quiz submission
- `recommendations` — stores the top 3 careers returned after each quiz

---

### 4.2 `models.py`

**Responsibility:** Provide named functions for every database operation the app needs.
`app.py` never writes raw SQL — it always calls a function from `models.py`.

| Function | What it does |
|---|---|
| `create_user(full_name, email, password)` | Hashes the password and inserts a row into `users` |
| `get_user_by_email(email)` | Returns the full user row as a dict, or `None` |
| `validate_user(email, password)` | Calls `get_user_by_email` then `check_password_hash`. Returns user dict or `None` |
| `save_assessment(user_id, ...)` | Joins skills/interests lists into comma-separated strings and inserts into `assessments` |
| `get_latest_assessment(user_id)` | Fetches the most recent assessment for a user |
| `save_recommendations(user_id, careers)` | Deletes old recommendations for the user, inserts the 3 new ones |
| `fetch_recommendations_by_user(user_id)` | Returns all saved recommendations as a list of dicts |

**Password hashing:**
```python
hashed = generate_password_hash(password, method="pbkdf2:sha256")
```
The plain-text password is never stored. Only a one-way hash is saved.
`check_password_hash(stored_hash, plain_password)` verifies a login attempt.
The method is explicitly set to `pbkdf2:sha256` because Python 3.9's OpenSSL does not
support the newer `scrypt` algorithm that Werkzeug 3.x would use by default.

**List storage:**
Skills and interests are stored as comma-separated strings in SQLite
(e.g., `"Python,SQL,Docker"`) because SQLite does not have an array type. When the data
is read back, the caller can split the string on `","` to get the list again.

---

### 4.3 `career_data.py`

**Responsibility:** Be the single source of truth for everything known about each career.
Also contain the skill-gap comparison function.

**Structure of `CAREER_METADATA`:**
```python
CAREER_METADATA = {
    "Software Engineer": {
        "short_description": "...",
        "required_skills": ["Python", "JavaScript", "Data Structures", ...],
        "salary_range": "$85,000 – $160,000",
        "job_growth": "25% (Much faster than average)",
        "recommended_courses": ["CS50 ...", "The Complete Web Developer ...", ...],
        "roadmap": ["Learn programming fundamentals ...", "Study data structures ...", ...],
    },
    "Data Scientist": { ... },
    "AI Engineer": { ... },
    "Cybersecurity Analyst": { ... },
    "Cloud Engineer": { ... },
    "Product Manager": { ... },
}
```

Six careers are defined, each with 6 fields. This dictionary is imported by both
`ai_engine.py` (to build the response objects) and used directly by `generate_skill_gap`.

**`generate_skill_gap(user_skills, target_career)` — how it works:**

```
1. Look up the target career in CAREER_METADATA
2. Get required = the list of required skills for that career
3. Convert both lists to lowercase for case-insensitive comparison
4. current_skills = skills that appear in BOTH the user's list AND the required list
5. missing_skills = skills in required that are NOT in the user's list
6. recommended_skills = skills the user has that are NOT in the required list
   (extra skills they can highlight — capped at 5)
7. readiness_percentage = (number of current skills / total required skills) × 100
8. Return all of this plus the courses and roadmap from CAREER_METADATA
```

Example: User has `["Python", "TensorFlow"]`, target is `"AI Engineer"`
- Required: `["Python", "ML", "Deep Learning", "TensorFlow", "PyTorch", "Statistics", "NLP", "Neural Networks"]`
- current_skills → `["Python", "TensorFlow"]` (2 out of 8)
- missing_skills → `["ML", "Deep Learning", "PyTorch", "Statistics", "NLP", "Neural Networks"]`
- readiness_percentage → `round(2/8 × 100)` = 25%

---

### 4.4 `ai_engine.py`

**Responsibility:** Take a user's quiz answers and produce a ranked list of the top 3 careers.

**How scoring works:**

The engine maintains a score dictionary with all 6 careers starting at 0:
```python
scores = { "Software Engineer": 0, "Data Scientist": 0, "AI Engineer": 0, ... }
```

It then adds points based on 5 inputs, using 5 lookup tables (all defined as Python dicts):

**1. SKILL_WEIGHTS — skills the user selected:**
```python
"python":          { "Software Engineer": 3, "Data Scientist": 2, "AI Engineer": 2 }
"machine learning":{ "Data Scientist": 3, "AI Engineer": 3 }
"aws":             { "Cloud Engineer": 3 }
"ethical hacking": { "Cybersecurity Analyst": 3 }
```
Each skill the user has adds points to the relevant careers.
Skill matching is case-insensitive (`skills_lower = [s.lower() for s in skills]`).

**2. INTEREST_WEIGHTS — interests the user selected:**
```python
"AI":       { "AI Engineer": 4, "Data Scientist": 2 }
"Business": { "Product Manager": 4 }
"Security": { "Cybersecurity Analyst": 4 }
```
Interests carry slightly higher weights than individual skills because they signal
broader motivation.

**3. WORK_ENV_WEIGHTS — preferred work environment:**
```python
"Research":  { "AI Engineer": 3, "Data Scientist": 3 }
"Startup":   { "Software Engineer": 3, "Product Manager": 3 }
"Corporate": { "Cybersecurity Analyst": 2, "Cloud Engineer": 2, "Product Manager": 2 }
```

**4. WORK_TYPE_WEIGHTS — preferred work type:**
```python
"Analytical": { "Data Scientist": 3, "AI Engineer": 2, "Cybersecurity Analyst": 2 }
"Management": { "Product Manager": 4 }
"Creative":   { "Software Engineer": 2, "Product Manager": 2 }
```

**5. EXPERIENCE_BONUS — experience level:**
```python
"Advanced":     { "AI Engineer": 2, "Cybersecurity Analyst": 2, "Cloud Engineer": 2, "Data Scientist": 2 }
"Intermediate": { "Software Engineer": 1 }
"Beginner":     {}  # no bonus
```

**6. CGPA bonus (special rule):**
```python
if cgpa >= 3.5:
    scores["AI Engineer"] += 2
    scores["Data Scientist"] += 2
elif cgpa >= 3.0:
    scores["Software Engineer"] += 1
    scores["Data Scientist"] += 1
```
High CGPA slightly boosts analytical/research-heavy roles.

**Normalisation to percentage:**
```python
max_score = max(scores.values())
for career, score in top_3:
    raw_pct = round((score / max_score) * 100)
    match_pct = min(max(raw_pct, 40), 98)   # clamp between 40% and 98%
```
The top scorer always gets 98% (or close to it). Others are scaled relative to it.
The floor of 40% ensures no top-3 result shows an embarrassingly low match.

**Final step:**
The top 3 careers by score are selected. For each one, the full metadata object
(description, salary, growth, required skills) is fetched from `CAREER_METADATA` and
attached to the result.

---

### 4.5 `app.py`

**Responsibility:** Define the Flask application and register all API routes.
This file wires together all the other backend modules.

**Startup sequence:**
```python
load_dotenv()         # reads PORT, FLASK_DEBUG etc from .env
app = Flask(__name__)
CORS(app, origins="*") # allow browser requests from any origin
init_db()             # create tables if they don't exist
```

**Two helper functions used by every route:**
```python
def error_response(message, status=400):
    return jsonify({"success": False, "error": message}), status

def success_response(data, status=200):
    return jsonify({"success": True, **data}), status
```
This ensures every response in the app follows the same shape.

**Route: `POST /register`**
1. Parse JSON body (`request.get_json(silent=True)` — `silent=True` means no crash if body is empty)
2. Strip and lowercase the email
3. Validate: name not empty, email has `@`, password ≥ 6 chars, passwords match
4. Check if email already exists (`get_user_by_email`) — return 409 if it does
5. Call `create_user` → insert into SQLite
6. Return 201 Created with the new user_id

**Route: `POST /login`**
1. Parse JSON body
2. Call `validate_user(email, password)` → returns user dict or None
3. If None → return 401 Unauthorized
4. If valid → return the user's id, full_name, email (never return the hashed password)

**Route: `POST /assessment`**
1. Parse and validate all 9 fields
2. `save_assessment(...)` → write to SQLite assessments table
3. `get_recommendations(...)` → run the AI scoring engine
4. `save_recommendations(user_id, careers)` → write top 3 to recommendations table
5. Return the 3 career objects in JSON

**Route: `GET /recommendations`**
1. Read `user_id` from query string
2. `fetch_recommendations_by_user(user_id)` → read from SQLite
3. Return the list (this is used if the frontend ever needs to re-fetch saved data)

**Route: `GET /skill-gap`**
1. Read `target_career` and `user_skills` from query string
2. Split `user_skills` on comma to rebuild a list
3. `generate_skill_gap(user_skills, target_career)` → compare and compute
4. If career not found → return 404
5. Return the full skill-gap object

---

### 4.6 `requirements.txt` and `.env`

**`requirements.txt`** — the four Python packages the backend needs:
```
Flask==3.0.3        # the web framework
flask-cors==4.0.1   # adds CORS headers so the browser can call the API
python-dotenv==1.0.1 # reads the .env file into os.environ
Werkzeug==3.0.3     # provides password hashing utilities
```

**`.env`** — environment configuration loaded by `python-dotenv`:
```
FLASK_ENV=development
FLASK_APP=app.py
FLASK_DEBUG=1        # enables hot-reload and debug error pages
PORT=5000
SECRET_KEY=...
```
`app.py` reads `PORT` and `FLASK_DEBUG` from these values. The `.env` file is never
committed to version control in a real project — it contains secrets.

---

## 5. Frontend — File by File

The frontend has a clear 4-layer structure:

```
src/
├── main.jsx          ← Bootstrap React into the HTML page
├── App.jsx           ← Router setup + protected route guard
├── utils/storage.js  ← All localStorage reads and writes
├── services/api.js   ← All HTTP calls to the backend
├── components/       ← Reusable UI building blocks (7 components)
├── pages/            ← Full page screens (6 pages)
└── styles/styles.css ← All styling in one file
```

### 5.1 Entry Point: `index.html` and `main.jsx`

**`index.html`** is the single HTML file that Vite serves. It has one important element:
```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```
The entire React app is mounted into `<div id="root">`.

**`main.jsx`** is the JavaScript entry point:
```jsx
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```
It imports `styles.css` (applying global styles) and renders the `<App>` component
into the root div. `React.StrictMode` helps catch bugs during development by running
effects twice in dev mode.

---

### 5.2 `App.jsx` — Router and Route Protection

This file does two things:

**1. Defines all URL routes:**
```jsx
<Route path="/"               element={<LandingPage />} />
<Route path="/login"          element={<LoginPage />} />
<Route path="/register"       element={<RegisterPage />} />
<Route path="/assessment"     element={<ProtectedRoute><AssessmentPage /></ProtectedRoute>} />
<Route path="/recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
<Route path="/skill-gap"      element={<ProtectedRoute><SkillGapPage /></ProtectedRoute>} />
<Route path="*"               element={<Navigate to="/" replace />} />
```
The last route (`path="*"`) is a catch-all — any unknown URL redirects to the homepage.

**2. Implements `ProtectedRoute`:**
```jsx
function ProtectedRoute({ children }) {
  const user = loadUser();   // reads from localStorage
  return user ? children : <Navigate to="/login" replace />;
}
```
Before rendering `/assessment`, `/recommendations`, or `/skill-gap`, it checks if a
user object exists in localStorage. If not, the user is redirected to `/login`.
This prevents unauthenticated access to protected pages.

---

### 5.3 `utils/storage.js` — localStorage Helper

**Why this exists:** Multiple pages need to read and write the same data (user session,
quiz answers, recommendations, selected career). Centralising all localStorage keys
in one file means there is only one place to update if a key name needs to change.

**Four namespaced keys:**
```javascript
const KEYS = {
  user:           'cc_user',           // logged-in user object
  assessment:     'cc_assessment',     // quiz form answers
  recommendations:'cc_recommendations',// array of top 3 career objects
  selectedCareer: 'cc_selected_career',// string: which career was clicked
};
```
The `cc_` prefix ("career compass") avoids conflicts with other apps.

**Functions provided:**
- `saveUser(user)` / `loadUser()` / `removeUser()` — session management
- `saveAssessment(data)` / `loadAssessment()` — quiz form state
- `saveRecommendations(data)` / `loadRecommendations()` — results after quiz
- `saveSelectedCareer(career)` / `loadSelectedCareer()` — skill gap selection
- `clearAll()` — full logout cleanup (removes all 4 keys)

All `load*` functions wrap `JSON.parse` in a try/catch. This prevents crashes if
localStorage contains corrupted data from a previous session.

---

### 5.4 `services/api.js` — API Client

**Why this exists:** If the backend URL ever changes (e.g., from localhost to a
deployed server), you change it in exactly one place.

**The core `request` function:**
```javascript
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}
```
- All requests go through this single function
- `Content-Type: application/json` is always set
- If the HTTP status is not 2xx (`!res.ok`), it throws an Error using the `error` field
  from the backend's error response. This means callers can `catch` it and display the
  backend's exact validation message to the user.

**Five exported functions:**
```javascript
registerUser(payload)        // POST /register
loginUser(payload)           // POST /login
submitAssessment(payload)    // POST /assessment
getRecommendations(userId)   // GET  /recommendations?user_id=N
getSkillGap(career, skills)  // GET  /skill-gap?target_career=X&user_skills=a,b,c
```
All are async functions that return the parsed JSON response.

---

### 5.5 `components/Navbar.jsx`

Renders the top navigation bar present on every page.

**Logic:**
- Calls `loadUser()` on each render to check if someone is logged in
- If logged in: shows the user's first name, an "Assessment" link, and a "Logout" button
- If not logged in: shows "Login" and "Register" buttons
- "Logout" calls `clearAll()` (wipes localStorage) and navigates to "/"
- The brand logo links to "/" so clicking it always returns to the landing page

---

### 5.6 `components/Hero.jsx`

The large banner section on the landing page.

**Logic:**
- Calls `loadUser()` to check login state
- The "Start Career Assessment" button calls `handleCTA()`:
  - If logged in → navigate to `/assessment`
  - If not logged in → navigate to `/login`
- Contains an animated compass emoji with CSS `float` keyframe animation
- Shows 3 stats (6 career paths, AI-powered, Free)

---

### 5.7 `components/HowItWorks.jsx`

A static section rendered below the hero on the landing page.

**Structure:** Loops over an array of 4 step objects:
```javascript
const STEPS = [
  { icon: '📝', title: 'Register Account', description: '...' },
  { icon: '🎯', title: 'Take Career Assessment Quiz', description: '...' },
  { icon: '🤖', title: 'Get AI Career Recommendations', description: '...' },
  { icon: '📈', title: 'View Skill Gap Analysis', description: '...' },
];
```
Each step renders as a card. The blue numbered badge (`step-number` class) is positioned
absolutely above the card using CSS `position: absolute; top: -14px`.

---

### 5.8 `components/AuthForm.jsx`

A reusable form shell used by both `RegisterPage` and `LoginPage`.

**Props it accepts:**
- `title`, `subtitle` — the heading area
- `fields` — a JSX element (the actual inputs, passed in from the parent page)
- `onSubmit` — the form submit handler
- `submitLabel` — button text ("Create Account" or "Sign In")
- `loading` — disables the button and shows "Please wait…" while the API call is pending
- `error`, `success` — shows coloured alert boxes above the form
- `footerText`, `footerLink`, `footerLinkLabel` — the "Already have an account? Sign in here" line

Using a shared `AuthForm` means both auth pages share the same card layout,
logo positioning, and loading/error display logic.

---

### 5.9 `components/ProgressBar.jsx`

Displays "Step 3 of 8 — 38%" with a filled blue bar.

**Props:** `current` (number), `total` (number), optional `label`

```jsx
const pct = Math.round((current / total) * 100);
<div className="progress-fill" style={{ width: `${pct}%` }} />
```
The fill width is set as an inline style so it animates smoothly with CSS transition.

---

### 5.10 `components/RecommendationCard.jsx`

A card that displays one career recommendation.

**Props:** `career` (object), `rank` (0/1/2), `onViewSkillGap` (callback)

**What it renders:**
- Rank badge: "Top Match" / "2nd Match" / "3rd Match" in gold/silver/bronze colours
- Large match percentage (e.g., `98%`)
- A narrow filled bar showing the match visually
- Career title, short description
- Two meta rows: salary range and job growth
- Up to 5 required skill tags
- A "View Skill Gap Analysis" button that calls `onViewSkillGap(career_name)`

The rank is used to apply different CSS border colours (`rank-gold`, `rank-silver`, `rank-bronze`).

---

### 5.11 `components/SkillTag.jsx`

The smallest component in the project. Renders a single coloured pill/badge.

```jsx
export default function SkillTag({ label, variant = 'default' }) {
  return <span className={`skill-tag skill-tag-${variant}`}>{label}</span>;
}
```

**Variants and their colours:**
- `current` → green (skills the user has)
- `missing` → red (skills the user needs to learn)
- `recommended` → amber (bonus skills the user has that aren't required)
- `required` → blue (all skills needed for a career, shown on recommendation cards)
- `default` → grey

---

### 5.12 `pages/LandingPage.jsx`

Composes the landing page from three components: `Navbar`, `Hero`, `HowItWorks`.
Also adds a blue gradient CTA section and a footer. No logic — purely layout.

---

### 5.13 `pages/RegisterPage.jsx`

**State managed:** `form` (4 fields), `error`, `success`, `loading`

**Validation (frontend, runs before the API call):**
1. Full name is not empty
2. Email contains `@`
3. Password is at least 6 characters
4. Passwords match

**On submit:**
1. Calls `registerUser(form)` from `api.js`
2. On success: shows success message, waits 1.5 seconds, navigates to `/login`
3. On error: shows the error message returned by the backend (e.g., "email already exists")

The form fields are passed as a JSX element (`fields` prop) into `AuthForm`.

---

### 5.14 `pages/LoginPage.jsx`

**State managed:** `form` (email + password), `error`, `success`, `loading`

**On submit:**
1. Calls `loginUser(form)` from `api.js`
2. On success: calls `saveUser(data.user)` to write the user to localStorage,
   shows success message, navigates to `/assessment` after 1 second
3. On error: shows the backend error ("Invalid email or password.")

---

### 5.15 `pages/AssessmentPage.jsx`

The most complex page in the project.

**State managed:**
- `step` — which of the 8 steps is currently visible (starts at 1)
- `form` — object holding all 8 answers
- `error` — validation message shown above the navigation buttons
- `loading` — disables the submit button while the API call runs

**Key functions:**

`set(field, value)` — updates a single field in the form state:
```javascript
setForm((prev) => ({ ...prev, [field]: value }));
```

`toggleList(field, value)` — adds or removes a value from an array field (used for
multi-select skills and interests):
```javascript
list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
```

`validateStep()` — a switch statement that checks the current step's required input.
Each step has specific rules. Returns an error string or null.

`renderStep()` — another switch statement that returns the JSX for the current step.
Steps 2, 6, 7, 8 use radio buttons. Steps 4 and 5 use a checkbox grid.
Steps 1 and 3 use text/number inputs.

`handleSubmit()` — runs on the final step:
1. Validates step 8
2. Attaches `user_id` and converts CGPA to a float
3. Calls `submitAssessment(payload)`
4. Saves quiz form answers and recommendations to localStorage
5. Navigates to `/recommendations`

---

### 5.16 `pages/RecommendationsPage.jsx`

**On mount (`useEffect`):** Reads recommendations from localStorage and sets them
into component state. No API call is made here — the data was already saved during
the assessment submission.

**If no recommendations exist:** Shows an empty state with a button to take the assessment.

**If recommendations exist:** Renders a `<RecommendationCard>` for each of the 3 careers.

**When "View Skill Gap Analysis" is clicked:**
```javascript
function handleViewSkillGap(careerName) {
  saveSelectedCareer(careerName);  // write to localStorage
  navigate('/skill-gap');          // navigate to skill gap page
}
```
The selected career name is saved so `SkillGapPage` can read it.

---

### 5.17 `pages/SkillGapPage.jsx`

**On mount (`useEffect`):** Runs an async function `fetchGap()`:
1. Reads `selectedCareer` from localStorage
2. Reads `assessment.skills` from localStorage (the skills the user selected in the quiz)
3. Calls `getSkillGap(career, userSkills)` from `api.js`
4. Sets the returned `skill_gap` object into component state

**Three render states:**
- Loading: spinner + "Analysing your skill gaps…"
- Error: error message + "Back to Recommendations" button
- Success: full analysis layout

**What the success view renders:**
1. **Readiness card** — blue gradient card with the career name and a big percentage.
   The text below the bar changes based on the score (< 40% / 40–75% / ≥ 75%).
2. **Skills overview grid** — three side-by-side cards:
   - "Skills You Have" → green `SkillTag` for each current skill
   - "Skills to Acquire" → red `SkillTag` for each missing skill
   - "Bonus Skills" → amber `SkillTag` (only shown if user has skills outside the required set)
3. **Recommended Courses** — numbered list of 5 courses
4. **Learning Roadmap** — numbered steps connected by a vertical line (CSS `position: absolute`)

---

### 5.18 `styles/styles.css`

One file, ~600 lines. All styling is here — no CSS modules, no styled-components.

**CSS custom properties (variables) at the top:**
```css
:root {
  --blue-600: #2563EB;   /* primary brand colour */
  --grey-50:  #F8FAFC;   /* page backgrounds */
  --white:    #FFFFFF;
  --green-500: #22C55E;  /* success / current skills */
  --red-500:   #EF4444;  /* errors / missing skills */
  --amber-400: #FBBF24;  /* recommended skills */
  --radius-md: 10px;
  --shadow-md: 0 4px 12px rgba(0,0,0,.1);
}
```

**Sections in the file (in order):**
1. Reset & base (`*, html, body`)
2. Utility classes (`.mt-sm`, `.text-accent`)
3. Button variants (`.btn`, `.btn-primary`, `.btn-outline`, `.btn-ghost`, `.btn-sm`, `.btn-lg`)
4. Alert boxes (`.alert-error`, `.alert-success`)
5. Navbar
6. Hero section + animations (`@keyframes float`, `@keyframes spin`)
7. How It Works cards
8. CTA section + footer
9. Auth page + form inputs
10. Progress bar
11. Assessment page + radio/checkbox options
12. Recommendations page + cards
13. Skill tags
14. Skill Gap page + readiness card + roadmap
15. Empty state + loading spinner
16. Responsive breakpoints (`@media (max-width: 768px)`)

---

### 5.19 `vite.config.js` and `package.json`

**`vite.config.js`:**
```javascript
export default defineConfig({
  plugins: [react()],       // enables JSX compilation
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
```
The proxy maps `/api/*` → `http://localhost:5000/*`. This is an optional convenience
for development (allows calling `/api/login` instead of the full URL). The current code
uses the full URL in `api.js`, but the proxy is there if needed.

**`package.json`** — the four runtime dependencies:
```json
"react": "^18.3.1",
"react-dom": "^18.3.1",
"react-router-dom": "^6.24.1"
```
And two dev dependencies:
```json
"@vitejs/plugin-react": "^4.3.1",   // JSX support + fast refresh
"vite": "^5.3.4"                     // build tool + dev server
```

---

## 6. The SQLite Database Schema

```
┌─────────────────────────────────────────────┐
│                   users                     │
├─────────────┬──────────┬────────────────────┤
│ id          │ INTEGER  │ PK, AUTOINCREMENT   │
│ full_name   │ TEXT     │ NOT NULL            │
│ email       │ TEXT     │ NOT NULL, UNIQUE    │
│ password    │ TEXT     │ NOT NULL (hashed)   │
│ created_at  │ TIMESTAMP│ DEFAULT NOW         │
└─────────────┴──────────┴────────────────────┘
         │
         │ user_id (FK)
         ▼
┌─────────────────────────────────────────────┐
│                assessments                  │
├──────────────────┬──────────────────────────┤
│ id               │ INTEGER PK AUTOINCREMENT │
│ user_id          │ INTEGER FK → users.id    │
│ cgpa             │ REAL                     │
│ qualification    │ TEXT                     │
│ degree           │ TEXT                     │
│ skills           │ TEXT  (comma-separated)  │
│ interests        │ TEXT  (comma-separated)  │
│ experience       │ TEXT                     │
│ work_preference  │ TEXT                     │
│ preferred_work_type │ TEXT                  │
│ created_at       │ TIMESTAMP DEFAULT NOW    │
└──────────────────┴──────────────────────────┘
         │
         │ user_id (FK)
         ▼
┌─────────────────────────────────────────────┐
│              recommendations                │
├──────────────────┬──────────────────────────┤
│ id               │ INTEGER PK AUTOINCREMENT │
│ user_id          │ INTEGER FK → users.id    │
│ career_name      │ TEXT                     │
│ match_percentage │ REAL                     │
│ created_at       │ TIMESTAMP DEFAULT NOW    │
└──────────────────┴──────────────────────────┘
```

---

## 7. The AI Recommendation Engine — How Scoring Works

A worked example to make the scoring concrete.

**Input:** User has skills `["Python", "Machine Learning", "TensorFlow"]`,
interests `["AI", "Data"]`, experience `"Advanced"`, work environment `"Research"`,
work type `"Analytical"`, CGPA `3.8`.

**Scores start at zero:**
```
Software Engineer: 0   Data Scientist: 0   AI Engineer: 0
Cybersecurity: 0       Cloud Engineer: 0   Product Manager: 0
```

**After skill weights:**
- Python → Software Engineer +3, Data Scientist +2, AI Engineer +2
- Machine Learning → Data Scientist +3, AI Engineer +3
- TensorFlow → AI Engineer +3

```
Software Engineer: 3   Data Scientist: 5   AI Engineer: 8
Cybersecurity: 0       Cloud Engineer: 0   Product Manager: 0
```

**After interest weights:**
- AI → AI Engineer +4, Data Scientist +2
- Data → Data Scientist +4, AI Engineer +2

```
Software Engineer: 3   Data Scientist: 11   AI Engineer: 14
Cybersecurity: 0       Cloud Engineer: 0    Product Manager: 0
```

**After work environment (Research):**
- AI Engineer +3, Data Scientist +3

```
Data Scientist: 14   AI Engineer: 17   (others unchanged)
```

**After work type (Analytical):**
- Data Scientist +3, AI Engineer +2, Cybersecurity +2

```
Data Scientist: 17   AI Engineer: 19   Cybersecurity: 2
```

**After experience (Advanced):**
- AI Engineer +2, Data Scientist +2, Cybersecurity +2, Cloud +2

```
Data Scientist: 19   AI Engineer: 21   Cybersecurity: 4   Cloud: 2
```

**After CGPA (3.8 ≥ 3.5):**
- AI Engineer +2, Data Scientist +2

```
Final: AI Engineer: 23   Data Scientist: 21   Cybersecurity: 4
```

**Normalisation:**
- max_score = 23
- AI Engineer: round(23/23 × 100) = 100 → clamped to 98%
- Data Scientist: round(21/23 × 100) = 91%
- Cybersecurity: round(4/23 × 100) = 17 → clamped to 40% (floor)

**Result:** AI Engineer (98%), Data Scientist (91%), Cybersecurity Analyst (40%)

---

## 8. The Skill Gap Engine — How It Works

Simple set comparison:

```
required = career's required skill list (from CAREER_METADATA)
user_has = skills the user selected in the quiz

current_skills  = required ∩ user_has   (intersection)
missing_skills  = required - user_has   (difference)
bonus_skills    = user_has - required   (user extras, up to 5)

readiness = len(current_skills) / len(required) × 100
```

Everything is lowercased before comparison so "Python" == "python" == "PYTHON".

---

## 9. Data Flow Diagrams

### Registration Flow

```
User fills form → RegisterPage validates locally
  → api.js: POST /register { full_name, email, password, confirm_password }
    → app.py validates (server-side)
    → models.create_user() → werkzeug.generate_password_hash()
    → INSERT INTO users ...
  ← { success: true, user_id: 3 }
→ Show success message → redirect to /login
```

### Login Flow

```
User fills form → LoginPage validates locally
  → api.js: POST /login { email, password }
    → app.py validates
    → models.validate_user()
      → models.get_user_by_email() → SELECT * FROM users WHERE email = ?
      → werkzeug.check_password_hash(stored, plain)
  ← { success: true, user: { id, full_name, email } }
→ storage.saveUser(user) → localStorage["cc_user"]
→ navigate to /assessment
```

### Assessment → Recommendations Flow

```
User completes 8 steps → handleSubmit()
  → api.js: POST /assessment { user_id, cgpa, skills[], interests[], ... }
    → app.py validates all fields
    → models.save_assessment() → INSERT INTO assessments ...
    → ai_engine.get_recommendations()
      → build scores dict
      → apply SKILL_WEIGHTS, INTEREST_WEIGHTS, WORK_ENV_WEIGHTS, etc.
      → sort → top 3 → attach CAREER_METADATA
    → models.save_recommendations() → DELETE old + INSERT 3 rows
  ← { success: true, recommendations: [ {...}, {...}, {...} ] }
→ storage.saveRecommendations(recs)
→ storage.saveAssessment(formData)
→ navigate to /recommendations
```

### Skill Gap Flow

```
User clicks "View Skill Gap" on a card
  → storage.saveSelectedCareer("AI Engineer")
  → navigate to /skill-gap

SkillGapPage mounts
  → career = storage.loadSelectedCareer()    // "AI Engineer"
  → assessment = storage.loadAssessment()
  → userSkills = assessment.skills           // ["Python", "TensorFlow", ...]
  → api.js: GET /skill-gap?target_career=AI+Engineer&user_skills=Python,TensorFlow,...
    → app.py parses query params
    → career_data.generate_skill_gap(userSkills, targetCareer)
      → intersection / difference of skill sets
      → calculate readiness %
  ← { success: true, skill_gap: { current_skills, missing_skills, courses, roadmap, ... } }
→ Render readiness card, skill tags, courses, roadmap
```

---

## 10. Key Design Decisions

| Decision | Why |
|---|---|
| SQLite as the database | No installation required, zero configuration, single file, perfect for an MVP. Python has built-in `sqlite3` support. |
| `row_factory = sqlite3.Row` | Lets us write `row["email"]` instead of `row[2]`. Makes model code readable and safe against column reordering. |
| `pbkdf2:sha256` for hashing | Werkzeug 3.x defaults to `scrypt` which requires a modern OpenSSL version. `pbkdf2:sha256` works universally with Python 3.9+ and is still secure for an MVP. |
| Storing recommendations in localStorage | Avoids an extra API call on the recommendations page. The data was just returned from the assessment API — no need to fetch it again immediately. |
| Rule-based AI engine (no ML model) | Deterministic, explainable, no training data required, runs in microseconds. Appropriate for an MVP. |
| Comma-separated lists in SQLite | Skills and interests are stored as `"Python,SQL,Docker"` strings. SQLite has no array type. This is an MVP simplification — a production system would use a junction table. |
| `silent=True` in `request.get_json()` | Prevents Flask from returning a 400 error if the request body is missing or malformed JSON. The validation code handles it gracefully instead. |
| Single `styles.css` file | Keeps styling simple and easy to overview. For a larger project with more components, CSS Modules or a component library would be appropriate. |
| `ProtectedRoute` in `App.jsx` | Prevents unauthenticated users from accessing `/assessment`, `/recommendations`, and `/skill-gap`. It is a simple localStorage check — not a true JWT/session guard, but sufficient for an MVP. |
| `clearAll()` on logout | Removes all four localStorage keys in one call, ensuring no stale data persists between user sessions. |
