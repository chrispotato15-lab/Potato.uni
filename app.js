const app = document.getElementById("app");
const nav = document.getElementById("mainNav");
const menuBtn = document.getElementById("menuBtn");

if (!app || !nav || !menuBtn) {
  throw new Error("App shell is missing required DOM nodes.");
}

menuBtn.addEventListener("click", () => nav.classList.toggle("show"));
window.addEventListener("hashchange", renderRoute);
window.addEventListener("load", renderRoute);

const siteStats = { students: 4821, courses: 75, pointsAwarded: 138400 };

const certificates = [
  "Certificate I in Potato Fundamentals",
  "Certificate II in Soil Science for Potato Cultivation",
  "Certificate III in Potato Variety Identification",
  "Certificate IV in Agricultural Pest Management",
  "Certificate I in Farm Safety and Equipment Handling",
  "Certificate II in Potato Irrigation Systems",
  "Certificate III in Agricultural Data Collection",
  "Certificate IV in Sustainable Potato Farming",
  "Certificate I in Potato Nutrition and Fertilisation",
  "Certificate II in Crop Rotation Principles",
  "Certificate III in Potato Storage and Post-Harvest Handling",
  "Certificate IV in Agricultural Business Basics",
  "Certificate I in Rural Environmental Science",
  "Certificate II in Potato Cooking and Culinary Applications",
  "Certificate III in Greenhouse Potato Production",
  "Certificate IV in Agricultural Supply Chain",
  "Certificate I in Potato History and Cultural Studies",
  "Certificate II in Hydroponics and Potato Innovation",
  "Certificate III in Potato Disease Identification",
  "Certificate IV in Regional Agricultural Economics",
  "Certificate I in Organic Potato Farming Methods",
  "Certificate II in Potato Genetics and Breeding Basics",
  "Certificate III in Farm Management and Administration",
  "Certificate IV in Agricultural Community Engagement",
  "Certificate I in Potato Export and Trade Essentials"
];
const diplomas = [
  "Diploma of Potato Science","Diploma of Agricultural Technology","Diploma of Sustainable Crop Management","Diploma of Potato Breeding and Genetics","Diploma of Rural Business Management","Diploma of Advanced Soil Science","Diploma of Agricultural Machinery and Automation","Diploma of Potato Processing and Value-Adding","Diploma of Farm Environmental Management","Diploma of Precision Agriculture","Diploma of Potato Marketing and Branding","Diploma of Agricultural Policy and Law","Diploma of Crop Protection and Biosecurity","Diploma of Potato Culinary Arts","Diploma of Rural Community Development","Diploma of Agricultural Research Methods","Diploma of Potato Export and International Trade","Diploma of Agricultural Education and Training","Diploma of Horticultural Science","Diploma of Farm Safety and Risk Management","Diploma of Potato History and Heritage Studies","Diploma of Agricultural Finance and Economics","Diploma of Organic Farming Systems","Diploma of Agricultural Data Science","Diploma of Potato Nutrition and Food Science","Diploma of Advanced Irrigation Engineering","Diploma of Agricultural Leadership","Diploma of Greenhouse and Controlled Environment Agriculture","Diploma of Potato Supply Chain and Logistics","Diploma of Agricultural Innovation and Entrepreneurship"
];
const bachelors = [
  "Bachelor of Potato Science (Honours available)","Bachelor of Agricultural Science","Bachelor of Sustainable Agriculture","Bachelor of Food and Potato Technology","Bachelor of Rural and Regional Management","Bachelor of Agricultural Economics","Bachelor of Environmental Agriculture","Bachelor of Potato Innovation and Entrepreneurship","Bachelor of Agricultural Education","Bachelor of Applied Horticultural Science","Bachelor of Agricultural Data Science","Bachelor of Potato Heritage and Cultural Studies"
];
const masters = [
  "Master of Potato Science","Master of Agricultural Technology and Innovation","Master of Sustainable Food Systems","Master of Agricultural Policy and Governance","Master of Potato Genetics and Biotechnology","Master of Rural Development and Community Agriculture"
];
const doctorates = [
  "Doctor of Philosophy (PhD) - Potato Genomics and Advanced Breeding",
  "Doctor of Philosophy (PhD) - Sustainable Agricultural Systems and Rural Ecology"
];

