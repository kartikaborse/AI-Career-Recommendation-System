# CareerAI — AI-Driven Career & Course Recommendation System

> ML-powered career recommender using **TF-IDF + Cosine Similarity**.  
> Built with HTML, CSS, JavaScript (frontend) + PHP, MySQL (backend).

---

## 📁 File Structure (Save Exactly Like This in VS Code)

```
career_recommender/          ← Your project root folder
│
├── index.html               ← Main UI (open this in browser)
├── style.css                ← All styling (dark futuristic theme)
├── dataset.js               ← Career & course data (JS format)
├── engine.js                ← ML engine (TF-IDF + Cosine Similarity)
├── ui.js                    ← UI controller (chips, form, chart, render)
│
├── api.php                  ← PHP backend API (MySQL integration)
├── schema.sql               ← MySQL database setup script
│
└── README.md                ← This file
```

---

## 🚀 Quick Start (Frontend Only — No Server Needed)

1. Open VS Code
2. Open the `career_recommender/` folder  
   **File → Open Folder → select `career_recommender`**
3. Install the **Live Server** extension (search in Extensions tab)
4. Right-click `index.html` → **Open with Live Server**
5. The app opens at `http://127.0.0.1:5500/index.html` ✅

> The JS engine runs entirely in the browser — no server needed for basic usage.

---

## 🗄️ Full Stack Setup (PHP + MySQL)

### Step 1 — Install XAMPP
Download from: https://www.apachefriends.org/  
Install → Start **Apache** and **MySQL** in the XAMPP Control Panel.

### Step 2 — Move Project Files
Copy your `career_recommender/` folder to:
```
C:\xampp\htdocs\career_recommender\
```

### Step 3 — Create the Database
Open **phpMyAdmin**: http://localhost/phpmyadmin  
1. Click **New** → Database name: `career_recommender` → Create  
2. Click **Import** → Choose `schema.sql` → Go ✅

**OR** run in MySQL CLI:
```bash
mysql -u root -p < C:\xampp\htdocs\career_recommender\schema.sql
```

### Step 4 — Run the App
Open: http://localhost/career_recommender/index.html

### Step 5 — Test the API
- All careers: http://localhost/career_recommender/api.php?action=careers
- All courses: http://localhost/career_recommender/api.php?action=courses
- Search history: http://localhost/career_recommender/api.php?action=history

---

## 🧠 ML Algorithm Explained

### 1. TF-IDF Vectorization
Each career profile (skills + interests) is treated as a **document**.  
Your input is treated as a **query document**.  
**TF** = how often a term appears in the document.  
**IDF** = how rare/important that term is across all careers.

### 2. Cosine Similarity
Measures the **angle** between two vectors (0 = no match, 1 = perfect match).  
Formula: `similarity = dot(A, B) / (|A| × |B|)`

### 3. Weighted Scoring
```
score = (3 × skill_similarity)
      + (2 × interest_similarity)  
      + (1 × education_score)
      + keyword_overlap_bonus
```

### 4. Normalisation
All scores are normalised to **0–100%** for display.

### 5. Top-K Ranking
Results sorted by score → **Top 5** returned.

---

## 🛠️ Technology Stack

| Layer         | Technology              |
|---------------|-------------------------|
| Frontend UI   | HTML5, CSS3, JavaScript |
| Fonts         | Google Fonts (Syne, DM Sans) |
| Charts        | Chart.js                |
| ML Engine     | Vanilla JS (TF-IDF + Cosine Similarity) |
| Backend API   | PHP 8+                  |
| Database      | MySQL 8 / MariaDB       |
| Dev Server    | XAMPP / Live Server     |

---

## ✅ Feature Checklist

- [x] Skill selection (chips + custom input)
- [x] Interest selection (chips + custom input)
- [x] Education level selection
- [x] TF-IDF vectorization of user profile
- [x] Cosine similarity matching
- [x] Weighted scoring (Skills ×3, Interests ×2, Education ×1)
- [x] Top 5 career recommendations
- [x] Top 5 course recommendations
- [x] Horizontal bar chart (Chart.js)
- [x] Match score progress bars
- [x] Matched skill/interest highlighting
- [x] Responsive design (mobile-friendly)
- [x] PHP REST API backend
- [x] MySQL database with full schema
- [x] Search history logging

---

## 📝 Evaluation Criteria Met

| Criterion                        | Implementation                              |
|----------------------------------|---------------------------------------------|
| Relevance of recommendations     | TF-IDF + Cosine Similarity (NLP standard)  |
| User experience                  | Dark futuristic UI, chip selectors, chart   |
| Code quality & documentation     | Separated modules, JSDoc comments           |

---

## 🔧 Customization

**Add a new career:**  
Edit `dataset.js` → add an entry to `CAREER_DATASET` array.

**Change weights:**  
Edit `engine.js` → `const WEIGHTS = { skill: 3, interest: 2, education: 1 };`

**Change color theme:**  
Edit `style.css` → update CSS variables in `:root { }` block.

---

*CareerAI © 2025 — AI-Powered Career Intelligence*
