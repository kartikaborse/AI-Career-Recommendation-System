-- ═══════════════════════════════════════════════════
-- schema.sql — CareerAI Database Schema
-- Run this in phpMyAdmin or MySQL CLI:
--   mysql -u root -p < schema.sql
-- ═══════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS career_recommender
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE career_recommender;

-- ─── Table: careers ────────────────────────────────
CREATE TABLE IF NOT EXISTS careers (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(100)  NOT NULL,
    icon        VARCHAR(10),
    description TEXT,
    skills      JSON          COMMENT 'Array of skill keywords',
    interests   JSON          COMMENT 'Array of interest keywords',
    education   JSON          COMMENT 'Accepted education levels',
    salary      VARCHAR(50),
    courses     JSON          COMMENT 'Top recommended course names'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── Table: courses ────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    name     VARCHAR(200) NOT NULL,
    platform VARCHAR(100),
    level    ENUM('Beginner','Intermediate','Advanced') DEFAULT 'Beginner',
    tags     JSON         COMMENT 'Keywords for matching'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── Table: search_history ─────────────────────────
CREATE TABLE IF NOT EXISTS search_history (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    skills      TEXT,
    interests   TEXT,
    education   VARCHAR(50),
    searched_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date (searched_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ═══════════════════════════════════════════════════
-- SEED DATA — Careers
-- ═══════════════════════════════════════════════════
INSERT INTO careers (title, icon, description, skills, interests, education, salary, courses) VALUES
('Data Scientist', '📊', 'Analyze complex data using ML and statistics.',
 '["python","machine learning","statistics","sql","r","numpy","pandas","tensorflow","deep learning"]',
 '["ai","data","research","mathematics","analytics","science"]',
 '["btech","mtech","bsc","msc","phd"]', '₹8–30 LPA',
 '["Machine Learning – Coursera (Andrew Ng)","Data Science – Johns Hopkins","Python for Data Science – IBM"]'),

('Full Stack Web Developer', '🌐', 'Build end-to-end web applications.',
 '["html","css","javascript","react","nodejs","sql","mongodb","php","git","typescript"]',
 '["web","design","technology","startups","programming","ui"]',
 '["any","diploma","btech","bca","12th"]', '₹5–25 LPA',
 '["Web Dev Bootcamp – Udemy","Full Stack Open – Helsinki","React – Meta/Coursera"]'),

('AI / ML Engineer', '🤖', 'Design and deploy production AI/ML systems.',
 '["python","tensorflow","pytorch","machine learning","deep learning","mlops","docker","kubernetes","nlp"]',
 '["ai","research","automation","technology","robotics","science"]',
 '["btech","mtech","phd","msc"]', '₹12–50 LPA',
 '["Deep Learning Specialization – Coursera","MLOps – Google Cloud","Practical DL – fast.ai"]'),

('Cybersecurity Analyst', '🔐', 'Protect systems from digital threats.',
 '["networking","linux","python","ethical hacking","security","firewall","cryptography","penetration testing"]',
 '["security","technology","problem solving","hacking","privacy"]',
 '["btech","bca","diploma","any"]', '₹6–20 LPA',
 '["Google Cybersecurity Certificate","CEH – EC-Council","CompTIA Security+"]'),

('UI/UX Designer', '🎨', 'Create intuitive digital user experiences.',
 '["figma","adobe xd","design","user research","prototyping","css","wireframing","photoshop"]',
 '["design","creativity","user experience","art","web","aesthetics"]',
 '["any","bdes","btech","diploma","12th"]', '₹4–18 LPA',
 '["Google UX Design – Coursera","IDF Course","Figma Masterclass – Udemy"]'),

('Cloud Solutions Architect', '☁️', 'Design scalable cloud infrastructure.',
 '["aws","azure","gcp","docker","kubernetes","linux","networking","terraform","python"]',
 '["technology","infrastructure","scalability","devops","automation"]',
 '["btech","mtech","any"]', '₹15–45 LPA',
 '["AWS Solutions Architect – A Cloud Guru","GCP Associate – Coursera","AZ-900 – Microsoft"]'),

('DevOps Engineer', '⚙️', 'Bridge dev and ops through automation.',
 '["docker","kubernetes","linux","jenkins","git","python","bash","terraform","ansible","aws"]',
 '["automation","devops","infrastructure","technology","efficiency"]',
 '["btech","diploma","any"]', '₹8–30 LPA',
 '["DevOps Bootcamp – Udemy","Kubernetes – Linux Foundation","CI/CD with Jenkins"]'),

('Digital Marketing Analyst', '📣', 'Drive online brand growth with data.',
 '["seo","google analytics","social media","content marketing","excel","communication","advertising"]',
 '["marketing","branding","creativity","business","communication","social media"]',
 '["any","bba","mba","12th","ba"]', '₹3–12 LPA',
 '["Google Digital Marketing Certificate","Meta Social Media – Coursera","SEO – Moz Academy"]'),

('Business Analyst', '📈', 'Analyze business processes for strategy.',
 '["excel","sql","power bi","communication","data analysis","statistics","tableau","problem solving"]',
 '["business","analytics","management","data","strategy","finance"]',
 '["any","bba","mba","btech","bcom"]', '₹5–20 LPA',
 '["Business Analytics – Wharton","Power BI – Microsoft Learn","SQL for BAs – Udemy"]'),

('Mobile App Developer', '📱', 'Build iOS and Android apps.',
 '["flutter","react native","kotlin","swift","java","dart","firebase","javascript"]',
 '["mobile","technology","startups","programming","design","apps"]',
 '["btech","bca","diploma","any"]', '₹6–22 LPA',
 '["Flutter & Dart – Udemy","Android – Google/Coursera","iOS – Stanford"]');

-- ═══════════════════════════════════════════════════
-- SEED DATA — Courses
-- ═══════════════════════════════════════════════════
INSERT INTO courses (name, platform, level, tags) VALUES
('Machine Learning – Andrew Ng',    'Coursera',    'Intermediate', '["machine learning","ai","python"]'),
('Full Stack Web Dev Bootcamp',      'Udemy',       'Beginner',     '["html","css","javascript","nodejs"]'),
('Deep Learning Specialization',     'Coursera',    'Advanced',     '["deep learning","tensorflow","ai"]'),
('Google UX Design Certificate',     'Coursera',    'Beginner',     '["design","ux","figma","user research"]'),
('AWS Solutions Architect',          'A Cloud Guru','Intermediate', '["aws","cloud","architecture"]'),
('Python for Data Science',          'IBM/Coursera','Beginner',     '["python","data","data analysis"]'),
('Google Cybersecurity Certificate', 'Coursera',    'Beginner',     '["security","networking","cybersecurity"]'),
('DevOps Bootcamp',                  'Udemy',       'Intermediate', '["docker","kubernetes","devops"]'),
('Business Analytics – Wharton',     'Coursera',    'Intermediate', '["business","analytics","excel"]'),
('Flutter & Dart Complete Course',   'Udemy',       'Intermediate', '["flutter","mobile","dart","apps"]'),
('NLP with Transformers',            'Hugging Face','Advanced',     '["nlp","transformers","python","ai"]'),
('React Complete Guide',             'Udemy',       'Intermediate', '["react","javascript","frontend","web"]'),
('Power BI Masterclass',             'Udemy',       'Beginner',     '["power bi","business","data visualization"]'),
('Kubernetes for Developers',        'Linux Foundation','Advanced', '["kubernetes","docker","devops","cloud"]'),
('Blockchain Specialization',        'Coursera',    'Intermediate', '["blockchain","ethereum","cryptocurrency"]');
