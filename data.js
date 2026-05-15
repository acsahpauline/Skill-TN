// ============================================================
//  data.js — All hardcoded data for SkillTN
// ============================================================

// ---------- COLLEGES ----------
const COLLEGES = [
  // ── Chennai ──
  { id: "anna",   name: "Anna University (College of Engineering, Guindy)", district: "Chennai",    domain: "annauniv.edu.in",    ranking: "A++", estd: 1794, students: 8200, placed: 94 },
  { id: "mit",    name: "Madras Institute of Technology, Chromepet",        district: "Chennai",    domain: "mitindia.edu.in",    ranking: "A+",  estd: 1949, students: 4100, placed: 89 },
  { id: "ssn",    name: "SSN College of Engineering",                       district: "Chennai",    domain: "ssn.edu.in",         ranking: "A+",  estd: 1996, students: 3800, placed: 91 },
  { id: "srm",    name: "SRM Institute of Science and Technology",          district: "Chennai",    domain: "srmist.edu.in",      ranking: "A++", estd: 1985, students: 20000, placed: 87 },
  { id: "sathya", name: "Sathyabama Institute of Science and Technology",   district: "Chennai",    domain: "sathyabama.ac.in",   ranking: "A",   estd: 1987, students: 11000, placed: 82 },
  { id: "raj",    name: "Rajalakshmi Engineering College",                  district: "Chennai",    domain: "rajalakshmi.edu.in", ranking: "A",   estd: 1997, students: 5200, placed: 80 },
  { id: "cit_ch", name: "Chennai Institute of Technology",                  district: "Chennai",    domain: "citchennai.edu.in",  ranking: "A",   estd: 2001, students: 4600, placed: 78 },
  { id: "licet",  name: "Loyola-ICAM College of Engineering and Technology",district: "Chennai",    domain: "licet.ac.in",        ranking: "A",   estd: 2001, students: 3200, placed: 83 },
  { id: "bsab",   name: "B.S. Abdur Rahman Crescent Institute",             district: "Chennai",    domain: "bsauniv.ac.in",      ranking: "A",   estd: 1984, students: 7100, placed: 79 },
  { id: "rmk",    name: "RMK Engineering College",                          district: "Chennai",    domain: "rmkec.ac.in",        ranking: "A",   estd: 1995, students: 4300, placed: 76 },
  // ── Coimbatore ──
  { id: "psg",    name: "PSG College of Technology",                        district: "Coimbatore", domain: "psgtech.edu.in",     ranking: "A++", estd: 1951, students: 6800, placed: 96 },
  { id: "cit_cb", name: "Coimbatore Institute of Technology",               district: "Coimbatore", domain: "cit.edu.in",         ranking: "A+",  estd: 1956, students: 5100, placed: 88 },
  { id: "gct",    name: "Government College of Technology",                 district: "Coimbatore", domain: "gct.ac.in",          ranking: "A+",  estd: 1945, students: 3600, placed: 90 },
  { id: "kct",    name: "Kumaraguru College of Technology",                 district: "Coimbatore", domain: "kct.ac.in",          ranking: "A+",  estd: 1984, students: 7200, placed: 87 },
  { id: "skct",   name: "Sri Krishna College of Engineering and Technology",district: "Coimbatore", domain: "skcet.ac.in",        ranking: "A",   estd: 2001, students: 4800, placed: 81 },
  { id: "srec",   name: "Sri Ramakrishna Engineering College",              district: "Coimbatore", domain: "srec.ac.in",         ranking: "A+",  estd: 1994, students: 5500, placed: 85 },
  { id: "kpr",    name: "KPR Institute of Engineering and Technology",      district: "Coimbatore", domain: "kpriet.ac.in",       ranking: "A",   estd: 2007, students: 5100, placed: 79 },
  { id: "kce",    name: "Karpagam College of Engineering",                  district: "Coimbatore", domain: "kce.ac.in",          ranking: "A",   estd: 2000, students: 4400, placed: 77 },
  { id: "sns",    name: "SNS College of Technology",                        district: "Coimbatore", domain: "snscet.edu.in",      ranking: "A",   estd: 2007, students: 4000, placed: 75 },
  { id: "park",   name: "Park College of Engineering and Technology",       district: "Coimbatore", domain: "parkcollegeofengg.com", ranking: "B+", estd: 2007, students: 3200, placed: 71 },
  // ── Madurai ──
  { id: "tce",    name: "Thiagarajar College of Engineering",               district: "Madurai",    domain: "tce.edu.in",         ranking: "A++", estd: 1957, students: 5600, placed: 93 },
  { id: "psna",   name: "PSNA College of Engineering and Technology",       district: "Madurai",    domain: "psna.ac.in",         ranking: "A+",  estd: 1994, students: 5800, placed: 86 },
  { id: "vcet",   name: "Velammal College of Engineering and Technology",   district: "Madurai",    domain: "vcet.edu.in",        ranking: "A",   estd: 2008, students: 4200, placed: 80 },
  { id: "rcet",   name: "Raja College of Engineering and Technology",       district: "Madurai",    domain: "rajacollegeofengg.com", ranking: "A", estd: 2008, students: 3700, placed: 74 },
  { id: "vaigai", name: "Vaigai College of Engineering",                    district: "Madurai",    domain: "vaigaiengg.ac.in",   ranking: "B+",  estd: 2010, students: 2800, placed: 68 },
  { id: "ultra",  name: "Ultra College of Engineering and Technology",      district: "Madurai",    domain: "ultraengg.com",      ranking: "B+",  estd: 2009, students: 2600, placed: 66 },
  { id: "manga",  name: "Mangayarkarasi College of Engineering",            district: "Madurai",    domain: "mangayarkarasi.ac.in", ranking: "B+", estd: 2008, students: 2400, placed: 64 },
  { id: "kln",    name: "KLN College of Engineering",                       district: "Madurai",    domain: "klnce.ac.in",        ranking: "A",   estd: 1998, students: 3900, placed: 77 },
  { id: "aurm",   name: "Anna University Regional Campus Madurai",          district: "Madurai",    domain: "aurcm.ac.in",        ranking: "A+",  estd: 2012, students: 3100, placed: 84 },
  { id: "fatima", name: "Fatima Michael College of Engineering",            district: "Madurai",    domain: "fmcet.ac.in",        ranking: "B+",  estd: 2009, students: 2500, placed: 65 },
  // ── Trichy ──
  { id: "nitt",   name: "NIT Tiruchirappalli",                              district: "Trichy",     domain: "nitt.edu.in",        ranking: "A++", estd: 1964, students: 5200, placed: 98 },
  { id: "sastra", name: "SASTRA University",                                district: "Trichy",     domain: "sastra.ac.in",       ranking: "A++", estd: 1984, students: 9800, placed: 91 },
  { id: "mam",    name: "M.A.M College of Engineering",                     district: "Trichy",     domain: "mamce.ac.in",        ranking: "A",   estd: 2001, students: 3800, placed: 76 },
  { id: "srmt",   name: "SRM Trichy Campus",                                district: "Trichy",     domain: "srmtrichy.edu.in",   ranking: "A",   estd: 2011, students: 4200, placed: 78 },
  { id: "krce",   name: "K. Ramakrishnan College of Engineering",           district: "Trichy",     domain: "krce.ac.in",         ranking: "A",   estd: 2006, students: 3600, placed: 74 },
  { id: "care",   name: "CARE College of Engineering",                      district: "Trichy",     domain: "carecollege.ac.in",  ranking: "B+",  estd: 2009, students: 2900, placed: 69 },
  { id: "oxford", name: "Oxford Engineering College",                       district: "Trichy",     domain: "oxfordtrichy.edu.in",ranking: "B+",  estd: 2010, students: 2700, placed: 67 },
  { id: "jayaram",name: "Jayaram College of Engineering",                   district: "Trichy",     domain: "jce.ac.in",          ranking: "B+",  estd: 2008, students: 2500, placed: 65 },
  { id: "shivani",name: "Shivani Engineering College",                      district: "Trichy",     domain: "shivaniengg.ac.in",  ranking: "B+",  estd: 2009, students: 2400, placed: 63 },
  { id: "trichy_eng", name: "Trichy Engineering College",                   district: "Trichy",     domain: "tec.edu.in",         ranking: "B+",  estd: 2011, students: 2200, placed: 61 },
  // ── Salem ──
  { id: "gces",   name: "Government College of Engineering, Salem",         district: "Salem",      domain: "gcesalem.edu.in",    ranking: "A+",  estd: 1966, students: 4100, placed: 91 },
  { id: "sona",   name: "Sona College of Technology",                       district: "Salem",      domain: "sonatech.ac.in",     ranking: "A+",  estd: 1994, students: 6200, placed: 88 },
  { id: "kiot",   name: "Knowledge Institute of Technology",                district: "Salem",      domain: "kiot.ac.in",         ranking: "A",   estd: 2009, students: 4400, placed: 79 },
  { id: "vmkv",   name: "Vinayaka Mission's Kirupananda Variyar Engg College",district: "Salem",   domain: "vmkvec.com",         ranking: "A",   estd: 2008, students: 3800, placed: 75 },
  { id: "mahen",  name: "Mahendra Engineering College",                     district: "Salem",      domain: "mahendra.engineering", ranking: "A", estd: 2009, students: 4100, placed: 77 },
  { id: "avs",    name: "AVS Engineering College",                          district: "Salem",      domain: "avsengg.com",        ranking: "B+",  estd: 2009, students: 3200, placed: 70 },
  { id: "tagore", name: "Tagore Institute of Engineering and Technology",   district: "Salem",      domain: "tiet.co.in",         ranking: "B+",  estd: 2009, students: 2900, placed: 68 },
  { id: "anna_p", name: "Annapoorana Engineering College",                  district: "Salem",      domain: "annapoornaengg.com", ranking: "B+",  estd: 2010, students: 2700, placed: 65 },
  { id: "ganesh", name: "Ganesh College of Engineering",                    district: "Salem",      domain: "ganeshcollege.ac.in",ranking: "B+",  estd: 2010, students: 2500, placed: 63 },
  { id: "paavai", name: "Paavai Engineering College",                       district: "Salem",      domain: "paavai.edu.in",      ranking: "A",   estd: 2003, students: 5100, placed: 80 },
];