const allCourses = [
  ...certificates.map((title, i) => mkCourse(title, "Certificate", i + 1)),
  ...diplomas.map((title, i) => mkCourse(title, "Diploma", i + 1)),
  ...bachelors.map((title, i) => mkCourse(title, "Bachelor", i + 1)),
  ...masters.map((title, i) => mkCourse(title, "Master", i + 1)),
  ...doctorates.map((title, i) => mkCourse(title, "Doctorate", i + 1))
];

function slugify(v) {
  return v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function mkCourse(title, level, index) {
  const pointsBase = { Certificate: 40, Diploma: 55, Bachelor: 70, Master: 82, Doctorate: 90 }[level];
  const duration = { Certificate: "6-12 months", Diploma: "1-2 years", Bachelor: "3 years", Master: "2 years", Doctorate: "3-5 years" }[level];
  const durationMonths = { Certificate: 9, Diploma: 18, Bachelor: 36, Master: 24, Doctorate: 48 }[level];
  const difficulty = { Certificate: "Beginner", Diploma: "Intermediate", Bachelor: "Advanced", Master: "Advanced", Doctorate: "Expert" }[level];
  const weekly = { Certificate: "8-10", Diploma: "10-14", Bachelor: "12-16", Master: "12-18", Doctorate: "20-30" }[level];
  const mode = index % 3 === 0 ? "Mixed" : index % 2 === 0 ? "Online" : "On-Campus";
  return {
    id: slugify(title),
    title,
    level,
    code: `${level.slice(0, 3).toUpperCase()}-${String(index).padStart(3, "0")}`,
    pointsReq: Math.min(99.95, pointsBase + (index % 9) * 1.25).toFixed(2),
    duration,
    durationMonths,
    difficulty,
    weekly,
    mode,
    ppAwarded: 12 + (index % 10) * 3
  };
}

function renderRoute() {
  try {
    const route = (location.hash.replace(/^#/, "").split("?")[0] || "/").trim();
    nav.classList.remove("show");
    if (route === "/" || route === "") return renderHome();
    if (route === "/about") return renderAbout();
    if (route === "/team") return renderTeam();
    if (route === "/courses") return renderCourses();
    if (route.startsWith("/course/")) return renderCourse(route.split("/course/")[1]);
    if (route === "/legal") return renderLegal();
    if (route === "/donations") return renderDonations();
    if (route === "/news") return renderNews();
    if (route === "/contact") return renderContact();
    if (route === "/faq") return renderFaq();
    if (route === "/campus-map") return renderMap();
    if (route === "/portal") return renderPortal();
    if (route === "/booklists") return renderBooklists();
    if (route === "/publications") return renderPublications();
    if (route === "/potato-points") return renderPotatoPoints();
    if (route === "/ppe") return renderPpe();
    if (route === "/ppe-practice") return renderPpePractice();
    if (route === "/honours") return renderHonours();
    if (route === "/dual-degrees") return renderDualDegrees();
    app.innerHTML = `<div class="card"><h2>Page Not Found</h2><a href="#/">Return home</a></div>`;
  } catch (error) {
    console.error(error);
    app.innerHTML = `<div class="card"><h2>Something went wrong</h2><p class="small">Please refresh and try again.</p><a href="#/">Return home</a></div>`;
  }
}

function quickLinks() {
  return `
    <div class="card">
      <h3>Quick Links</h3>
      <div>
        <a class="pill" href="#/courses">Courses</a>
        <a class="pill" href="#/potato-points">Potato Points</a>
        <a class="pill" href="#/ppe">PPE</a>
        <a class="pill" href="#/portal">Learner's Portal</a>
        <a class="pill" href="#/campus-map">Campus Map</a>
        <a class="pill" href="#/booklists">Booklists</a>
        <a class="pill" href="#/publications">Publications</a>
        <a class="pill" href="#/faq">FAQ</a>
      </div>
    </div>
  `;
}
function disclaimerCard() {
  return `<div class="card"><strong>Non-accreditation notice:</strong> All Potato University courses and qualifications are fictional, non-accredited, and for entertainment purposes only.</div>`;
}

function renderHome() {
  app.innerHTML = `
    <section class="hero card">
      <h2>Welcome to Potato University</h2>
      <p>A playful institution for potato and agriculture enthusiasts in Potato Point, NSW.</p>
    </section>
    <div class="ticker"><span>Announcements: Open Day 12 June | PPE registrations open | Potato Festival tickets now available</span></div>
    <div class="grid grid-3" style="margin-top: 1rem;">
      <article class="card"><h3>Students Enrolled</h3><p><strong>${siteStats.students.toLocaleString()}</strong></p></article>
      <article class="card"><h3>Courses Offered</h3><p><strong>${siteStats.courses}</strong></p></article>
      <article class="card"><h3>Potato Points Awarded</h3><p><strong>${siteStats.pointsAwarded.toLocaleString()}</strong></p></article>
    </div>
    ${quickLinks()}
    <section class="card">
      <h3>About Potato University</h3>
      <p>Founded in 2026, Potato University is a novelty educational project focused on entertaining learning experiences around farming, potato science, and rural innovation.</p>
    </section>
    ${disclaimerCard()}
  `;
}

function renderAbout() {
  app.innerHTML = `
    <section class="card">
      <h2>About Potato University</h2>
      <p>Founded in 2026 in Potato Point, NSW, Potato University began as a community initiative celebrating potato culture and agriculture.</p>
      <h3>Mission</h3><p>Make learning about agriculture engaging, accessible, and fun.</p>
      <h3>Vision</h3><p>Become Australia's most entertaining potato-focused learning community.</p>
      <h3>Values</h3><p>Curiosity, sustainability, inclusion, and practical learning.</p>
      <h3>Motto</h3><p><em>"From Soil to Story."</em></p>
    </section>
    ${disclaimerCard()}
  `;
}

function renderTeam() {
  const team = [
    ["Dr. Tilly Spudworth", "Vice-Chancellor", "Leads strategic potato excellence and student engagement."],
    ["Prof. Jack Yamson", "Dean of Crop Studies", "Specialist in resilient farming systems and field trials."],
    ["Mia Peel", "Director of Learner Success", "Supports timetables, pathways, and learner portal services."]
  ];
  app.innerHTML = `
    <section class="card"><h2>Meet the Team</h2><p>Staff, advisory board members, and Potato Ambassadors.</p></section>
    <section class="grid grid-3">${team.map((p) => `<article class="card"><h3>${p[0]}</h3><p><strong>${p[1]}</strong></p><p>${p[2]}</p></article>`).join("")}</section>
    <section class="card"><h3>Advisory Board</h3><p>Regional growers, educators, and ag-tech experts.</p></section>
    <section class="card"><h3>Potato Ambassadors</h3><p>Community volunteers who host tours, events, and outreach sessions.</p></section>
    ${disclaimerCard()}
  `;
}

function renderCourses() {
  app.innerHTML = `
    <section class="card">
      <h2>Courses Overview</h2>
      <div class="grid grid-2">
        <label>Search <input id="courseSearch" placeholder="Search by title or code" /></label>
        <label>Level
          <select id="levelFilter"><option>All</option><option>Certificate</option><option>Diploma</option><option>Bachelor</option><option>Master</option><option>Doctorate</option></select>
        </label>
        <label>Difficulty
          <select id="difficultyFilter"><option>All</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Expert</option></select>
        </label>
        <label>Delivery
          <select id="modeFilter"><option>All</option><option>Online</option><option>On-Campus</option><option>Mixed</option></select>
        </label>
        <label>Minimum PP Requirement
          <input id="pointsFilter" type="number" min="0" max="99.95" step="0.05" placeholder="e.g. 70" />
        </label>
        <label>Maximum Duration
          <select id="durationFilter">
            <option value="All">All</option>
            <option value="12">Up to 12 months</option>
            <option value="24">Up to 24 months</option>
            <option value="36">Up to 36 months</option>
            <option value="60">Up to 60 months</option>
          </select>
        </label>
      </div>
      <p class="small">Filter by level, difficulty, Potato Points requirement, and duration via the generated course cards.</p>
    </section>
    <section id="courseResults" class="grid grid-2"></section>
    ${disclaimerCard()}
  `;
  ["courseSearch", "levelFilter", "difficultyFilter", "modeFilter", "pointsFilter", "durationFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", drawCourseCards);
  });
  drawCourseCards();
}
function drawCourseCards() {
  const q = document.getElementById("courseSearch").value.toLowerCase().trim();
  const level = document.getElementById("levelFilter").value;
  const difficulty = document.getElementById("difficultyFilter").value;
  const mode = document.getElementById("modeFilter").value;
  const minPoints = Number(document.getElementById("pointsFilter").value || 0);
  const maxDuration = document.getElementById("durationFilter").value;
  const filtered = allCourses.filter((c) => {
    const textHit = c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
    const levelHit = level === "All" || c.level === level;
    const diffHit = difficulty === "All" || c.difficulty === difficulty;
    const modeHit = mode === "All" || c.mode === mode;
    const pointsHit = Number(c.pointsReq) >= minPoints;
    const durationHit = maxDuration === "All" || c.durationMonths <= Number(maxDuration);
    return textHit && levelHit && diffHit && modeHit && pointsHit && durationHit;
  });
  const cards = filtered.slice(0, 120).map((c) => `
    <article class="card">
      <h3>${c.title}</h3>
      <p>${c.code} | ${c.level}</p>
      <p class="small">Difficulty: ${c.difficulty} | Duration: ${c.duration} | PP Entry: ${c.pointsReq}</p>
      <a href="#/course/${c.id}">View course page</a>
    </article>
  `).join("");
  document.getElementById("courseResults").innerHTML = cards || `<article class="card"><h3>No matching courses</h3><p class="small">Try broader filters or clear the search query.</p></article>`;
}

function renderCourse(id) {
  const c = allCourses.find((x) => x.id === id);
  if (!c) return (app.innerHTML = `<div class="card"><h2>Course not found</h2><a href="#/courses">Back to courses</a></div>`);
  const byStage = c.level === "Bachelor" ? "Year" : "Semester";
  app.innerHTML = `
    <section class="card">
      <h2>${c.title}</h2>
      <p><strong>${c.code}</strong> | ${c.level}</p>
      <p>Designed for entertainment-based learning in potato and agriculture contexts, this course blends practical examples with applied theory and playful assessments.</p>
      <p><strong>Difficulty:</strong> ${c.difficulty} | <strong>Duration:</strong> ${c.duration} | <strong>Weekly commitment:</strong> ${c.weekly} hours</p>
      <p><strong>Delivery mode:</strong> ${c.mode} | <strong>Class times:</strong> Tue and Thu evening, with Saturday workshops.</p>
      <p><strong>Entry requirement:</strong> Minimum Potato Points ${c.pointsReq}; relevant prior study for higher levels.</p>
      <p><strong>Assessment methods:</strong> Quizzes, practical tasks, reflective journal, final project.</p>
      <p><strong>Pathway options:</strong> Progress to the next level qualification or specialist stream.</p>
      <p><strong>Potato Points awarded on completion:</strong> ${c.ppAwarded}</p>
      <h3>Subjects / Units by ${byStage}</h3>
      <ul>
        <li>${byStage} 1: Foundations of Potato Systems</li>
        <li>${byStage} 2: Soil, Water, and Crop Decisions</li>
        <li>${byStage} 3: Field Analytics and Innovation</li>
        <li>${byStage} 4: Applied Project and Capstone</li>
      </ul>
    </section>
    ${disclaimerCard()}
  `;
}

function renderLegal() {
  app.innerHTML = `
    <section class="card">
      <h2>Legal Information</h2>
      <p><strong>Required message:</strong> INSERT PLACEHOL:DER</p>
      <h3>Non-Accreditation Disclaimer</h3>
      <p>Potato University content is fictional and non-accredited. Courses do not represent regulated educational credentials.</p>
      <h3>Terms and Conditions</h3>
      <p>Use this website lawfully and respectfully. Content may be updated without notice.</p>
      <h3>Privacy Policy</h3>
      <p>Demo forms collect user-entered data only for site interaction and are not persisted in production systems in this demo.</p>
      <h3>Copyright Notice</h3>
      <p>All site content is copyright Potato University 2026-2027 unless otherwise stated.</p>
      <h3>Entertainment Purposes Notice</h3>
      <p>This website and all academic materials are provided strictly for entertainment and informational use.</p>
    </section>
    ${disclaimerCard()}
  `;
}

function renderDonations() {
  app.innerHTML = `
    <section class="card">
      <h2>Donations & Giving</h2>
      <p>Support scholarships, research storytelling, and student events.</p>
      <form id="donationForm" class="grid grid-2">
        <label>Name<input required /></label>
        <label>Email<input type="email" required /></label>
        <label>Donation Type
          <select><option>Scholarship Fund</option><option>Endowment</option><option>General Support</option></select>
        </label>
        <label>Amount (AUD)<input type="number" min="1" required /></label>
        <button class="primary" type="submit">Proceed to Payment Gateway</button>
      </form>
      <p id="donationMsg" class="small"></p>
    </section>
    ${disclaimerCard()}
  `;
  document.getElementById("donationForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("donationMsg").textContent = "Demo gateway: payment integration point successfully triggered.";
  });
}

