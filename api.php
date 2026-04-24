<?php
/**
 * api.php — Backend API (PHP + MySQL)
 * ────────────────────────────────────────────────────────────
 * Endpoints:
 *   GET  /api.php?action=careers         → All careers
 *   GET  /api.php?action=courses         → All courses
 *   POST /api.php?action=recommend       → Save & get recommendations
 *   GET  /api.php?action=history&limit=N → Last N searches
 * ────────────────────────────────────────────────────────────
 * Use this file if you want to store user searches in MySQL.
 * For the purely frontend version, the JS engine works standalone.
 * ────────────────────────────────────────────────────────────
 */

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

/* ─── DB CONFIG (update with your credentials) ─── */
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'career_recommender');

/* ─── DB CONNECTION ─── */
function getDB(): mysqli {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(['error' => 'DB connection failed: ' . $conn->connect_error]);
        exit();
    }
    $conn->set_charset('utf8mb4');
    return $conn;
}

/* ─── ROUTER ─── */
$action = $_GET['action'] ?? '';

match ($action) {
    'careers'   => getCareers(),
    'courses'   => getCourses(),
    'recommend' => saveRecommendation(),
    'history'   => getHistory(),
    'setup'     => setupDB(),
    default     => respond(['error' => 'Unknown action. Use: careers|courses|recommend|history|setup'])
};

/* ─────────────────────────────────────────
   ENDPOINT: GET /api.php?action=careers
───────────────────────────────────────── */
function getCareers(): void {
    $db   = getDB();
    $rows = [];
    $res  = $db->query("SELECT * FROM careers ORDER BY id");
    while ($row = $res->fetch_assoc()) {
        $row['skills']    = json_decode($row['skills'],    true);
        $row['interests'] = json_decode($row['interests'], true);
        $row['education'] = json_decode($row['education'], true);
        $row['courses']   = json_decode($row['courses'],   true);
        $rows[] = $row;
    }
    $db->close();
    respond($rows);
}

/* ─────────────────────────────────────────
   ENDPOINT: GET /api.php?action=courses
───────────────────────────────────────── */
function getCourses(): void {
    $db   = getDB();
    $rows = [];
    $res  = $db->query("SELECT * FROM courses ORDER BY id");
    while ($row = $res->fetch_assoc()) {
        $row['tags'] = json_decode($row['tags'], true);
        $rows[] = $row;
    }
    $db->close();
    respond($rows);
}

/* ─────────────────────────────────────────
   ENDPOINT: POST /api.php?action=recommend
   Body: { skills:[], interests:[], education:"" }
───────────────────────────────────────── */
function saveRecommendation(): void {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respond(['error' => 'POST required']); return;
    }
    $body = json_decode(file_get_contents('php://input'), true);
    if (!$body) { respond(['error' => 'Invalid JSON body']); return; }

    $skills    = implode(',', array_map('trim', $body['skills']    ?? []));
    $interests = implode(',', array_map('trim', $body['interests'] ?? []));
    $education = trim($body['education'] ?? '');

    $db   = getDB();
    $stmt = $db->prepare(
        "INSERT INTO search_history (skills, interests, education, searched_at)
         VALUES (?, ?, ?, NOW())"
    );
    $stmt->bind_param('sss', $skills, $interests, $education);
    $stmt->execute();
    $insertId = $stmt->insert_id;
    $stmt->close();
    $db->close();

    respond(['success' => true, 'search_id' => $insertId, 'message' => 'Search logged successfully.']);
}

/* ─────────────────────────────────────────
   ENDPOINT: GET /api.php?action=history&limit=10
───────────────────────────────────────── */
function getHistory(): void {
    $limit = max(1, min(100, (int)($_GET['limit'] ?? 10)));
    $db    = getDB();
    $rows  = [];
    $res   = $db->query("SELECT * FROM search_history ORDER BY searched_at DESC LIMIT $limit");
    while ($row = $res->fetch_assoc()) { $rows[] = $row; }
    $db->close();
    respond($rows);
}