// ---------- ADMINS ----------
const ADMINS = [
  // Chennai
  { id: "a1",  name: "Dr. Priya Lakshmi",        email: "admin@annauniv.edu.in",    college: "anna",   password: "admin123" },
  { id: "a2",  name: "Dr. Senthil Murugan",       email: "admin@mitindia.edu.in",    college: "mit",    password: "admin123" },
  { id: "a3",  name: "Dr. Anitha Krishnan",       email: "admin@ssn.edu.in",         college: "ssn",    password: "admin123" },
  { id: "a4",  name: "Dr. Vijayakumar S.",        email: "admin@srmist.edu.in",      college: "srm",    password: "admin123" },
  { id: "a5",  name: "Dr. Meena Devi",            email: "admin@sathyabama.ac.in",   college: "sathya", password: "admin123" },
  { id: "a6",  name: "Dr. Rajalakshmi S.",         email: "admin@rajalakshmi.edu.in", college: "raj",    password: "admin123" },
  { id: "a7",  name: "Dr. Subramanian K.",        email: "admin@citchennai.edu.in",  college: "cit_ch", password: "admin123" },
  { id: "a8",  name: "Dr. Theresa Mathew",        email: "admin@licet.ac.in",        college: "licet",  password: "admin123" },
  { id: "a9",  name: "Dr. Abdul Rahman",          email: "admin@bsauniv.ac.in",      college: "bsab",   password: "admin123" },
  { id: "a10", name: "Dr. Kavitha Rajan",         email: "admin@rmkec.ac.in",        college: "rmk",    password: "admin123" },
  // Coimbatore
  { id: "a11", name: "Dr. Ramesh Kumar",          email: "admin@psgtech.edu.in",     college: "psg",    password: "admin123" },
  { id: "a12", name: "Dr. Natarajan P.",          email: "admin@cit.edu.in",         college: "cit_cb", password: "admin123" },
  { id: "a13", name: "Dr. Karthikeyan M.",        email: "admin@gct.ac.in",          college: "gct",    password: "admin123" },
  { id: "a14", name: "Dr. Selvarani G.",          email: "admin@kct.ac.in",          college: "kct",    password: "admin123" },
  { id: "a15", name: "Dr. Ravi Chandran",         email: "admin@skcet.ac.in",        college: "skct",   password: "admin123" },
  { id: "a16", name: "Dr. Parvathi Devi",         email: "admin@srec.ac.in",         college: "srec",   password: "admin123" },
  { id: "a17", name: "Dr. Murugesan T.",          email: "admin@kpriet.ac.in",       college: "kpr",    password: "admin123" },
  { id: "a18", name: "Dr. Sudha Alagarsamy",      email: "admin@kce.ac.in",          college: "kce",    password: "admin123" },
  { id: "a19", name: "Dr. Balakrishnan S.",       email: "admin@snscet.edu.in",      college: "sns",    password: "admin123" },
  // Madurai
  { id: "a20", name: "Dr. Thiagarajan V.",        email: "admin@tce.edu.in",         college: "tce",    password: "admin123" },
  { id: "a21", name: "Dr. Saraswathi P.",         email: "admin@psna.ac.in",         college: "psna",   password: "admin123" },
  { id: "a22", name: "Dr. Velammal R.",           email: "admin@vcet.edu.in",        college: "vcet",   password: "admin123" },
  { id: "a23", name: "Dr. Murugesan Raja",        email: "admin@klnce.ac.in",        college: "kln",    password: "admin123" },
  { id: "a24", name: "Dr. Parimala Devi",         email: "admin@aurcm.ac.in",        college: "aurm",   password: "admin123" },
  // Trichy
  { id: "a25", name: "Dr. Suresh Babu",           email: "admin@nitt.edu.in",        college: "nitt",   password: "admin123" },
  { id: "a26", name: "Dr. Chandrasekaran N.",     email: "admin@sastra.ac.in",       college: "sastra", password: "admin123" },
  { id: "a27", name: "Dr. Muruganandham K.",      email: "admin@mamce.ac.in",        college: "mam",    password: "admin123" },
  { id: "a28", name: "Dr. Lakshmi Priya",         email: "admin@srmtrichy.edu.in",   college: "srmt",   password: "admin123" },
  { id: "a29", name: "Dr. Ramakrishnan V.",       email: "admin@krce.ac.in",         college: "krce",   password: "admin123" },
  // Salem
  { id: "a30", name: "Dr. Sundaram G.",           email: "admin@gcesalem.edu.in",    college: "gces",   password: "admin123" },
  { id: "a31", name: "Dr. Padmavathi S.",         email: "admin@sonatech.ac.in",     college: "sona",   password: "admin123" },
  { id: "a32", name: "Dr. Tamilselvan R.",        email: "admin@kiot.ac.in",         college: "kiot",   password: "admin123" },
  { id: "a33", name: "Dr. Kirubakaran M.",        email: "admin@vmkvec.com",         college: "vmkv",   password: "admin123" },
  { id: "a34", name: "Dr. Annamalai P.",          email: "admin@mahendra.engineering",college: "mahen", password: "admin123" },
  { id: "a35", name: "Dr. Sakthi Vel",            email: "admin@paavai.edu.in",      college: "paavai", password: "admin123" },
];

