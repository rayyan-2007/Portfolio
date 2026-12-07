// ============================================================
//  ALL YOUR CONTENT LIVES HERE.
//  Change the text in this file. You do not need to touch App.jsx.
// ============================================================
import ptLogin from "./assets/pt-login.jpg";
import ptDashboard from "./assets/pt-dashboard.jpg";
import ptBooks from "./assets/pt-books.jpg";
import ptIssue from "./assets/pt-issue.jpg";
import ptFines from "./assets/pt-fines.jpg";
import ptCrimson from "./assets/pt-crimson.jpg";
import ptProfile from "./assets/pt-profile.jpg";
import ptLight from "./assets/pt-light.jpg";

export const PROFILE = {
  name: "S Rayyan",
  firstName: "Rayyan",
  title: "Frontend Developer | React Developer Trainee",
  roles: [
    "Frontend Developer",
    "React Developer",
    "Node.js and Express builder",
    "Full-stack project builder",
  ],
  location: "Chennai, Tamil Nadu",
  email: "mrefxeditz@gmail.com",
  phone: "+91 9597075450",
  showPhone: true, // set to false to hide your phone number on the site
  github: "https://github.com/rayyan-2007",
  linkedin: "https://linkedin.com/in/s-rayyan-b70856317",
  resume: "/S_RAYYAN_Resume.pdf",
  intro:
    "I build clean, fast and responsive web apps with React. I also build the backend: REST APIs with Node.js and Express, and databases on MySQL (TiDB Cloud).",
  about: [
    "I am a BCA student at The New College, Chennai (graduating in 2027). I also work as a Frontend Development Trainee at Bala Labs.",
    "I like to build complete projects, not only screens. My latest project, PageTurn, is a full library management system with roles, JWT login, automatic fines, charts and 9 themes.",
    "I enjoy turning small ideas into polished interfaces, and I keep learning something new every week.",
  ],
  stats: [
    { value: "5+", label: "Projects built" },
    { value: "15+", label: "Technologies used" },
    { value: "Full", label: "Stack skills" },
    { value: "2027", label: "BCA graduate" },
  ],
};

export const SKILLS = [
  {
    icon: "code",
    title: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "React Router",
      "Vite",
      "Responsive Design",
      "CSS Variables and Themes",
    ],
  },
  {
    icon: "server",
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "bcrypt",
      "Role-based access",
      "Middleware",
      "Rate limiting and Helmet",
    ],
  },
  {
    icon: "database",
    title: "Database",
    items: [
      "MySQL",
      "TiDB Cloud",
      "SQL queries and JOINs",
      "Transactions",
      "Prepared statements",
      "Schema design",
    ],
  },
  {
    icon: "wrench",
    title: "Tools and Deploy",
    items: ["Git", "GitHub", "Vercel", "Railway", "npm", "VS Code"],
  },
];

export const EXPERIENCE = [
  {
    role: "Frontend Development Trainee",
    place: "Bala Labs",
    time: "Current",
    points: [
      "Developing responsive user interfaces and building core web layout structures using modern frontend workflows.",
      "Gaining hands-on experience in component-driven architecture, state management and lifecycle with React.js.",
      "Working with Git and GitHub for version control and iterative updates.",
    ],
  },
];

export const EDUCATION = [
  {
    role: "Bachelor of Computer Applications (BCA)",
    place: "The New College, Chennai, Tamil Nadu",
    time: "Expected 2027",
    points: ["Studying computer applications, programming and databases."],
  },
];