function renderNews() {
  app.innerHTML = `
    <section class="card"><h2>News & Events</h2><p>University updates, open days, and potato festivals.</p></section>
    <section class="grid grid-2">
      <article class="card"><h3>Open Day 2026</h3><p>Campus tours, soil demos, and PPE preparation workshops.</p></article>
      <article class="card"><h3>Potato Innovation Forum</h3><p>Guest talks on crop data science and sustainable methods.</p></article>
      <article class="card"><h3>Student Spotlight</h3><p>Ambassadors launch community potato garden projects.</p></article>
      <article class="card"><h3>Exam Update</h3><p>PPE registration closes one week before the exam date.</p></article>
    </section>
    ${disclaimerCard()}
  `;
}

function renderContact() {
  app.innerHTML = `
    <section class="card">
      <h2>Contact Us</h2>
      <p>Campus address: Potato Point, NSW</p>
      <p>Phone: (02) 7000 2026 | Email: hello@potatouniversity.example</p>
      <form class="grid grid-2">
        <label>Name<input /></label>
        <label>Email<input type="email" /></label>
        <label style="grid-column:1 / -1;">Enquiry<textarea rows="4"></textarea></label>
        <button class="primary" type="button">Submit Enquiry</button>
      </form>
    </section>
    ${disclaimerCard()}
  `;
}
function renderFaq() {
  app.innerHTML = `
    <section class="card">
      <h2>FAQ</h2>
      <h3>What are Potato Points?</h3><p>A ranking score out of 99.95 used for fictional course entry.</p>
      <h3>How do I enrol?</h3><p>Complete PPE, check entry score bands, and submit an online form.</p>
      <h3>What is PPE?</h3><p>The Potato Points Exam is a standardised entertainment exam.</p>
      <h3>Are courses accredited?</h3><p>No. All offerings are non-accredited and for entertainment.</p>
    </section>
    ${disclaimerCard()}
  `;
}

