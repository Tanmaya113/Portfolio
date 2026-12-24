// Every fact on the site comes from this file.
// Résumé wording lives in scripts/resumes.mjs: keep the two in step.

export const SITE = "https://tanmaya-portfolio-website.netlify.app/";
const GH = "https://github.com/Tanmaya113";

export const PERSON = {
  name: "Tanmaya Raghuwanshi",
  email: "tanmayaraghuwanshi@gmail.com",
  github: GH,
  linkedin: "https://www.linkedin.com/in/tanmayaraghuwanshi/",
  instagram: "https://www.instagram.com/not.tanmay_/",
};

export const RESUMES = {
  sde: "/Tanmaya_Raghuwanshi_SDE_Resume.pdf",
  ml: "/Tanmaya_Raghuwanshi_AI_ML_Engineer_Resume.pdf",
};

export const LINKS = {
  evident: `${GH}/Evident`,
  moviesphere: "https://moviesphere-kv6m.onrender.com/",
  moviesphereCode: `${GH}/MovieSphere`,
};

// The example speech from Evident's own home page. The page and the 3D monitor both show it.
export const DEMO = {
  text: [
    "They told us ",
    { claim: 0, text: "we only use ten percent of our brain" },
    ". And ",
    { claim: 1, text: "the Great Wall of China is visible from space" },
    ". We have climbed ",
    { claim: 2, text: "Mount Everest, the highest mountain above sea level" },
    ".",
  ],
  claims: [
    { verdict: "False", tone: "false", why: "Brain scans show activity in all regions, even during sleep.", source: "Ten percent of the brain myth" },
    { verdict: "Partly true", tone: "partly", why: "It is very hard or impossible to see with the naked eye, even from low orbit. A strong camera lens can show it.", source: "Great Wall of China" },
    { verdict: "True", tone: "true", why: "Its summit is about 8,849 metres above sea level, higher than any other.", source: "Mount Everest" },
  ],
};

export const EVIDENT = {
  stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker", "Turborepo", "GitHub Actions"],
};

export const MOVIESPHERE = {
  stack: ["Node.js", "Express", "MongoDB", "JavaScript", "Python", "GitHub Actions"],
  // ML/artifacts/item_model_metrics.json, "served" vs "popularity", returning users
  recall: [
    ["MovieSphere", 0.147],
    ["Most popular films", 0.092],
  ],
};

export const MORE = [
  {
    name: "Freight rate prediction",
    href: `${GH}/Test-results-ENA/tree/main/Ml_assesment`,
    text: "Predicts freight prices by combining LightGBM, XGBoost and ExtraTrees. Average error of 2.97% on two held-out months.",
    stack: "Python, LightGBM, XGBoost",
  },
  {
    name: "CricAuction",
    href: `${GH}/CricAuction`,
    text: "A live IPL-style auction room. Bids, the timer and sales reach every team at once, using the 2025 player list.",
    stack: "React, Express, Socket.IO, MongoDB",
  },
  {
    name: "MovieMind",
    href: `${GH}/MovieMind`,
    text: "Compares five models, from KNN to SVM, at predicting movie ratings, with a small web app to try them.",
    stack: "Python, scikit-learn, Flask",
  },
  {
    name: "Auralysis",
    href: `${GH}/Auralysis`,
    text: "An early experiment in telling AI-generated music from human music. It needs a larger, balanced dataset before its results mean much.",
    stack: "Python, PyTorch, librosa",
  },
  {
    name: "NetSnoop",
    href: `${GH}/NetSnoop`,
    text: "A command-line packet sniffer that logs network traffic and counts it by protocol.",
    stack: "Python, Scapy",
  },
];

export const EXPERIENCE = [
  {
    org: "CaveBeats Technologies",
    note: ["AI & full stack intern", "Dec 2025 – Jan 2026", "5+ client apps", "Recommendation models"],
    role: "AI & Full Stack Development Intern",
    dates: "Dec 2025 – Jan 2026",
    points: [
      "Delivered web apps for more than five clients, with React on the front and Node.js behind.",
      "Built REST APIs, sign-in and MongoDB data models for them.",
      "Prepared training data and evaluated recommendation models for a voice-first dating app.",
    ],
  },
  {
    org: "Devsamagri",
    note: ["Full stack, founding team", "Jun – Aug 2025", "Shopify to custom store", "200+ products"],
    role: "Full Stack Developer, Founding Team",
    dates: "Jun 2025 – Aug 2025",
    points: [
      "Co-led the move from Shopify to a custom store with more than 200 products, sharing the work equally with the founder.",
      "Designed the APIs for stock, orders and payments.",
      "Worked remotely and shipped features to production.",
    ],
  },
];

export const EDUCATION = {
  school: "Manipal University Jaipur",
  degree: "B.Tech, Information Technology (Machine Learning)",
  dates: "2023 – 2027",
  facts: [
    ["8.54", "CGPA out of 10"],
    ["9.14", "best semester GPA, Dean’s List"],
    ["Top 10%", "in a national coding contest with over 100,000 entrants"],
    ["130+", "data structures and algorithms problems solved on GeeksforGeeks"],
  ],
  courses: "Also: Machine Learning and Python for Data Science (Udemy), and a web development bootcamp (Code With Harry).",
};

export const SKILLS = [
  ["Languages", "Python, TypeScript, JavaScript, Java, C, C++"],
  ["Web", "React, Next.js, Node.js, NestJS, Express, Tailwind CSS"],
  ["Machine learning", "PyTorch, TensorFlow, scikit-learn, LightGBM, XGBoost, recommenders, LLMs, retrieval (RAG)"],
  ["Data", "PostgreSQL, MongoDB, MySQL, Prisma"],
  ["Tools", "Docker, Git, GitHub Actions, Linux, Postman, Figma, Photoshop, MATLAB"],
];

// Book spines on the 3D shelf, top row first.
export const SHELF = [
  ["Python", "TypeScript", "JavaScript", "Java", "C / C++", "PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "RAG"],
  ["React", "Next.js", "Node.js", "NestJS", "Express", "PostgreSQL", "MongoDB", "Prisma", "Docker", "GitHub Actions"],
];