/* ─────────────────────────────────────────
   ENDPOINT: GET /api.php?action=setup
   Run ONCE to create tables and seed data.
───────────────────────────────────────── */
function setupDB(): void {
    $db = getDB();

    // Create tables
    $db->multi_query("
        CREATE TABLE IF NOT EXISTS careers (
            id          INT AUTO_INCREMENT PRIMARY KEY,
            title       VARCHAR(100) NOT NULL,
            icon        VARCHAR(10),
            description TEXT,
            skills      JSON,
            interests   JSON,
            education   JSON,
            salary      VARCHAR(50),
            courses     JSON
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

        CREATE TABLE IF NOT EXISTS courses (
            id       INT AUTO_INCREMENT PRIMARY KEY,
            name     VARCHAR(200) NOT NULL,
            platform VARCHAR(100),
            level    VARCHAR(50),
            tags     JSON
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

        CREATE TABLE IF NOT EXISTS search_history (
            id          INT AUTO_INCREMENT PRIMARY KEY,
            skills      TEXT,
            interests   TEXT,
            education   VARCHAR(50),
            searched_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // Flush multi-query results
    while ($db->more_results()) { $db->next_result(); }

    // Seed careers
    $careers = [
        ["Data Scientist",        "📊", "Analyze complex data using ML and statistics.",
         '["python","machine learning","statistics","sql","r","numpy","pandas","tensorflow"]',
         '["ai","data","research","mathematics","analytics"]',
         '["btech","mtech","bsc","msc","phd"]', "₹8–30 LPA",
         '["Machine Learning – Coursera","Data Science – Johns Hopkins","Python for Data Science – IBM"]'],
        ["Full Stack Web Developer","🌐","Build end-to-end web apps.",
         '["html","css","javascript","react","nodejs","sql","mongodb","php"]',
         '["web","design","technology","startups","programming"]',
         '["any","diploma","btech","bca","12th"]', "₹5–25 LPA",
         '["Web Dev Bootcamp – Udemy","Full Stack Open – Helsinki","React – Meta/Coursera"]'],
        ["AI / ML Engineer",      "🤖","Design and deploy production AI systems.",
         '["python","tensorflow","pytorch","machine learning","deep learning","mlops","docker"]',
         '["ai","research","automation","technology","robotics"]',
         '["btech","mtech","phd","msc"]', "₹12–50 LPA",
         '["Deep Learning – Coursera","MLOps – Google Cloud","Practical DL – fast.ai"]'],
        ["Cybersecurity Analyst", "🔐","Protect systems from digital threats.",
         '["networking","linux","python","ethical hacking","security","cryptography"]',
         '["security","technology","problem solving","hacking"]',
         '["btech","bca","diploma","any"]', "₹6–20 LPA",
         '["Google Cybersecurity Certificate","CEH – EC-Council","CompTIA Security+"]'],
        ["UI/UX Designer",        "🎨","Create intuitive digital experiences.",
         '["figma","adobe xd","design","user research","prototyping","css"]',
         '["design","creativity","user experience","art","aesthetics"]',
         '["any","bdes","btech","diploma","12th"]', "₹4–18 LPA",
         '["Google UX Design – Coursera","IDF Course","Figma Masterclass – Udemy"]'],
    ];

    $db->query("TRUNCATE TABLE careers");
    $stmt = $db->prepare(
        "INSERT INTO careers (title,icon,description,skills,interests,education,salary,courses)
         VALUES (?,?,?,?,?,?,?,?)"
    );
    foreach ($careers as $c) {
        $stmt->bind_param('ssssssss', $c[0],$c[1],$c[2],$c[3],$c[4],$c[5],$c[6],$c[7]);
        $stmt->execute();
    }
    $stmt->close();

    // Seed courses
    $courses = [
        ["Machine Learning – Andrew Ng",     "Coursera",   "Intermediate", '["machine learning","ai","python"]'],
        ["Full Stack Web Dev Bootcamp",       "Udemy",      "Beginner",     '["html","css","javascript","nodejs"]'],
        ["Deep Learning Specialization",      "Coursera",   "Advanced",     '["deep learning","tensorflow","ai"]'],
        ["Google UX Design Certificate",      "Coursera",   "Beginner",     '["design","ux","figma","user research"]'],
        ["AWS Solutions Architect",           "A Cloud Guru","Intermediate",'["aws","cloud","architecture"]'],
        ["Python for Data Science",           "IBM/Coursera","Beginner",    '["python","data","data analysis"]'],
        ["Google Cybersecurity Certificate",  "Coursera",   "Beginner",     '["security","networking","cybersecurity"]'],
        ["DevOps Bootcamp",                   "Udemy",      "Intermediate", '["docker","kubernetes","devops"]'],
        ["Business Analytics – Wharton",      "Coursera",   "Intermediate", '["business","analytics","excel"]'],
        ["Flutter & Dart Complete Course",    "Udemy",      "Intermediate", '["flutter","mobile","dart"]'],
    ];

    $db->query("TRUNCATE TABLE courses");
    $stmt = $db->prepare("INSERT INTO courses (name,platform,level,tags) VALUES (?,?,?,?)");
    foreach ($courses as $c) {
        $stmt->bind_param('ssss', $c[0],$c[1],$c[2],$c[3]);
        $stmt->execute();
    }
    $stmt->close();
    $db->close();

    respond(['success' => true, 'message' => 'Database setup complete! Tables created and seeded.']);
}

/* ─── Helper ─── */
function respond(mixed $data): void {
    echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    exit();
}
?>