function renderMap() {
  app.innerHTML = `
    <section class="card map">
      <h2>Interactive Campus Map</h2>
      <svg viewBox="0 0 800 430" role="img" aria-label="Campus map">
        <rect x="20" y="20" width="760" height="390" fill="#ecfccb" />
        <rect x="65" y="65" width="170" height="90" fill="#bbf7d0" data-label="Lecture Halls" />
        <rect x="280" y="65" width="170" height="90" fill="#fde68a" data-label="Labs" />
        <rect x="500" y="65" width="230" height="90" fill="#bfdbfe" data-label="Library" />
        <rect x="65" y="190" width="250" height="90" fill="#fecaca" data-label="Administration" />
        <rect x="340" y="190" width="180" height="90" fill="#ddd6fe" data-label="Cafeteria" />
        <rect x="545" y="190" width="185" height="185" fill="#86efac" data-label="Potato Fields" />
        <rect x="65" y="305" width="455" height="70" fill="#fef08a" data-label="Student Commons" />
      </svg>
      <p id="mapHint" class="small">Click a building to view label.</p>
      <p><strong>Legend:</strong> Lecture Halls, Labs, Potato Fields, Admin, Library, Cafeteria.</p>
    </section>
    ${disclaimerCard()}
  `;
  app.querySelectorAll("svg [data-label]").forEach((el) => {
    el.style.cursor = "pointer";
    el.addEventListener("click", () => (document.getElementById("mapHint").textContent = `Selected: ${el.dataset.label}`));
  });
}

