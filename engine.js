/**
 * engine.js — ML Recommendation Engine
 * ──────────────────────────────────────────────────────────────
 * Implements:
 *   1. TF-IDF vectorization of user profile & career documents
 *   2. Cosine Similarity for semantic matching
 *   3. Weighted scoring: Skills ×3, Interests ×2, Education ×1
 *   4. Top-K ranking of results
 * ──────────────────────────────────────────────────────────────
 */

/* ───────────────────────────────────────────
   1. TEXT UTILITIES
─────────────────────────────────────────── */

/**
 * Normalize text to lowercase tokens.
 * @param {string|string[]} input
 * @returns {string[]}
 */
function tokenize(input) {
  const text = Array.isArray(input) ? input.join(" ") : (input || "");
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+.#]/g, " ")
    .split(/\s+/)
    .filter(t => t.length > 1);
}

/**
 * Compute Term Frequency for a token list.
 * TF(t) = count(t in doc) / total_tokens_in_doc
 * @param {string[]} tokens
 * @returns {Object} tf map
 */
function computeTF(tokens) {
  const tf = {};
  const total = tokens.length || 1;
  tokens.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
  Object.keys(tf).forEach(t => { tf[t] /= total; });
  return tf;
}

/**
 * Compute Inverse Document Frequency across a corpus.
 * IDF(t) = log( N / (1 + df(t)) )
 * @param {string[][]} corpus  — array of token arrays
 * @returns {Object} idf map
 */
function computeIDF(corpus) {
  const N = corpus.length;
  const df = {};
  corpus.forEach(tokens => {
    const unique = new Set(tokens);
    unique.forEach(t => { df[t] = (df[t] || 0) + 1; });
  });
  const idf = {};
  Object.keys(df).forEach(t => {
    idf[t] = Math.log((N + 1) / (1 + df[t])) + 1; // smoothed
  });
  return idf;
}

/**
 * Build a TF-IDF vector for a token list given a vocab+idf map.
 * @param {string[]} tokens
 * @param {Object} idf
 * @param {string[]} vocab
 * @returns {number[]}
 */
function buildVector(tokens, idf, vocab) {
  const tf = computeTF(tokens);
  return vocab.map(term => (tf[term] || 0) * (idf[term] || 1));
}

/**
 * Cosine similarity between two equal-length numeric arrays.
 * @param {number[]} a
 * @param {number[]} b
 * @returns {number}  0–1
 */
