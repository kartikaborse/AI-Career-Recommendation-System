/**
 * ui.js — User Interface Controller
 * ──────────────────────────────────────────
 * Handles:
 *  - Chip/tag UI for skill & interest selection
 *  - Education button selection
 *  - Form submission → engine → render results
 *  - Chart.js bar chart rendering
 *  - Reset functionality
 * ──────────────────────────────────────────
 */

/* ───────────────────────────────────────────
   PRESET OPTIONS
─────────────────────────────────────────── */
const PRESET_SKILLS = [
  "Python", "JavaScript", "Java", "C++", "SQL",
  "Machine Learning", "React", "Node.js", "HTML/CSS",
  "Docker", "AWS", "Data Analysis", "Excel", "Figma",
  "Communication", "Leadership", "Problem Solving",
  "Flutter", "PHP", "Git", "Linux", "NLP", "TensorFlow"
];

const PRESET_INTERESTS = [
  "AI", "Web Development", "Data Science", "Design",
  "Cybersecurity", "Cloud", "DevOps", "Mobile Apps",
  "Business", "Marketing", "Blockchain", "IoT",
  "Robotics", "Research", "Finance", "Gaming", "NLP"
];

const EDUCATION_OPTIONS = [
  "10th", "12th", "Diploma", "BCA", "BBA", "BSc",
  "BTech", "BDes", "BA", "BCom", "MTech", "MSc", "MBA", "PhD"
];

/* state */
let selectedSkills    = [];
let selectedInterests = [];
let selectedEdu       = null;
let chartInstance     = null;

/* ───────────────────────────────────────────
   INITIALISE UI
─────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderChips("skills-grid",    PRESET_SKILLS,    selectedSkills,    "skill");
  renderChips("interests-grid", PRESET_INTERESTS, selectedInterests, "interest");
  renderEduButtons();
  setupCustomInput("custom-skill",    selectedSkills,    "skills-grid",    PRESET_SKILLS,    "skill");
  setupCustomInput("custom-interest", selectedInterests, "interests-grid", PRESET_INTERESTS, "interest");
});

/* ───────────────────────────────────────────
   CHIP RENDERING
─────────────────────────────────────────── */
function renderChips(gridId, presets, selectedArr, type) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = "";
  presets.forEach(label => {
    const chip = document.createElement("div");
    chip.className = "chip" + (selectedArr.includes(label.toLowerCase()) ? " active" : "");
    chip.textContent = label;
    chip.addEventListener("click", () => toggleChip(chip, label.toLowerCase(), selectedArr));
    grid.appendChild(chip);
  });
}

function toggleChip(el, value, arr) {
  const idx = arr.indexOf(value);
  if (idx === -1) { arr.push(value); el.classList.add("active"); }
  else            { arr.splice(idx, 1); el.classList.remove("active"); }
}

/* ───────────────────────────────────────────
   CUSTOM INPUT (press Enter to add)
─────────────────────────────────────────── */
function setupCustomInput(inputId, selectedArr, gridId, presets, type) {
  const input = document.getElementById(inputId);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const val = input.value.trim().toLowerCase();
      if (!val || selectedArr.includes(val)) { input.value = ""; return; }
      selectedArr.push(val);
      // Append a custom chip (teal style)
      const grid = document.getElementById(gridId);
      const chip = document.createElement("div");
      chip.className = "chip custom-chip active";
      chip.textContent = input.value.trim();
      chip.title = "Click to remove";
      chip.addEventListener("click", () => {
        const i = selectedArr.indexOf(val);
        if (i > -1) selectedArr.splice(i, 1);
        chip.remove();
      });
      grid.appendChild(chip);
      input.value = "";
    }
  });
}

/* ───────────────────────────────────────────
   EDUCATION BUTTONS
─────────────────────────────────────────── */
function renderEduButtons() {
  const container = document.getElementById("edu-options");
  EDUCATION_OPTIONS.forEach(edu => {
    const btn = document.createElement("button");
    btn.className = "edu-btn";
    btn.textContent = edu;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".edu-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedEdu = edu.toLowerCase();
    });
    container.appendChild(btn);
  });
}

/* ───────────────────────────────────────────
   RUN RECOMMENDATION
─────────────────────────────────────────── */
function runRecommendation() {
  // Validation
  if (selectedSkills.length === 0 && selectedInterests.length === 0) {
    shakeForm(); return;
  }

  const btn = document.getElementById("submit-btn");
  btn.classList.add("loading");
  btn.querySelector(".btn-text").textContent = "Analyzing…";

  // Simulate a short processing delay for UX feel
  setTimeout(() => {
    try {
      const { results, matchedSkills, matchedInterests } = runEngine(
        selectedSkills, selectedInterests, selectedEdu
      );
      const courses = recommendCourses(selectedSkills, selectedInterests, results);
      renderResults(results, courses, matchedSkills, matchedInterests);
    } catch (err) {
      console.error("Engine error:", err);
    } finally {
      btn.classList.remove("loading");
      btn.querySelector(".btn-text").textContent = "Analyze My Profile";
    }
  }, 900);
}

/* ───────────────────────────────────────────
   RENDER RESULTS
─────────────────────────────────────────── */
function renderResults(careers, courses, matchedSkills, matchedInterests) {
  const section = document.getElementById("results-section");
  section.classList.remove("hidden");

  // Scroll to results
  setTimeout(() => section.scrollIntoView({ behavior: "smooth", block: "start" }), 100);

  // Summary chips
  const summary = document.getElementById("score-summary");
  summary.innerHTML = `
    <div class="summary-chip">Top match: <span>${careers[0]?.title || "—"}</span></div>
    <div class="summary-chip">Score: <span>${careers[0]?.matchPct || 0}%</span></div>
    <div class="summary-chip">Skills matched: <span>${matchedSkills.length}</span></div>
    <div class="summary-chip">Interests matched: <span>${matchedInterests.length}</span></div>
    <div class="summary-chip">Education: <span>${selectedEdu || "Not specified"}</span></div>
  `;

  // Career cards
  renderCareerCards(careers);

  // Chart
  renderChart(careers);

  // Courses
  renderCourseList(courses);
}