function renderPortal() {
  app.innerHTML = `
    <section class="card">
      <h2>Learner's Portal</h2>
      <p>Demo login gateway for enrolled students.</p>
      <form id="portalLogin" class="grid grid-2">
        <label>Student ID<input id="sid" required placeholder="e.g. PU1026" /></label>
        <label>Password<input id="spw" type="password" required placeholder="demo123" /></label>
        <button class="primary" type="submit">Login</button>
      </form>
      <div id="portalDashboard" class="card" style="display:none;">
        <h3>Dashboard</h3>
        <p>Class information and timetables</p>
        <ul>
          <li>Mon 10:00 - Soil Science (Room A2)</li>
          <li>Wed 13:00 - Applied Potato Labs (Lab C1)</li>
          <li>Fri 09:00 - Online Tutorial (Virtual)</li>
        </ul>
        <p>Schedule split: 60% on-campus, 40% online.</p>
      </div>
    </section>
    ${disclaimerCard()}
  `;
  document.getElementById("portalLogin").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("portalDashboard").style.display = "block";
  });
}

function renderBooklists() {
  app.innerHTML = `
    <section class="card">
      <h2>Booklists</h2>
      <p>Required texts and resources per qualification and year level.</p>
      <ul>
        <li>Certificate stream: Intro to Potato Agronomy, Farm Safety Manual</li>
        <li>Diploma stream: Precision Agriculture Handbook, Soil Chemistry Essentials</li>
        <li>Bachelor stream: Crop Economics, Plant Genetics Core Text</li>
        <li>Postgraduate stream: Advanced Research Methods in Agriculture</li>
      </ul>
      <a href="./assets/revision-booklet.pdf" download>Download PPE Revision Booklet (PDF)</a>
    </section>
    ${disclaimerCard()}
  `;
}