function cosineSimilarity(a, b) {
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot  += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

/* ───────────────────────────────────────────
   2. EDUCATION COMPATIBILITY SCORER
─────────────────────────────────────────── */

/**
 * Score education compatibility.
 * If career accepts "any", full score.
 * If user meets or exceeds minimum level, full score.
 * Otherwise proportional penalty.
 * @param {string} userEdu
 * @param {string[]} careerEdu
 * @returns {number} 0–1
 */
function educationScore(userEdu, careerEdu) {
  if (!userEdu) return 0.5;
  if (careerEdu.includes("any")) return 1;
  if (careerEdu.includes(userEdu)) return 1;

  const userLevel = EDU_HIERARCHY[userEdu] || 0;
  const careerMin = Math.min(...careerEdu.map(e => EDU_HIERARCHY[e] || 5));
  if (userLevel >= careerMin) return 1;
  const delta = careerMin - userLevel;
  return Math.max(0, 1 - delta * 0.2); // -20% per level short
}

/* ───────────────────────────────────────────
   3. KEYWORD OVERLAP BONUS
─────────────────────────────────────────── */

/**
 * Count how many user tokens appear in career token list.
 * Returns ratio 0–1. Used as a bonus signal.
 */
function keywordOverlap(userTokens, careerTokens) {
  const careerSet = new Set(careerTokens);
  const matched = userTokens.filter(t => careerSet.has(t));
  return userTokens.length > 0 ? matched.length / userTokens.length : 0;
}

/* ───────────────────────────────────────────
   4. MAIN RECOMMENDATION ENGINE
─────────────────────────────────────────── */

/**
 * runEngine — core ML function
 *
 * Steps:
 *   a) Tokenize user profile into skill/interest/edu buckets
 *   b) Build corpus from all career skill+interest documents
 *   c) Compute IDF across corpus
 *   d) Build TF-IDF vectors for user & each career
 *   e) Compute weighted cosine similarity:
 *        score = 3×skillSim + 2×interestSim + 1×eduScore
 *   f) Add keyword-overlap bonus
 *   g) Normalise to 0–100%, sort, return top 5
 *
 * @param {string[]} skills
 * @param {string[]} interests
 * @param {string}   education
 * @returns {{ results: Object[], matchedSkills: string[], matchedInterests: string[] }}
 */
function runEngine(skills, interests, education) {

  // ── a. Tokenize user inputs ──────────────────────────
  const userSkillTokens    = tokenize(skills);
  const userInterestTokens = tokenize(interests);
  const userEdu            = (education || "").toLowerCase().trim();

  // ── b. Build corpus documents ────────────────────────
  // Document = all tokens for a career's skills
  const skillCorpus    = CAREER_DATASET.map(c => tokenize(c.skills));
  const interestCorpus = CAREER_DATASET.map(c => tokenize(c.interests));

  // Combined corpus for IDF
  const combinedCorpus = [
    ...skillCorpus,
    ...interestCorpus,
    userSkillTokens,
    userInterestTokens
  ];

  // ── c. Compute IDF ───────────────────────────────────
  const idf = computeIDF(combinedCorpus);

  // ── d. Build shared vocabulary ───────────────────────
  const vocab = Object.keys(idf);

  // ── e. User vectors ──────────────────────────────────
  const userSkillVec    = buildVector(userSkillTokens,    idf, vocab);
  const userInterestVec = buildVector(userInterestTokens, idf, vocab);

  // ── f. Score each career ─────────────────────────────
  const WEIGHTS = { skill: 3, interest: 2, education: 1 };
  const MAX_RAW = WEIGHTS.skill + WEIGHTS.interest + WEIGHTS.education;

  const scored = CAREER_DATASET.map(career => {
    const careerSkillVec    = buildVector(skillCorpus[CAREER_DATASET.indexOf(career)],    idf, vocab);
    const careerInterestVec = buildVector(interestCorpus[CAREER_DATASET.indexOf(career)], idf, vocab);

    const skillSim    = cosineSimilarity(userSkillVec,    careerSkillVec);
    const interestSim = cosineSimilarity(userInterestVec, careerInterestVec);
    const eduSc       = educationScore(userEdu, career.education);

    // Keyword overlap bonus (up to +0.3 on top of cosine)
    const skillBonus    = keywordOverlap(userSkillTokens,    tokenize(career.skills))    * 0.2;
    const interestBonus = keywordOverlap(userInterestTokens, tokenize(career.interests)) * 0.1;

    const raw = (
      WEIGHTS.skill    * (skillSim + skillBonus) +
      WEIGHTS.interest * (interestSim + interestBonus) +
      WEIGHTS.education * eduSc
    );

    // Normalise to 0–100
    const maxPossible = WEIGHTS.skill * 1.2 + WEIGHTS.interest * 1.1 + WEIGHTS.education * 1;
    const pct = Math.min(100, Math.round((raw / maxPossible) * 100));

    // Find matched skill & interest terms for display
    const careerSkillSet    = new Set(tokenize(career.skills));
    const careerInterestSet = new Set(tokenize(career.interests));
    const matchedSkills    = userSkillTokens.filter(t => careerSkillSet.has(t));
    const matchedInterests = userInterestTokens.filter(t => careerInterestSet.has(t));

    return {
      ...career,
      score: raw,
      matchPct: pct,
      matchedSkills:    [...new Set(matchedSkills)],
      matchedInterests: [...new Set(matchedInterests)],
      eduCompatible: eduSc >= 0.8
    };
  });

  // ── g. Sort & top 5 ─────────────────────────────────
  scored.sort((a, b) => b.score - a.score);
  const top5 = scored.slice(0, 5);

  // Collect all matched terms for the summary banner
  const allMatchedSkills    = [...new Set(top5.flatMap(c => c.matchedSkills))];
  const allMatchedInterests = [...new Set(top5.flatMap(c => c.matchedInterests))];

  return {
    results: top5,
    matchedSkills: allMatchedSkills,
    matchedInterests: allMatchedInterests
  };
}

/**
 * recommendCourses — find top 5 courses matching the top careers.
 * @param {string[]} userSkills
 * @param {string[]} userInterests
 * @param {Object[]} topCareers
 * @returns {Object[]}
 */
function recommendCourses(userSkills, userInterests, topCareers) {
  const userTokens = tokenize([...userSkills, ...userInterests]);
  const careerTags = topCareers.flatMap(c => [...c.matchedSkills, ...c.matchedInterests]);

  const scored = COURSE_DATASET.map(course => {
    const courseTokens = tokenize(course.tags);
    const courseSet    = new Set(courseTokens);
    const userHits     = userTokens.filter(t => courseSet.has(t)).length;
    const careerHits   = careerTags.filter(t => courseSet.has(t)).length;
    return { ...course, score: userHits * 2 + careerHits };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 5);
}