// ---------- STUDENTS ----------
const STUDENTS = [
  // ── PSG ──
  {
    id: "s1", name: "Aravind Selvam", email: "aravind@psgtech.edu.in", password: "student123",
    regNo: "21CS101", college: "psg", district: "Coimbatore", degree: "B.Tech Computer Science", cgpa: 8.4,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Infosys", "TCS"], interestedRoles: ["Frontend Developer", "Data Analyst"],
    enrolledCourses: ["c1", "c2"],
    testResults: [
      { courseId: "c1", score: 72, total: 100, passed: true,  certId: "SKTN-2024-C1-S1", malpractice: false },
      { courseId: "c2", score: 55, total: 100, passed: true,  certId: "SKTN-2024-C2-S1", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S1"], department: "Computer Science",
  },
  {
    id: "s4", name: "Priya Krishnamurthy", email: "priya@psgtech.edu.in", password: "student123",
    regNo: "21AI202", college: "psg", district: "Coimbatore", degree: "B.Tech AI & ML", cgpa: 9.2,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS", "Cognizant"], interestedRoles: ["AI/ML Engineer", "Data Analyst"],
    enrolledCourses: ["c2", "c3", "c5"],
    testResults: [
      { courseId: "c2", score: 94, total: 100, passed: true, certId: "SKTN-2024-C2-S4", malpractice: false },
      { courseId: "c3", score: 89, total: 100, passed: true, certId: "SKTN-2024-C3-S4", malpractice: false },
      { courseId: "c5", score: 91, total: 100, passed: true, certId: "SKTN-2024-C5-S4", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C2-S4", "SKTN-2024-C3-S4", "SKTN-2024-C5-S4"], department: "Artificial Intelligence and Machine Learning",
  },
  {
    id: "s5", name: "Vijay Anand", email: "vijay@psgtech.edu.in", password: "student123",
    regNo: "20ME310", college: "psg", district: "Coimbatore", degree: "B.Tech Mechanical Engineering", cgpa: 7.9,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS", "Infosys"], interestedRoles: ["Embedded Systems Engineer", "Technical Support Lead"],
    enrolledCourses: ["c4", "c5"],
    testResults: [
      { courseId: "c4", score: 78, total: 100, passed: true, certId: "SKTN-2024-C4-S5", malpractice: false },
      { courseId: "c5", score: 82, total: 100, passed: true, certId: "SKTN-2024-C5-S5", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C4-S5", "SKTN-2024-C5-S5"], department: "Mechanical Engineering",
  },
  // ── Anna University ──
  {
    id: "s2", name: "Keerthana Devi", email: "keerthana@annauniv.edu.in", password: "student123",
    regNo: "22IT204", college: "anna", district: "Chennai", degree: "B.Tech Information Technology", cgpa: 9.1,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Cognizant", "Wipro"], interestedRoles: ["UI/UX Designer", "Product Manager"],
    enrolledCourses: ["c1", "c3"],
    testResults: [
      { courseId: "c1", score: 88, total: 100, passed: true, certId: "SKTN-2024-C1-S2", malpractice: false },
      { courseId: "c3", score: 91, total: 100, passed: true, certId: "SKTN-2024-C3-S2", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S2", "SKTN-2024-C3-S2"], department: "Information Technology",
  },
  {
    id: "s6", name: "Rithika Sundaram", email: "rithika@annauniv.edu.in", password: "student123",
    regNo: "22CS311", college: "anna", district: "Chennai", degree: "B.Tech Computer Science", cgpa: 9.6,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Infosys", "TCS"], interestedRoles: ["Cloud Solutions Architect", "DevOps Engineer"],
    enrolledCourses: ["c1", "c2", "c3", "c5"],
    testResults: [
      { courseId: "c1", score: 96, total: 100, passed: true, certId: "SKTN-2024-C1-S6", malpractice: false },
      { courseId: "c2", score: 93, total: 100, passed: true, certId: "SKTN-2024-C2-S6", malpractice: false },
      { courseId: "c3", score: 97, total: 100, passed: true, certId: "SKTN-2024-C3-S6", malpractice: false },
      { courseId: "c5", score: 95, total: 100, passed: true, certId: "SKTN-2024-C5-S6", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S6","SKTN-2024-C2-S6","SKTN-2024-C3-S6","SKTN-2024-C5-S6"], department: "Computer Science and Engineering",
  },
  {
    id: "s7", name: "Balamurugan Panneerselvam", email: "bala@annauniv.edu.in", password: "student123",
    regNo: "21EC407", college: "anna", district: "Chennai", degree: "B.Tech ECE", cgpa: 8.7,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS", "Cognizant"], interestedRoles: ["VLSI Design Engineer", "Embedded Systems Engineer"],
    enrolledCourses: ["c2", "c5"],
    testResults: [
      { courseId: "c2", score: 84, total: 100, passed: true, certId: "SKTN-2024-C2-S7", malpractice: false },
      { courseId: "c5", score: 88, total: 100, passed: true, certId: "SKTN-2024-C5-S7", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C2-S7","SKTN-2024-C5-S7"], department: "Electronics and Communication Engineering",
  },
  // ── NIT Trichy ──
  {
    id: "s3", name: "Manikandan Raja", email: "manikandan@nitt.edu.in", password: "student123",
    regNo: "23EC305", college: "nitt", district: "Trichy", degree: "B.Tech Electronics & Communication", cgpa: 7.6,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS", "HCL"], interestedRoles: ["Embedded Systems Engineer", "IoT Developer"],
    enrolledCourses: ["c2", "c4"],
    testResults: [
      { courseId: "c2", score: 61, total: 100, passed: true,  certId: "SKTN-2024-C2-S3", malpractice: false },
      { courseId: "c4", score: 44, total: 100, passed: false, certId: null,               malpractice: true  },
    ],
    uploadedCerts: ["SKTN-2024-C2-S3"], department: "Electronics & Communication",
  },
  {
    id: "s8", name: "Santhosh Velmurugan", email: "santhosh@nitt.edu.in", password: "student123",
    regNo: "21CS508", college: "nitt", district: "Trichy", degree: "B.Tech Computer Science", cgpa: 9.4,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Infosys", "Cognizant"], interestedRoles: ["Full Stack Developer", "Machine Learning Engineer"],
    enrolledCourses: ["c1","c2","c3","c5"],
    testResults: [
      { courseId: "c1", score: 91, total: 100, passed: true, certId: "SKTN-2024-C1-S8", malpractice: false },
      { courseId: "c2", score: 95, total: 100, passed: true, certId: "SKTN-2024-C2-S8", malpractice: false },
      { courseId: "c3", score: 88, total: 100, passed: true, certId: "SKTN-2024-C3-S8", malpractice: false },
      { courseId: "c5", score: 93, total: 100, passed: true, certId: "SKTN-2024-C5-S8", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S8","SKTN-2024-C2-S8","SKTN-2024-C3-S8","SKTN-2024-C5-S8"], department: "Computer Science and Engineering",
  },
  {
    id: "s9", name: "Dharani Priya", email: "dharani@nitt.edu.in", password: "student123",
    regNo: "22ME614", college: "nitt", district: "Trichy", degree: "B.Tech Mechanical Engineering", cgpa: 8.2,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS"], interestedRoles: ["ERP Consultant", "Technical Support Lead"],
    enrolledCourses: ["c1","c4"],
    testResults: [
      { courseId: "c1", score: 76, total: 100, passed: true, certId: "SKTN-2024-C1-S9", malpractice: false },
      { courseId: "c4", score: 81, total: 100, passed: true, certId: "SKTN-2024-C4-S9", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S9","SKTN-2024-C4-S9"], department: "Mechanical Engineering",
  },
  // ── SSN ──
  {
    id: "s10", name: "Lavanya Natarajan", email: "lavanya@ssn.edu.in", password: "student123",
    regNo: "22CS112", college: "ssn", district: "Chennai", degree: "B.Tech CSE", cgpa: 9.0,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Cognizant", "Infosys"], interestedRoles: ["React Developer", "UI/UX Designer"],
    enrolledCourses: ["c1","c3"],
    testResults: [
      { courseId: "c1", score: 87, total: 100, passed: true, certId: "SKTN-2024-C1-S10", malpractice: false },
      { courseId: "c3", score: 90, total: 100, passed: true, certId: "SKTN-2024-C3-S10", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S10","SKTN-2024-C3-S10"], department: "Computer Science and Engineering",
  },
  // ── SRM ──
  {
    id: "s11", name: "Gowtham Suresh", email: "gowtham@srmist.edu.in", password: "student123",
    regNo: "21AI330", college: "srm", district: "Chennai", degree: "B.Tech AI & Data Science", cgpa: 8.6,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS", "Cognizant"], interestedRoles: ["AI/ML Engineer", "Data Engineer"],
    enrolledCourses: ["c2","c3","c5"],
    testResults: [
      { courseId: "c2", score: 83, total: 100, passed: true, certId: "SKTN-2024-C2-S11", malpractice: false },
      { courseId: "c3", score: 86, total: 100, passed: true, certId: "SKTN-2024-C3-S11", malpractice: false },
      { courseId: "c5", score: 80, total: 100, passed: true, certId: "SKTN-2024-C5-S11", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C2-S11","SKTN-2024-C3-S11","SKTN-2024-C5-S11"], department: "Artificial Intelligence and Data Science",
  },
  // ── SASTRA ──
  {
    id: "s12", name: "Nithya Rajendran", email: "nithya@sastra.ac.in", password: "student123",
    regNo: "22CS209", college: "sastra", district: "Trichy", degree: "B.Tech CSE", cgpa: 8.9,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Infosys", "TCS"], interestedRoles: ["Cloud Solutions Architect", "DevOps Engineer"],
    enrolledCourses: ["c1","c2","c5"],
    testResults: [
      { courseId: "c1", score: 90, total: 100, passed: true, certId: "SKTN-2024-C1-S12", malpractice: false },
      { courseId: "c2", score: 85, total: 100, passed: true, certId: "SKTN-2024-C2-S12", malpractice: false },
      { courseId: "c5", score: 89, total: 100, passed: true, certId: "SKTN-2024-C5-S12", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S12","SKTN-2024-C2-S12","SKTN-2024-C5-S12"], department: "Computer Science and Engineering",
  },
  // ── TCE Madurai ──
  {
    id: "s13", name: "Surya Prakash", email: "surya@tce.edu.in", password: "student123",
    regNo: "21EC418", college: "tce", district: "Madurai", degree: "B.Tech ECE", cgpa: 8.5,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["TCS", "Infosys"], interestedRoles: ["Network Engineer", "Embedded Systems Engineer"],
    enrolledCourses: ["c2","c4","c5"],
    testResults: [
      { courseId: "c2", score: 79, total: 100, passed: true, certId: "SKTN-2024-C2-S13", malpractice: false },
      { courseId: "c4", score: 85, total: 100, passed: true, certId: "SKTN-2024-C4-S13", malpractice: false },
      { courseId: "c5", score: 82, total: 100, passed: true, certId: "SKTN-2024-C5-S13", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C2-S13","SKTN-2024-C4-S13","SKTN-2024-C5-S13"], department: "Electronics and Communication Engineering",
  },
  // ── PSG — CSBS ──
  {
    id: "s15", name: "Ajita Ramesh", email: "ajita@psgtech.edu.in", password: "1234student",
    regNo: "21CSBS101", college: "psg", district: "Coimbatore",
    degree: "B.Tech Computer Science and Business Systems", cgpa: 9.1,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    department: "Computer Science and Business Systems",
    interestedCompanies: ["Zoho", "Infosys", "Cognizant", "Freshworks", "Deloitte"],
    interestedRoles: ["Business Analyst", "Product Manager", "Data Analyst", "Full Stack Developer", "ERP Consultant"],
    enrolledCourses: ["csbs-ba", "csbs-erp", "csbs-ecom", "csbs-python", "csbs-softskills"],
    testResults: [
      { courseId: "csbs-ba",        score: 92, total: 100, passed: true, certId: "SKTN-2024-CSBS-BA-S15",      malpractice: false },
      { courseId: "csbs-erp",       score: 88, total: 100, passed: true, certId: "SKTN-2024-CSBS-ERP-S15",     malpractice: false },
      { courseId: "csbs-ecom",      score: 85, total: 100, passed: true, certId: "SKTN-2024-CSBS-ECOM-S15",    malpractice: false },
      { courseId: "csbs-python",    score: 78, total: 100, passed: true, certId: "SKTN-2024-CSBS-PYTHON-S15",  malpractice: false },
      { courseId: "csbs-softskills",score: 83, total: 100, passed: true, certId: "SKTN-2024-CSBS-SS-S15",      malpractice: false },
      { courseId: "csbs-sql",       score: 76, total: 100, passed: true, certId: "SKTN-2024-CSBS-SQL-S15",     malpractice: false },
      { courseId: "csbs-cloud",     score: 74, total: 100, passed: true, certId: "SKTN-2024-CSBS-CLOUD-S15",   malpractice: false },
      { courseId: "csbs-agile",     score: 73, total: 100, passed: true, certId: "SKTN-2024-CSBS-AGILE-S15",   malpractice: false },
    ],
    uploadedCerts: [
      "SKTN-2024-CSBS-BA-S15", "SKTN-2024-CSBS-ERP-S15", "SKTN-2024-CSBS-ECOM-S15",
      "SKTN-2024-CSBS-PYTHON-S15", "SKTN-2024-CSBS-SS-S15", "SKTN-2024-CSBS-SQL-S15",
      "SKTN-2024-CSBS-CLOUD-S15", "SKTN-2024-CSBS-AGILE-S15"
    ],
  },

  // ── Sona Salem ──
  {
    id: "s14", name: "Karthikeyan Muthusamy", email: "karthik@sonatech.ac.in", password: "student123",
    regNo: "22CS521", college: "sona", district: "Salem", degree: "B.Tech CSE", cgpa: 8.3,
    profilePic: null, resumeUrl: null, coverLetterUrl: null,
    interestedCompanies: ["Cognizant", "Infosys"], interestedRoles: ["Full Stack Developer", "Node.js Developer"],
    enrolledCourses: ["c1","c2","c3"],
    testResults: [
      { courseId: "c1", score: 81, total: 100, passed: true, certId: "SKTN-2024-C1-S14", malpractice: false },
      { courseId: "c2", score: 77, total: 100, passed: true, certId: "SKTN-2024-C2-S14", malpractice: false },
      { courseId: "c3", score: 84, total: 100, passed: true, certId: "SKTN-2024-C3-S14", malpractice: false },
    ],
    uploadedCerts: ["SKTN-2024-C1-S14","SKTN-2024-C2-S14","SKTN-2024-C3-S14"], department: "Computer Science and Engineering",
  },

  // ── Rajalakshmi Engineering College (raj) ──
  { id:"rs1",  name:"Aakash Subramaniam",    email:"aakash@rajalakshmi.edu.in",    password:"student123", regNo:"21CS001", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Engineering",            cgpa:8.7,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Infosys","TCS"],       interestedRoles:["Full Stack Developer","DevOps Engineer"],           enrolledCourses:["c1","c2","c3"], testResults:[{courseId:"c1",score:84,total:100,passed:true,certId:"SKTN-2024-C1-RS1",malpractice:false},{courseId:"c2",score:79,total:100,passed:true,certId:"SKTN-2024-C2-RS1",malpractice:false},{courseId:"c3",score:88,total:100,passed:true,certId:"SKTN-2024-C3-RS1",malpractice:false}], uploadedCerts:["SKTN-2024-C1-RS1","SKTN-2024-C2-RS1","SKTN-2024-C3-RS1"], department:"Computer Science and Engineering" },
  { id:"rs2",  name:"Bhavana Krishnaswamy",  email:"bhavana@rajalakshmi.edu.in",   password:"student123", regNo:"21CS002", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Engineering",            cgpa:9.1,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Cognizant","Wipro"],   interestedRoles:["UI/UX Designer","React Developer"],                enrolledCourses:["c1","c3","c5"], testResults:[{courseId:"c1",score:91,total:100,passed:true,certId:"SKTN-2024-C1-RS2",malpractice:false},{courseId:"c3",score:87,total:100,passed:true,certId:"SKTN-2024-C3-RS2",malpractice:false},{courseId:"c5",score:93,total:100,passed:true,certId:"SKTN-2024-C5-RS2",malpractice:false}], uploadedCerts:["SKTN-2024-C1-RS2","SKTN-2024-C3-RS2","SKTN-2024-C5-RS2"], department:"Computer Science and Engineering" },
  { id:"rs3",  name:"Chandru Murugesan",      email:"chandru@rajalakshmi.edu.in",   password:"student123", regNo:"21CS003", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Engineering",            cgpa:7.8,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["HCL","TCS"],          interestedRoles:["Python Developer","Data Analyst"],                 enrolledCourses:["c2","c4"],      testResults:[{courseId:"c2",score:72,total:100,passed:true,certId:"SKTN-2024-C2-RS3",malpractice:false},{courseId:"c4",score:41,total:100,passed:false,certId:null,malpractice:true}],                                                                                                   uploadedCerts:["SKTN-2024-C2-RS3"], department:"Computer Science and Engineering" },
  { id:"rs4",  name:"Dheeksha Ramachandran",  email:"dheeksha@rajalakshmi.edu.in",  password:"student123", regNo:"21CSBS01", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Business Systems",      cgpa:8.9,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Cognizant","Infosys"],interestedRoles:["Business Analyst","Product Manager"],               enrolledCourses:["c1","c3"],      testResults:[{courseId:"c1",score:88,total:100,passed:true,certId:"SKTN-2024-C1-RS4",malpractice:false},{courseId:"c3",score:92,total:100,passed:true,certId:"SKTN-2024-C3-RS4",malpractice:false}],                                                                                     uploadedCerts:["SKTN-2024-C1-RS4","SKTN-2024-C3-RS4"], department:"Computer Science and Business Systems" },
  { id:"rs5",  name:"Elangovaan Pillai",       email:"elango@rajalakshmi.edu.in",    password:"student123", regNo:"21CSBS02", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Business Systems",      cgpa:8.3,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["TCS","Capgemini"],     interestedRoles:["ERP Consultant","Business Intelligence Analyst"],  enrolledCourses:["c1","c2","c3"], testResults:[{courseId:"c1",score:80,total:100,passed:true,certId:"SKTN-2024-C1-RS5",malpractice:false},{courseId:"c2",score:76,total:100,passed:true,certId:"SKTN-2024-C2-RS5",malpractice:false},{courseId:"c3",score:83,total:100,passed:true,certId:"SKTN-2024-C3-RS5",malpractice:false}], uploadedCerts:["SKTN-2024-C1-RS5","SKTN-2024-C2-RS5","SKTN-2024-C3-RS5"], department:"Computer Science and Business Systems" },
  { id:"rs6",  name:"Fathima Nusrath",         email:"fathima@rajalakshmi.edu.in",   password:"student123", regNo:"21CSBS03", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Business Systems",      cgpa:9.3,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Infosys","Deloitte"],  interestedRoles:["Scrum Master","Agile Coach"],                      enrolledCourses:["c3","c5"],      testResults:[{courseId:"c3",score:95,total:100,passed:true,certId:"SKTN-2024-C3-RS6",malpractice:false},{courseId:"c5",score:90,total:100,passed:true,certId:"SKTN-2024-C5-RS6",malpractice:false}],                                                                                     uploadedCerts:["SKTN-2024-C3-RS6","SKTN-2024-C5-RS6"], department:"Computer Science and Business Systems" },
  { id:"rs7",  name:"Gowtham Selvakumar",      email:"gowtham@rajalakshmi.edu.in",   password:"student123", regNo:"21CCE01", college:"raj", district:"Chennai", degree:"B.Tech Computer and Communication Engineering",      cgpa:8.1,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Airtel","TCS"],        interestedRoles:["Network Engineer","Cloud Infrastructure Engineer"],enrolledCourses:["c2","c5"],      testResults:[{courseId:"c2",score:78,total:100,passed:true,certId:"SKTN-2024-C2-RS7",malpractice:false},{courseId:"c5",score:82,total:100,passed:true,certId:"SKTN-2024-C5-RS7",malpractice:false}],                                                                                     uploadedCerts:["SKTN-2024-C2-RS7","SKTN-2024-C5-RS7"], department:"Computer and Communication Engineering" },
  { id:"rs8",  name:"Haritha Venkataraman",    email:"haritha@rajalakshmi.edu.in",   password:"student123", regNo:"21CCE02", college:"raj", district:"Chennai", degree:"B.Tech Computer and Communication Engineering",      cgpa:8.6,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Cisco","Infosys"],     interestedRoles:["Cybersecurity Analyst","Network Engineer"],        enrolledCourses:["c2","c4","c5"], testResults:[{courseId:"c2",score:85,total:100,passed:true,certId:"SKTN-2024-C2-RS8",malpractice:false},{courseId:"c4",score:79,total:100,passed:true,certId:"SKTN-2024-C4-RS8",malpractice:false},{courseId:"c5",score:91,total:100,passed:true,certId:"SKTN-2024-C5-RS8",malpractice:false}], uploadedCerts:["SKTN-2024-C2-RS8","SKTN-2024-C4-RS8","SKTN-2024-C5-RS8"], department:"Computer and Communication Engineering" },
  { id:"rs9",  name:"Ishaan Balaji",            email:"ishaan@rajalakshmi.edu.in",    password:"student123", regNo:"21CCE03", college:"raj", district:"Chennai", degree:"B.Tech Computer and Communication Engineering",      cgpa:7.6,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["HCL","Wipro"],         interestedRoles:["Technical Support Lead","IoT Developer"],          enrolledCourses:["c4","c5"],      testResults:[{courseId:"c4",score:68,total:100,passed:true,certId:"SKTN-2024-C4-RS9",malpractice:false},{courseId:"c5",score:71,total:100,passed:true,certId:"SKTN-2024-C5-RS9",malpractice:false}],                                                                                     uploadedCerts:["SKTN-2024-C4-RS9","SKTN-2024-C5-RS9"], department:"Computer and Communication Engineering" },
  { id:"rs10", name:"Janani Srinivasan",        email:"janani@rajalakshmi.edu.in",    password:"student123", regNo:"21AIDS01", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Data Science",   cgpa:9.0,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["TCS","Amazon"],        interestedRoles:["Data Engineer","AI/ML Engineer"],                  enrolledCourses:["c2","c3","c5"], testResults:[{courseId:"c2",score:93,total:100,passed:true,certId:"SKTN-2024-C2-RS10",malpractice:false},{courseId:"c3",score:89,total:100,passed:true,certId:"SKTN-2024-C3-RS10",malpractice:false},{courseId:"c5",score:94,total:100,passed:true,certId:"SKTN-2024-C5-RS10",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS10","SKTN-2024-C3-RS10","SKTN-2024-C5-RS10"], department:"Artificial Intelligence and Data Science" },
  { id:"rs11", name:"Karthick Annamalai",       email:"karthick@rajalakshmi.edu.in",  password:"student123", regNo:"21AIDS02", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Data Science",   cgpa:8.5,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Infosys","Zoho"],      interestedRoles:["Machine Learning Engineer","Data Analyst"],         enrolledCourses:["c2","c3"],      testResults:[{courseId:"c2",score:86,total:100,passed:true,certId:"SKTN-2024-C2-RS11",malpractice:false},{courseId:"c3",score:82,total:100,passed:true,certId:"SKTN-2024-C3-RS11",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C2-RS11","SKTN-2024-C3-RS11"], department:"Artificial Intelligence and Data Science" },
  { id:"rs12", name:"Lavanya Thirumalai",       email:"lavanya.r@rajalakshmi.edu.in", password:"student123", regNo:"21AIDS03", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Data Science",   cgpa:8.2,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Cognizant","TCS"],     interestedRoles:["Business Intelligence Analyst","Data Engineer"],   enrolledCourses:["c3","c5"],      testResults:[{courseId:"c3",score:80,total:100,passed:true,certId:"SKTN-2024-C3-RS12",malpractice:false},{courseId:"c5",score:77,total:100,passed:true,certId:"SKTN-2024-C5-RS12",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C3-RS12","SKTN-2024-C5-RS12"], department:"Artificial Intelligence and Data Science" },
  { id:"rs13", name:"Manoj Rajkumar",           email:"manoj@rajalakshmi.edu.in",     password:"student123", regNo:"21AIML01", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Machine Learning",cgpa:9.2,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Amazon","Microsoft"],  interestedRoles:["AI/ML Engineer","Cloud Solutions Architect"],      enrolledCourses:["c2","c3","c5"], testResults:[{courseId:"c2",score:94,total:100,passed:true,certId:"SKTN-2024-C2-RS13",malpractice:false},{courseId:"c3",score:91,total:100,passed:true,certId:"SKTN-2024-C3-RS13",malpractice:false},{courseId:"c5",score:96,total:100,passed:true,certId:"SKTN-2024-C5-RS13",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS13","SKTN-2024-C3-RS13","SKTN-2024-C5-RS13"], department:"Artificial Intelligence and Machine Learning" },
  { id:"rs14", name:"Nithish Prabhu",            email:"nithish@rajalakshmi.edu.in",   password:"student123", regNo:"21AIML02", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Machine Learning",cgpa:8.8,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Infosys","TCS"],       interestedRoles:["Machine Learning Engineer","Python Developer"],     enrolledCourses:["c2","c5"],      testResults:[{courseId:"c2",score:87,total:100,passed:true,certId:"SKTN-2024-C2-RS14",malpractice:false},{courseId:"c5",score:85,total:100,passed:true,certId:"SKTN-2024-C5-RS14",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C2-RS14","SKTN-2024-C5-RS14"], department:"Artificial Intelligence and Machine Learning" },
  { id:"rs15", name:"Oviya Senthilkumar",       email:"oviya@rajalakshmi.edu.in",     password:"student123", regNo:"21AIML03", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Machine Learning",cgpa:7.9,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Wipro","HCL"],         interestedRoles:["Data Analyst","AI/ML Engineer"],                   enrolledCourses:["c2","c3","c4"], testResults:[{courseId:"c2",score:74,total:100,passed:true,certId:"SKTN-2024-C2-RS15",malpractice:false},{courseId:"c3",score:70,total:100,passed:true,certId:"SKTN-2024-C3-RS15",malpractice:false},{courseId:"c4",score:66,total:100,passed:true,certId:"SKTN-2024-C4-RS15",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS15","SKTN-2024-C3-RS15","SKTN-2024-C4-RS15"], department:"Artificial Intelligence and Machine Learning" },
  { id:"rs16", name:"Prashanth Venugopal",      email:"prashanth@rajalakshmi.edu.in", password:"student123", regNo:"21VLSI01", college:"raj", district:"Chennai", degree:"B.Tech VLSI Design",                                cgpa:8.4,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Intel","Qualcomm"],    interestedRoles:["VLSI Design Engineer","Embedded Systems Engineer"],enrolledCourses:["c2","c4"],      testResults:[{courseId:"c2",score:81,total:100,passed:true,certId:"SKTN-2024-C2-RS16",malpractice:false},{courseId:"c4",score:76,total:100,passed:true,certId:"SKTN-2024-C4-RS16",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C2-RS16","SKTN-2024-C4-RS16"], department:"VLSI Design" },
  { id:"rs17", name:"Queenie Alphonse",          email:"queenie@rajalakshmi.edu.in",   password:"student123", regNo:"21VLSI02", college:"raj", district:"Chennai", degree:"B.Tech VLSI Design",                                cgpa:9.0,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Texas Instruments","ARM"],interestedRoles:["VLSI Design Engineer","Chip Design Analyst"],     enrolledCourses:["c2","c5"],      testResults:[{courseId:"c2",score:90,total:100,passed:true,certId:"SKTN-2024-C2-RS17",malpractice:false},{courseId:"c5",score:88,total:100,passed:true,certId:"SKTN-2024-C5-RS17",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C2-RS17","SKTN-2024-C5-RS17"], department:"VLSI Design" },
  { id:"rs18", name:"Rohith Dhanasekaran",      email:"rohith@rajalakshmi.edu.in",    password:"student123", regNo:"21VLSI03", college:"raj", district:"Chennai", degree:"B.Tech VLSI Design",                                cgpa:7.7,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["HCL","Wipro"],         interestedRoles:["Embedded Systems Engineer","IoT Developer"],       enrolledCourses:["c4","c5"],      testResults:[{courseId:"c4",score:69,total:100,passed:true,certId:"SKTN-2024-C4-RS18",malpractice:false},{courseId:"c5",score:73,total:100,passed:true,certId:"SKTN-2024-C5-RS18",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C4-RS18","SKTN-2024-C5-RS18"], department:"VLSI Design" },
  { id:"rs19", name:"Swetha Narayanan",          email:"swetha@rajalakshmi.edu.in",    password:"student123", regNo:"21BT001", college:"raj", district:"Chennai", degree:"B.Tech Biotechnology",                               cgpa:8.0,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Dr. Reddy's","Biocon"], interestedRoles:["Biotech Analyst","Research Associate"],            enrolledCourses:["c1","c4"],      testResults:[{courseId:"c1",score:77,total:100,passed:true,certId:"SKTN-2024-C1-RS19",malpractice:false},{courseId:"c4",score:82,total:100,passed:true,certId:"SKTN-2024-C4-RS19",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C1-RS19","SKTN-2024-C4-RS19"], department:"Biotechnology" },
  { id:"rs20", name:"Tamil Selvan Arumugam",    email:"tamil@rajalakshmi.edu.in",     password:"student123", regNo:"21BT002", college:"raj", district:"Chennai", degree:"B.Tech Biotechnology",                               cgpa:8.6,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Cipla","Sun Pharma"],  interestedRoles:["Bioinformatics Analyst","Technical Support Lead"], enrolledCourses:["c1","c3","c4"], testResults:[{courseId:"c1",score:84,total:100,passed:true,certId:"SKTN-2024-C1-RS20",malpractice:false},{courseId:"c3",score:79,total:100,passed:true,certId:"SKTN-2024-C3-RS20",malpractice:false},{courseId:"c4",score:85,total:100,passed:true,certId:"SKTN-2024-C4-RS20",malpractice:false}],uploadedCerts:["SKTN-2024-C1-RS20","SKTN-2024-C3-RS20","SKTN-2024-C4-RS20"], department:"Biotechnology" },
  { id:"rs21", name:"Umayal Kuppusamy",          email:"umayal@rajalakshmi.edu.in",    password:"student123", regNo:"21BT003", college:"raj", district:"Chennai", degree:"B.Tech Biotechnology",                               cgpa:7.5,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Apollo Hospitals","Biocon"],interestedRoles:["Research Associate","Biotech Analyst"],           enrolledCourses:["c4"],           testResults:[{courseId:"c4",score:63,total:100,passed:true,certId:"SKTN-2024-C4-RS21",malpractice:false}],                                                                                                                                                                               uploadedCerts:["SKTN-2024-C4-RS21"], department:"Biotechnology" },
  { id:"rs22", name:"Vignesh Ramasubramanian",  email:"vignesh@rajalakshmi.edu.in",   password:"student123", regNo:"21ME001", college:"raj", district:"Chennai", degree:"B.Tech Mechanical Engineering",                      cgpa:8.1,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["L&T","BHEL"],          interestedRoles:["ERP Consultant","Embedded Systems Engineer"],      enrolledCourses:["c1","c4"],      testResults:[{courseId:"c1",score:75,total:100,passed:true,certId:"SKTN-2024-C1-RS22",malpractice:false},{courseId:"c4",score:80,total:100,passed:true,certId:"SKTN-2024-C4-RS22",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C1-RS22","SKTN-2024-C4-RS22"], department:"Mechanical Engineering" },
  { id:"rs23", name:"Wrishika Anandhan",         email:"wrishika@rajalakshmi.edu.in",  password:"student123", regNo:"21ME002", college:"raj", district:"Chennai", degree:"B.Tech Mechanical Engineering",                      cgpa:8.4,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["TCS","Infosys"],       interestedRoles:["Technical Support Lead","DevOps Engineer"],        enrolledCourses:["c2","c4","c5"], testResults:[{courseId:"c2",score:78,total:100,passed:true,certId:"SKTN-2024-C2-RS23",malpractice:false},{courseId:"c4",score:83,total:100,passed:true,certId:"SKTN-2024-C4-RS23",malpractice:false},{courseId:"c5",score:76,total:100,passed:true,certId:"SKTN-2024-C5-RS23",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS23","SKTN-2024-C4-RS23","SKTN-2024-C5-RS23"], department:"Mechanical Engineering" },
  { id:"rs24", name:"Xavier Ponnusamy",          email:"xavier@rajalakshmi.edu.in",    password:"student123", regNo:"21ME003", college:"raj", district:"Chennai", degree:"B.Tech Mechanical Engineering",                      cgpa:7.4,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Ashok Leyland","TAFE"],interestedRoles:["Embedded Systems Engineer","IoT Developer"],       enrolledCourses:["c4"],           testResults:[{courseId:"c4",score:58,total:100,passed:true,certId:"SKTN-2024-C4-RS24",malpractice:false}],                                                                                                                                                                               uploadedCerts:["SKTN-2024-C4-RS24"], department:"Mechanical Engineering" },
  { id:"rs25", name:"Yamuna Devarajan",          email:"yamuna@rajalakshmi.edu.in",    password:"student123", regNo:"21ME004", college:"raj", district:"Chennai", degree:"B.Tech Mechanical Engineering",                      cgpa:8.9,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Bosch","Siemens"],     interestedRoles:["Embedded Systems Engineer","Technical Lead"],      enrolledCourses:["c2","c4","c5"], testResults:[{courseId:"c2",score:86,total:100,passed:true,certId:"SKTN-2024-C2-RS25",malpractice:false},{courseId:"c4",score:89,total:100,passed:true,certId:"SKTN-2024-C4-RS25",malpractice:false},{courseId:"c5",score:84,total:100,passed:true,certId:"SKTN-2024-C5-RS25",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS25","SKTN-2024-C4-RS25","SKTN-2024-C5-RS25"], department:"Mechanical Engineering" },
  { id:"rs26", name:"Zara Hussain",              email:"zara@rajalakshmi.edu.in",      password:"student123", regNo:"21CS004", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Engineering",            cgpa:9.4,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Google","Microsoft"],  interestedRoles:["Full Stack Developer","Cloud Solutions Architect"],enrolledCourses:["c1","c2","c3","c5"],testResults:[{courseId:"c1",score:95,total:100,passed:true,certId:"SKTN-2024-C1-RS26",malpractice:false},{courseId:"c2",score:92,total:100,passed:true,certId:"SKTN-2024-C2-RS26",malpractice:false},{courseId:"c3",score:97,total:100,passed:true,certId:"SKTN-2024-C3-RS26",malpractice:false},{courseId:"c5",score:94,total:100,passed:true,certId:"SKTN-2024-C5-RS26",malpractice:false}],uploadedCerts:["SKTN-2024-C1-RS26","SKTN-2024-C2-RS26","SKTN-2024-C3-RS26","SKTN-2024-C5-RS26"], department:"Computer Science and Engineering" },
  { id:"rs27", name:"Arun Pandian",              email:"arun@rajalakshmi.edu.in",       password:"student123", regNo:"21CSBS04", college:"raj", district:"Chennai", degree:"B.Tech Computer Science and Business Systems",      cgpa:8.0,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Wipro","Capgemini"],   interestedRoles:["Business Analyst","Agile Coach"],                  enrolledCourses:["c1","c3"],      testResults:[{courseId:"c1",score:78,total:100,passed:true,certId:"SKTN-2024-C1-RS27",malpractice:false},{courseId:"c3",score:75,total:100,passed:true,certId:"SKTN-2024-C3-RS27",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C1-RS27","SKTN-2024-C3-RS27"], department:"Computer Science and Business Systems" },
  { id:"rs28", name:"Brindhaa Venkatesh",        email:"brindha@rajalakshmi.edu.in",    password:"student123", regNo:"21AIDS04", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Data Science",   cgpa:8.7,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Zoho","Freshworks"],   interestedRoles:["Data Engineer","AI/ML Engineer"],                  enrolledCourses:["c2","c3","c5"], testResults:[{courseId:"c2",score:84,total:100,passed:true,certId:"SKTN-2024-C2-RS28",malpractice:false},{courseId:"c3",score:88,total:100,passed:true,certId:"SKTN-2024-C3-RS28",malpractice:false},{courseId:"c5",score:86,total:100,passed:true,certId:"SKTN-2024-C5-RS28",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS28","SKTN-2024-C3-RS28","SKTN-2024-C5-RS28"], department:"Artificial Intelligence and Data Science" },
  { id:"rs29", name:"Dhanush Kalaivanan",        email:"dhanush@rajalakshmi.edu.in",    password:"student123", regNo:"21AIML04", college:"raj", district:"Chennai", degree:"B.Tech Artificial Intelligence and Machine Learning",cgpa:7.8,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["HCL","TCS"],          interestedRoles:["AI/ML Engineer","Python Developer"],               enrolledCourses:["c2","c5"],      testResults:[{courseId:"c2",score:73,total:100,passed:true,certId:"SKTN-2024-C2-RS29",malpractice:false},{courseId:"c5",score:69,total:100,passed:true,certId:"SKTN-2024-C5-RS29",malpractice:false}],                                                                                    uploadedCerts:["SKTN-2024-C2-RS29","SKTN-2024-C5-RS29"], department:"Artificial Intelligence and Machine Learning" },
  { id:"rs30", name:"Ezhilarasi Murugesan",      email:"ezhil@rajalakshmi.edu.in",      password:"student123", regNo:"21VLSI04", college:"raj", district:"Chennai", degree:"B.Tech VLSI Design",                                cgpa:8.3,  profilePic:null, resumeUrl:null, coverLetterUrl:null, interestedCompanies:["Qualcomm","NVIDIA"],   interestedRoles:["VLSI Design Engineer","Chip Design Analyst"],      enrolledCourses:["c2","c4","c5"], testResults:[{courseId:"c2",score:81,total:100,passed:true,certId:"SKTN-2024-C2-RS30",malpractice:false},{courseId:"c4",score:79,total:100,passed:true,certId:"SKTN-2024-C4-RS30",malpractice:false},{courseId:"c5",score:83,total:100,passed:true,certId:"SKTN-2024-C5-RS30",malpractice:false}],uploadedCerts:["SKTN-2024-C2-RS30","SKTN-2024-C4-RS30","SKTN-2024-C5-RS30"], department:"VLSI Design" },
];

// ---------- EMPLOYERS ----------
const EMPLOYERS = [
  {
    id: "e1",
    name: "Sneha Iyer",
    email: "hr@infosys.com",
    password: "employer123",
    company: "Infosys",
    domain: "infosys.com",
    logo: "",
    alumniInColleges: {
      anna: 312, psg: 287, nitt: 198, srm: 176, ssn: 143, sastra: 138,
      tce: 124, sona: 119, kct: 108, mit: 97, gct: 91, psna: 88,
      sathya: 82, mam: 74, gces: 71, krce: 68, raj: 65, cit_ch: 61,
      srec: 58, skct: 55, kpr: 52, bsab: 49, nitt: 198, aurm: 46,
      rmk: 44, kiot: 42, vmkv: 39, licet: 37, mahen: 34, avs: 31,
    },
    rolesHiring: [
      "Frontend Developer", "Data Analyst", "Business Analyst",
      "Python Developer", "Java Backend Engineer", "DevOps Engineer",
      "Cloud Solutions Architect", "AI/ML Engineer", "System Engineer",
      "Cybersecurity Analyst", "Product Manager", "Technical Lead",
    ],
  },
  {
    id: "e2",
    name: "Arjun Nair",
    email: "hr@cognizant.com",
    password: "employer123",
    company: "Cognizant",
    domain: "cognizant.com",
    logo: "",
    alumniInColleges: {
      anna: 278, srm: 241, psg: 196, ssn: 162, sathya: 148, sastra: 131,
      nitt: 127, kct: 114, tce: 109, mit: 98, raj: 87, cit_ch: 79,
      bsab: 73, gct: 68, psna: 64, gces: 61, sona: 58, srec: 54,
      skct: 51, kpr: 48, aurm: 45, mam: 42, licet: 39, rmk: 36,
      krce: 33, kiot: 30, vcet: 27, mahen: 24, kln: 22, paavai: 20,
    },
    rolesHiring: [
      "UI/UX Designer", "Product Manager", "QA Engineer",
      "Full Stack Developer", "React Developer", "Node.js Developer",
      "Data Engineer", "SAP Consultant", "Salesforce Developer",
      "Business Intelligence Analyst", "Agile Coach", "Scrum Master",
    ],
  },
  {
    id: "e3",
    name: "Divya Menon",
    email: "hr@tcs.com",
    password: "employer123",
    company: "TCS",
    domain: "tcs.com",
    logo: "",
    alumniInColleges: {
      anna: 421, psg: 389, nitt: 312, srm: 298, sastra: 267, ssn: 243,
      tce: 218, kct: 197, mit: 184, gct: 171, sathya: 158, psna: 146,
      sona: 134, gces: 122, raj: 111, srec: 99, cit_ch: 88, kpr: 78,
      bsab: 69, aurm: 62, mam: 57, skct: 53, licet: 49, rmk: 46,
      kiot: 43, vcet: 40, krce: 37, paavai: 34, vmkv: 31, kln: 28,
    },
    rolesHiring: [
      "Embedded Systems Engineer", "IoT Developer", "Full Stack Developer",
      "VLSI Design Engineer", "Network Engineer", "ERP Consultant",
      "Mainframe Developer", "Digital Transformation Consultant",
      "Cybersecurity Engineer", "Machine Learning Engineer",
      "Cloud Infrastructure Engineer", "Technical Support Lead",
    ],
  },
  {
    id: "e4",
    name: "Karthik Subramaniam",
    email: "hr@zoho.com",
    password: "1234hr",
    company: "Zoho Corporation",
    domain: "zoho.com",
    logo: "🟠",
    alumniInColleges: {
      psg: 341, anna: 298, nitt: 274, ssn: 231, tce: 218, sastra: 204,
      kct: 189, gct: 176, mit: 163, srm: 152, sona: 144, gces: 137,
      psna: 129, srec: 118, cit_ch: 107, skct: 96, kpr: 88, bsab: 79,
      aurm: 73, mam: 68, licet: 62, rmk: 57, kiot: 54, vcet: 51,
      krce: 48, paavai: 44, vmkv: 41, kln: 38, avs: 35, mahen: 32,
    },
    rolesHiring: [
      "Full Stack Developer", "React Developer", "Node.js Developer",
      "Java Backend Engineer", "Python Developer", "AI/ML Engineer",
      "DevOps Engineer", "Cloud Solutions Architect", "UI/UX Designer",
      "Cybersecurity Analyst", "Database Administrator", "Product Manager",
      "Technical Lead", "Mobile App Developer", "QA Automation Engineer",
    ],
  },
];

// ---------- COURSES ----------
const COURSES = [
  {
    id: "c1",
    title: "Digital Marketing",
    description: "Master SEO, social media, and content strategy.",
    duration: "6 weeks",
    modules: [
      { id: "m1", title: "Introduction to Digital Marketing", video: "https://www.youtube.com/embed/bixR-KIJKYM" },
      { id: "m2", title: "SEO & Content Strategy",           video: "https://www.youtube.com/embed/hF515-0Tduk" },
      { id: "m3", title: "Social Media & Paid Ads",          video: "https://www.youtube.com/embed/1E6Y6BFjTFs" },
    ],
    exam: [
      { q: "What does SEO stand for?",                          options: ["Search Engine Optimization","Social Engine Output","Site Engine Overview","Search Entry Order"],             ans: 0 },
      { q: "Which platform is best for B2B marketing?",         options: ["Instagram","TikTok","LinkedIn","Snapchat"],                                                                  ans: 2 },
      { q: "What is a 'conversion rate'?",                      options: ["Email open rate","% of visitors who complete a goal","Ad click rate","Page bounce rate"],                   ans: 1 },
      { q: "What does CPC stand for?",                          options: ["Cost Per Click","Content Per Campaign","Click Per Customer","Channel Per Click"],                           ans: 0 },
      { q: "Which tool is used for keyword research?",          options: ["Canva","Google Analytics","Google Keyword Planner","Mailchimp"],                                             ans: 2 },
    ],
  },
  {
    id: "c2",
    title: "Python Basics",
    description: "Learn Python programming from scratch.",
    duration: "8 weeks",
    modules: [
      { id: "m1", title: "Python Introduction & Setup",     video: "https://www.youtube.com/embed/kqtD5dpn9C8" },
      { id: "m2", title: "Data Types, Loops & Functions",   video: "https://www.youtube.com/embed/rfscVS0vtbw" },
      { id: "m3", title: "File Handling & Libraries",       video: "https://www.youtube.com/embed/HGOBQPFzWKo" },
    ],
    exam: [
      { q: "Which keyword defines a function in Python?",       options: ["func","define","def","function"],                                                                           ans: 2 },
      { q: "What is the output of print(2**3)?",                options: ["6","8","9","23"],                                                                                           ans: 1 },
      { q: "Which data type is immutable in Python?",           options: ["List","Dictionary","Tuple","Set"],                                                                          ans: 2 },
      { q: "How do you start a comment in Python?",             options: ["//","/*","#","--"],                                                                                         ans: 2 },
      { q: "Which library is used for data analysis?",          options: ["NumPy","Flask","Django","Tkinter"],                                                                         ans: 0 },
    ],
  },
  {
    id: "c3",
    title: "Data Analytics",
    description: "Turn raw data into powerful business insights.",
    duration: "7 weeks",
    modules: [
      { id: "m1", title: "Intro to Data Analytics",         video: "https://www.youtube.com/embed/yZvFH7B6gKI" },
      { id: "m2", title: "Excel & SQL for Analytics",       video: "https://www.youtube.com/embed/qfyynHBFOsM" },
      { id: "m3", title: "Data Visualisation with Tableau", video: "https://www.youtube.com/embed/TPMlZxRRaBQ" },
    ],
    exam: [
      { q: "What does KPI stand for?",                          options: ["Key Performance Indicator","Key Process Input","Known Performance Index","Key Product Integration"],        ans: 0 },
      { q: "Which SQL clause filters records?",                 options: ["ORDER BY","GROUP BY","WHERE","SELECT"],                                                                     ans: 2 },
      { q: "What chart type is best for trends over time?",     options: ["Pie chart","Bar chart","Line chart","Scatter plot"],                                                        ans: 2 },
      { q: "What is a 'null value' in a dataset?",              options: ["Zero","Empty/missing value","Negative number","Duplicate entry"],                                           ans: 1 },
      { q: "Which tool is popular for data visualisation?",     options: ["Photoshop","Tableau","VS Code","Slack"],                                                                    ans: 1 },
    ],
  },
  {
    id: "c4",
    title: "Soft Skills",
    description: "Communication, leadership, and workplace readiness.",
    duration: "4 weeks",
    modules: [
      { id: "m1", title: "Communication & Listening",       video: "https://www.youtube.com/embed/HAnw168huqA" },
      { id: "m2", title: "Teamwork & Leadership",           video: "https://www.youtube.com/embed/iD1L5E9KXBU" },
      { id: "m3", title: "Interview & Workplace Etiquette", video: "https://www.youtube.com/embed/yBkHB74DwBs" },
    ],
    exam: [
      { q: "Active listening means:",                           options: ["Talking more","Fully concentrating on speaker","Checking phone","Interrupting often"],                     ans: 1 },
      { q: "A good leader should:",                             options: ["Micromanage everything","Blame others","Inspire and delegate","Avoid feedback"],                            ans: 2 },
      { q: "Professional email tone should be:",                options: ["Casual and slang-filled","Formal and clear","Very long","All caps"],                                        ans: 1 },
      { q: "Constructive feedback means:",                      options: ["Only praise","Only criticism","Helpful improvement suggestions","Ignoring mistakes"],                       ans: 2 },
      { q: "Punctuality in a workplace means:",                 options: ["Being exactly on time or early","Arriving whenever","Staying late always","Skipping meetings"],             ans: 0 },
    ],
  },
  {
    id: "c5",
    title: "Cybersecurity Fundamentals",
    description: "Learn to identify threats and secure digital systems.",
    duration: "6 weeks",
    modules: [
      { id: "m1", title: "Intro to Cybersecurity",          video: "https://www.youtube.com/embed/inWWhr5tnEA" },
      { id: "m2", title: "Common Threats & Attacks",        video: "https://www.youtube.com/embed/hpPSFP1sOZo" },
      { id: "m3", title: "Passwords, Encryption & Safety",  video: "https://www.youtube.com/embed/AQDCe585Lnc" },
    ],
    exam: [
      { q: "What is phishing?",                                 options: ["A fishing game","Fraudulent attempt to steal credentials","A type of malware","A firewall technique"],     ans: 1 },
      { q: "What does HTTPS stand for?",                        options: ["HyperText Transfer Protocol Secure","High Transfer Technical Protocol System","Hyperlink Text Transfer Protocol Safety","None of these"], ans: 0 },
      { q: "A strong password should contain:",                 options: ["Only letters","Your name and DOB","Mix of letters, numbers & symbols","Just 4 digits"],                    ans: 2 },
      { q: "What is two-factor authentication?",                options: ["Two passwords","Second verification step beyond password","Double encryption","Two usernames"],             ans: 1 },
      { q: "What is a firewall?",                               options: ["A physical wall","Software/hardware that monitors network traffic","An antivirus","A VPN"],                 ans: 1 },
    ],
  },
];

// ---------- MALPRACTICE LOG ----------
// Updated at runtime when a student gets caught
let MALPRACTICE_LOG = [
  { studentId: "s3",   studentName: "Manikandan Raja",    courseId: "c4", courseName: "Soft Skills",              college: "nitt", time: "2024-03-15 10:42 AM" },
  { studentId: "rs3",  studentName: "Chandru Murugesan",  courseId: "c4", courseName: "Soft Skills",              college: "raj",  time: "2025-01-10 11:15 AM" },
  { studentId: "rs3",  studentName: "Chandru Murugesan",  courseId: "c4", courseName: "Soft Skills",              college: "raj",  time: "2025-01-10 11:15 AM" },
];

// ---------- PLACEMENT REQUESTS ----------
let PLACEMENT_REQUESTS = [];

// ---------- INTERVIEW SCHEDULES ----------
let INTERVIEW_SCHEDULES = [];

// ---------- REGISTERED USERS (new sign-ups added here at runtime) ----------
let REGISTERED_USERS = [];

// ---------- HELPER: get college by domain ----------
function getCollegeByDomain(email) {
  const domain = email.split("@")[1];
  return COLLEGES.find(c => c.domain === domain) || null;
}

// ---------- HELPER: get role from email ----------
function getRoleFromEmail(email) {
  const domain = email.split("@")[1];
  if (EMPLOYERS.find(e => e.domain === domain)) return "employer";
  const college = getCollegeByDomain(email);
  if (!college) return null;
  const local = email.split("@")[0];
  if (local.startsWith("admin")) return "admin";
  return "student";
}

// ---------- HELPER: AI score analysis (hardcoded smart responses) ----------
function getScoreAnalysis(score) {
  if (score >= 85) return "Outstanding performance! You have a strong grasp of the subject. Focus on real-world projects and internships to convert this knowledge into experience. Consider taking advanced courses to deepen expertise.";
  if (score >= 70) return "Good performance! You understand the core concepts well. Review the topics where you lost marks, practice with case studies, and attempt mock tests to push into the 85+ range.";
  if (score >= 50) return "You've passed, but there's significant room for improvement. Re-watch the course modules, take notes, and focus specifically on areas where concepts feel unclear. Consistent revision will help.";
  return "You did not pass this assessment. Don't be discouraged — revisit all three modules carefully, attempt practice questions, and retake the exam when you feel confident. Reach out to your college admin for support.";
}