function renderPublications() {
  app.innerHTML = `
    <section class="card">
      <h2>Publications</h2>
      <p>Potato University Press journals, research papers, and newsletters.</p>
      <ul>
        <li>Potato University Press Journal - Vol 1</li>
        <li>Field Notes on Sustainable Tuber Systems</li>
        <li>Regional Agriculture Media Release Archive</li>
      </ul>
      <p class="small">Downloadable archive links can connect to a CMS or file storage later.</p>
    </section>
    ${disclaimerCard()}
  `;
}

function renderPotatoPoints() {
  app.innerHTML = `
    <section class="card">
      <h2>Potato Points (PP)</h2>
      <p>Potato Points is a score out of 99.95 used to rank fictional applicants and determine course access.</p>
      <h3>How PP is calculated</h3>
      <p>Combined score from PPE sections, coursework simulation tasks, and moderation scaling.</p>
      <table>
        <tr><th>Score Band</th><th>Access Guide</th></tr>
        <tr><td>30.00-49.95</td><td>Certificate entry</td></tr>
        <tr><td>50.00-69.95</td><td>Diploma entry</td></tr>
        <tr><td>70.00-84.95</td><td>Bachelor entry</td></tr>
        <tr><td>85.00-94.95</td><td>Master entry</td></tr>
        <tr><td>95.00-99.95</td><td>Doctoral pathways</td></tr>
      </table>
      <p>Entertainment comparison: PP is presented as a fictional equivalent to real-world ranking systems.</p>
      <p>Historical distributions: most students score in the 58-78 range.</p>
      <p>Tips to improve PP: revision timetable, mock exams, concept mapping, and feedback loops.</p>
    </section>
    ${disclaimerCard()}
  `;
}