export const FEATURED = {
  title: "PageTurn - Library Management System",
  tag: "Full-stack project",
  summary:
    "A complete library system for admins, librarians and students. Staff add books and issue or return them. The system calculates fines on its own, and the dashboard shows live charts.",
  live: "https://library-management-system-two-chi.vercel.app",
  github: "https://github.com/rayyan-2007/LibraryManagementSystem",
  highlights: [
    "Three roles (admin, librarian, student) with protected API routes",
    "JWT login, bcrypt password hashing, Helmet and login rate limit",
    "Issue and return with SQL transactions and row locking (FOR UPDATE)",
    "Automatic fine rule: Rs. 2 per day, maximum Rs. 500",
    "Dashboard with 6 charts drawn in plain SVG and CSS",
    "Search, filters, pagination, book details popup, due-soon badge",
    "CSV and PDF export, change password, My profile page",
    "9 colour themes with glass, glow and motion settings",
  ],
  tech: [
    "React 18",
    "Vite",
    "Node.js",
    "Express",
    "MySQL",
    "TiDB Cloud",
    "JWT",
    "bcrypt",
    "Vercel",
    "Railway",
  ],
  shots: [
    { src: ptDashboard, title: "Dashboard with live charts" },
    { src: ptBooks, title: "Book collection with filters" },
    { src: ptIssue, title: "Issue and return register" },
    { src: ptFines, title: "Automatic fine management" },
    { src: ptProfile, title: "9 themes and effects settings" },
    { src: ptCrimson, title: "Crimson theme" },
    { src: ptLight, title: "Light theme" },
    { src: ptLogin, title: "Login page" },
  ],
};

// Add "live" and "github" links when you have them. Empty links are hidden.
export const PROJECTS = [
  {
    title: "E-Commerce Website",
    tag: "React.js",
    desc: "A responsive shopping app with reusable components and dynamic product rendering.",
    tech: ["React.js", "Components", "Responsive UI"],
    live: "",
    github: "",
  },
  {
    title: "Blog Website",
    tag: "React.js, React Router",
    desc: "A multi-page blog built with React Router and components for smooth page changes.",
    tech: ["React.js", "React Router"],
    live: "",
    github: "",
  },
  {
    title: "Expense Tracker",
    tag: "HTML, CSS, JavaScript",
    desc: "Tracks spending with Chart.js charts, filters, sorting, budget progress, dark and light mode, local storage and CSV export.",
    tech: ["JavaScript", "Chart.js", "LocalStorage"],
    live: "",
    github: "",
  },
  {
    title: "Responsive Login Page",
    tag: "HTML5, CSS3, JavaScript",
    desc: "A modern login screen with a fluid responsive layout and client-side form validation.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    live: "",
    github: "",
  },
];

export const THEMES = [
  { id: "light", name: "Emerald", dark: false, colors: ["#2a9a72", "#145a42"] },
  { id: "dark", name: "Midnight", dark: true, colors: ["#63efb3", "#0b1d16"] },
  { id: "ocean", name: "Ocean", dark: false, colors: ["#2b9be0", "#0b5a94"] },
  { id: "sunset", name: "Sunset", dark: false, colors: ["#f2793f", "#c43c1b"] },
  {
    id: "violet",
    name: "Violet night",
    dark: true,
    colors: ["#b9a2ff", "#7c5cf0"],
  },
  {
    id: "graphite",
    name: "Graphite",
    dark: true,
    colors: ["#7df3e1", "#14b8a6"],
  },
  {
    id: "crimson",
    name: "Crimson",
    dark: true,
    colors: ["#ff7a88", "#7a0a1a"],
  },
  {
    id: "obsidian",
    name: "Obsidian",
    dark: true,
    colors: ["#f4f4f5", "#050505"],
  },
  { id: "steel", name: "Steel", dark: false, colors: ["#8b97a8", "#334155"] },
];

export const DEFAULT_THEME = "crimson";
export const FX_DEFAULT = {
  glow: "soft",
  glass: "on",
  motion: "on",
  aurora: "on",
  particles: "on",
};

// Words that scroll across the page under the hero
export const MARQUEE = [
  "React",
  "JavaScript",
  "Node.js",
  "Express",
  "MySQL",
  "TiDB Cloud",
  "JWT",
  "REST APIs",
  "HTML5",
  "CSS3",
  "Git",
  "Vercel",
  "Railway",
  "Vite",
];