/* ─── Career Cards ─── */
function renderCareerCards(careers) {
  const container = document.getElementById("career-cards");
  container.innerHTML = "";

  careers.forEach((career, i) => {
    const card = document.createElement("div");
    card.className = `career-card${i === 0 ? " top1" : ""}`;
    card.style.animationDelay = `${i * 0.1}s`;

    const allTags = [...career.skills.slice(0, 6)];
    const tagHTML = allTags.map(t => {
      const isMatch = career.matchedSkills.includes(t) || career.matchedInterests.includes(t);
      return `<span class="tag${isMatch ? " match" : ""}">${t}</span>`;
    }).join("");

    card.innerHTML = `
      <div class="card-top">
        <div>
          <div class="card-rank ${i === 0 ? "gold" : ""}">
            ${i === 0 ? "★ BEST MATCH" : `#${i + 1} MATCH`}
          </div>
          <div class="card-title">${career.icon} ${career.title}</div>
        </div>
        <div class="card-match">${career.matchPct}%</div>
      </div>
      <div class="match-bar">
        <div class="match-fill" style="width: 0%" data-width="${career.matchPct}%"></div>
      </div>
      <div class="card-tags">${tagHTML}</div>
      <div class="card-course">
        💰 Avg. Salary: <strong>${career.salary}</strong> &nbsp;|&nbsp;
        ${career.eduCompatible ? "✅ Education compatible" : "⚠️ Consider upskilling"}
      </div>
      <div class="card-course" style="margin-top:0.3rem">
        📚 Top Course: <strong>${career.courses[0]}</strong>
      </div>
    `;
    container.appendChild(card);

    // Animate match bar after render
    requestAnimationFrame(() => {
      setTimeout(() => {
        const fill = card.querySelector(".match-fill");
        if (fill) fill.style.width = fill.dataset.width;
      }, 200 + i * 100);
    });
  });
}

/* ─── Chart ─── */
function renderChart(careers) {
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }

  const ctx = document.getElementById("matchChart").getContext("2d");
  const labels = careers.map(c => c.title);
  const data   = careers.map(c => c.matchPct);

  const gradient = ctx.createLinearGradient(0, 0, 400, 0);
  gradient.addColorStop(0,   "#f5a623");
  gradient.addColorStop(0.5, "#00d4b8");
  gradient.addColorStop(1,   "#ff5e84");

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Match %",
        data,
        backgroundColor: gradient,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: "y",  // horizontal bars
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 1000, easing: "easeOutQuart" },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.x}% match`
          },
          backgroundColor: "#1a2540",
          titleColor: "#f5a623",
          bodyColor: "#e8edf5",
          borderColor: "#f5a623",
          borderWidth: 1
        }
      },
      scales: {
        x: {
          max: 100,
          grid:  { color: "rgba(255,255,255,0.05)" },
          ticks: { color: "#7a8ba6", callback: v => v + "%" }
        },
        y: {
          grid:  { display: false },
          ticks: { color: "#e8edf5", font: { family: "'Syne', sans-serif", weight: "600" } }
        }
      }
    }
  });
}

/* ─── Course List ─── */
function renderCourseList(courses) {
  const container = document.getElementById("course-list");
  container.innerHTML = "";

  courses.forEach((course, i) => {
    const item = document.createElement("div");
    item.className = "course-item";
    item.style.animationDelay = `${i * 0.08}s`;
    item.innerHTML = `
      <div class="course-num">${String(i + 1).padStart(2, "0")}</div>
      <div class="course-info">
        <div class="course-name">${course.name}</div>
        <div class="course-platform">🎓 ${course.platform}</div>
      </div>
      <span class="course-level">${course.level}</span>
    `;
    container.appendChild(item);
  });
}

/* ───────────────────────────────────────────
   RESET
─────────────────────────────────────────── */
function resetForm() {
  selectedSkills.length    = 0;
  selectedInterests.length = 0;
  selectedEdu              = null;

  renderChips("skills-grid",    PRESET_SKILLS,    selectedSkills,    "skill");
  renderChips("interests-grid", PRESET_INTERESTS, selectedInterests, "interest");
  document.querySelectorAll(".edu-btn").forEach(b => b.classList.remove("active"));

  document.getElementById("results-section").classList.add("hidden");
  document.getElementById("input-section").scrollIntoView({ behavior: "smooth" });

  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
}

/* ───────────────────────────────────────────
   HELPERS
─────────────────────────────────────────── */
function shakeForm() {
  const card = document.querySelector(".form-card");
  card.style.animation = "none";
  card.style.border = "1px solid var(--rose)";
  setTimeout(() => {
    card.style.border = "";
    card.style.animation = "";
  }, 600);

  // Small toast
  const toast = document.createElement("div");
  toast.style.cssText = `
    position:fixed; bottom:2rem; left:50%; transform:translateX(-50%);
    background:#ff5e84; color:#fff; padding:0.75rem 1.5rem;
    border-radius:100px; font-size:0.85rem; z-index:999;
    font-family:'Syne',sans-serif; font-weight:600;
    animation: fadeUp 0.3s ease;
  `;
  toast.textContent = "Please select at least one skill or interest!";
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