function renderPpe() {
  app.innerHTML = `
    <section class="card">
      <h2>Potato Points Exam (PPE)</h2>
      <p>The PPE is the standardised assessment used to determine Potato Points.</p>
      <ul>
        <li>Structure: 4 sections, mixed multiple-choice and short responses, 2 hours total</li>
        <li>Scoring: scaled raw marks converted into PP</li>
        <li>Registration: online portal, closes 7 days before exam date</li>
        <li>Results timeline: released within 14 days of exam</li>
        <li>Past stats: average pass mark 62%, top band 8% of candidates</li>
      </ul>
      <p><a href="#/ppe-practice">Go to PPE Practice Questions</a></p>
      <p><a href="./assets/revision-booklet.pdf" download>Download PPE Revision Booklet (PDF)</a></p>
    </section>
    ${disclaimerCard()}
  `;
}

const ppeQuestions = [
  ["Which potato variety is commonly used for fries?", ["Kennebec", "Russet", "Kipfler", "Dutch Cream"], 1],
  ["What soil pH is generally suitable for potatoes?", ["3.5-4.0", "5.0-6.5", "7.8-8.5", "9.0+"], 1],
  ["Main reason for crop rotation?", ["Increase weeds", "Reduce disease pressure", "Lower yields", "Harden soil"], 1],
  ["Potatoes are primarily propagated using?", ["Seeds only", "Stem cuttings", "Tubers", "Leaves"], 2],
  ["Which nutrient is strongly linked to tuber development?", ["Potassium", "Sodium", "Chlorine", "Iodine"], 0],
  ["Late blight is caused by?", ["Virus", "Fungus-like pathogen", "Nematode", "Mite"], 1],
  ["Best irrigation approach in water-limited farms?", ["Flood always", "Scheduled drip", "No irrigation", "Overhead daily"], 1],
  ["PPE score contributes to?", ["Campus parking", "Potato Points ranking", "Cafeteria menu", "Library colour"], 1],
  ["A hard question: genotype x environment interaction means?", ["No crop change", "Genes and conditions both affect outcomes", "Only weather matters", "Only genes matter"], 1],
  ["Potato originated historically from?", ["South America", "Europe", "Australia", "Africa"], 0],
  ["Which is a post-harvest focus?", ["Seed germination speed only", "Storage temp and humidity", "Leaf area index", "Flower colour"], 1],
  ["A sustainable practice example?", ["Continuous monoculture", "Integrated pest management", "Excess tillage", "Nutrient dumping"], 1],
  ["Easy: potatoes are classified as?", ["Root tubers", "Fruits", "Legumes", "Cereals"], 0],
  ["Medium: primary PPE format includes?", ["Essay only", "MCQ and short response", "Oral only", "Practical only"], 1],
  ["Hard: precision agriculture uses?", ["Guesswork", "Sensor and data-guided decisions", "No records", "Manual-only logs"], 1],
  ["Potato Points max score is?", ["90.00", "95.00", "99.95", "100.00"], 2],
  ["A disease identification clue might include?", ["Leaf lesions", "Pot shape only", "Market price", "Truck size"], 0],
  ["Nutrient management usually begins with?", ["Random fertilising", "Soil testing", "Ignoring records", "Weekly flooding"], 1],
  ["Export readiness often needs?", ["No standards", "Quality grading and compliance", "Unsorted produce", "Broken packaging"], 1],
  ["Which one is a valid study strategy?", ["Night before only", "Spaced practice and mock tests", "Skip weak topics", "Avoid feedback"], 1]
];

function renderPpePractice() {
  app.innerHTML = `
    <section class="card">
      <h2>PPE Practice Questions</h2>
      <p>20 interactive MCQs with instant feedback and end score summary.</p>
      <div id="quiz"></div>
      <button class="primary" id="finishQuiz">Finish and Show Score</button>
      <p id="quizScore" class="small"></p>
    </section>
    ${disclaimerCard()}
  `;
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = ppeQuestions.map((q, idx) => `
    <article class="card">
      <p><strong>Q${idx + 1}.</strong> ${q[0]}</p>
      ${q[1].map((opt, oi) => `
        <label><input type="radio" name="q${idx}" value="${oi}" /> ${opt}</label><br />
      `).join("")}
      <p id="feedback-${idx}" class="small"></p>
    </article>
  `).join("");
  ppeQuestions.forEach((q, idx) => {
    document.querySelectorAll(`input[name="q${idx}"]`).forEach((input) => {
      input.addEventListener("change", (e) => {
        const correct = Number(e.target.value) === q[2];
        const fb = document.getElementById(`feedback-${idx}`);
        fb.textContent = correct ? "Correct." : `Incorrect. Correct answer: ${q[1][q[2]]}`;
        fb.className = correct ? "small good" : "small bad";
      });
    });
  });
  document.getElementById("finishQuiz").addEventListener("click", () => {
    let score = 0;
    ppeQuestions.forEach((q, idx) => {
      const selected = document.querySelector(`input[name="q${idx}"]:checked`);
      if (selected && Number(selected.value) === q[2]) score += 1;
    });
    document.getElementById("quizScore").textContent = `Final score: ${score} / ${ppeQuestions.length}`;
  });
}

function renderHonours() {
  app.innerHTML = `
    <section class="card">
      <h2>Honours Programs</h2>
      <p>A dedicated honours year with advanced methods, supervised thesis, and weighted grading.</p>
      <ul>
        <li>Entry: completion of relevant bachelor with required standing</li>
        <li>Structure: coursework plus thesis with supervisor</li>
        <li>Assessment: proposal, midpoint review, final dissertation</li>
        <li>PP impact: honours outcomes improve postgraduate entry competitiveness</li>
      </ul>
    </section>
    ${disclaimerCard()}
  `;
}

function renderDualDegrees() {
  app.innerHTML = `
    <section class="card">
      <h2>Dual Degrees</h2>
      <ul>
        <li>Bachelor of Potato Science / Bachelor of Agricultural Economics</li>
        <li>Bachelor of Agricultural Science / Bachelor of Rural and Regional Management</li>
        <li>Diploma of Potato Science + Bachelor of Food and Potato Technology (Accelerated)</li>
        <li>Master of Potato Science / Master of Agricultural Policy and Governance</li>
      </ul>
      <p>Planning guides include combined subject sequences, reduced duplication, and duration mapping.</p>
    </section>
    ${disclaimerCard()}
  `;
}
