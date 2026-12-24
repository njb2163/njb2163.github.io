// All site content lives here. Edit this file to update the page.

export const links = {
  resume: `${process.env.PUBLIC_URL}/resume.pdf`,
  linkedin: "https://www.linkedin.com/in/nicholasbindela/",
  github: "https://github.com/njb2163",
};

// `line` picks the colour on the career map: study, work or branch.
export const experience = [
  {
    id: "ode",
    line: "work",
    org: "Ode with Anthropic",
    formerly: "Formerly Fractional AI",
    role: "Member of Technical Staff",
    dates: "January 2026 to present",
    text: "I joined Fractional AI as an engineer and was promoted to senior engineer. In May 2026 it was acquired by a venture backed by Anthropic, Blackstone, and Hellman & Friedman, and that July the company became Ode with Anthropic. We help businesses put frontier models into production. I’ve also spoken on eval-driven development and written about automated prompt engineering.",
    url: "https://www.ode.com/",
    more: {
      label: "Read “The Prompt That Writes Itself”",
      url: "https://engineering.fractional.ai/the-prompt-that-writes-itself",
    },
  },
  {
    id: "silhouet",
    line: "branch",
    org: "Silhouet",
    role: "Co-founder and CTO",
    dates: "December 2024 to February 2026",
    text: "Co-founded a B2B SaaS platform for the fashion industry. I turned the CEO’s vision into a working MVP, led a team of three engineers, and built the full stack: a Next.js frontend, a Python backend, Firebase, and the CI/CD pipeline.",
  },
  {
    id: "columbia",
    line: "study",
    org: "Columbia University",
    role: "M.S. in Computer Science, concentration in Machine Learning",
    dates: "January 2024 to December 2025",
    text: "Completed in December 2025, with coursework in applied machine learning, computer vision, generative LLMs, algorithms and databases.",
    url: "https://www.columbia.edu/",
  },
  {
    id: "chewy-2",
    line: "work",
    org: "Chewy",
    role: "Software Engineer II",
    dates: "October 2024 to September 2025",
    text: "Led the design of new services on the supply chain platform: ECS services backed by Aurora Postgres, ML workloads orchestrated on EMR, and real-time status updates through DynamoDB and Kinesis.",
    url: "https://www.chewy.com/",
  },
  {
    id: "ask2ai",
    line: "branch",
    org: "Ask2AI",
    role: "Machine learning research assistant",
    dates: "June 2024 to August 2024",
    text: "Trained and tested more than ten models to predict commercial loan defaults, raising the previous best AUC by 11% to 0.96. Used Shapley values to show which borrower traits drive risk.",
    url: "https://www.ask2.ai/",
  },
  {
    id: "chewy-1",
    line: "work",
    org: "Chewy",
    role: "Software Engineer I",
    dates: "September 2022 to October 2024",
    text: "Built the pipeline that feeds and schedules more than eight ML models, then turns their output into purchase orders sent to over 100 vendors every day.",
    url: "https://www.chewy.com/",
  },
  {
    id: "fast",
    line: "work",
    org: "FAST Enterprises",
    role: "Implementation consultant",
    dates: "September 2021 to September 2022",
    text: "Led development of the refund system in Connecticut’s tax software, adding refunds for 14 new tax types in the latest rollout.",
    url: "https://www.fastenterprises.com/",
  },
  {
    id: "bucknell",
    line: "study",
    org: "Bucknell University",
    role: "B.S. in Computer Science and Engineering",
    dates: "Graduated May 2021",
    text: "Minor in economics.",
    url: "https://www.bucknell.edu/",
  },
  {
    id: "bucknell-research",
    line: "branch",
    org: "Bucknell University",
    role: "AI and cognitive science research assistant",
    dates: "June 2019 to May 2020",
    text: "A year of NSF-funded research building a cognitive agent API in Python and Common Lisp, so human-like agents could learn from simulated environments.",
    url: "https://www.bucknell.edu/",
  },
];

export const projects = [
  {
    title: "Eval-driven development demo",
    url: "https://github.com/njb2163/eval-driven-dev-demo",
    text: "A talk and runnable demo showing how one quick prompt edit can fix a requirement and quietly break three others, and how evals catch it.",
    tools: "Python, Claude, LLM judges",
  },
  {
    title: "Commercial credit risk",
    url: "https://github.com/njb2163/Commercial-Credit-Risk",
    text: "Predicts commercial loan defaults from Moody’s recovery data and explains each prediction. Best model reached an AUC of 0.96.",
    tools: "CatBoost, SHAP",
  },
  {
    title: "Spotify popularity predictor",
    url: "https://github.com/njb2163/Spotify-Popularity-Predictor",
    text: "Regression models over 30,000 tracks that beat the baseline error by 9%. Danceability, energy and valence matter most.",
    tools: "Python, regression models",
  },
  {
    title: "Human computational models",
    url: "https://github.com/njb2163/Human-Computational-Models",
    text: "Cognitive agents that play alongside AI in Minecraft, built to imitate how people make decisions.",
    tools: "Python, Common Lisp, ACT-R, Project Malmo",
  },
  {
    title: "Quest Friender",
    url: "https://github.com/njb2163/Quest-Friender-App",
    text: "Matches Columbia students by personality, then sends them on short quests around the city together.",
    tools: "React, Flask",
  },
  {
    title: "Mock marketplace",
    url: "https://github.com/njb2163/Mock-Marketplace",
    text: "A small storefront with product pages and a working cart.",
    tools: "React",
  },
  {
    title: "Todo list",
    url: "https://github.com/njb2163/Todo-List",
    text: "A to-do app written without a frontend framework.",
    tools: "JavaScript, HTML, CSS, Flask",
  },
];

export const game = {
  title: "Play my murder mystery",
  text: "I made a hidden-object game set in a grand old mansion. There are two cases to solve. Search the rooms, trust nobody, and choose carefully, because you only get one accusation per case.",
  url: "https://njb2163.github.io/mansion/",
};

// Career map. Times are decimal years; every stop links to an
// experience id, through `role` when two stops share one entry.
export const mapRange = { start: 2019, end: 2027 };

// `from` or `to` of null runs off the page. `ends` stops a branch without
// rejoining the study line. Drawn in order, so the study line covers the
// joints where branches meet it.
export const mapLines = [
  { line: "branch", from: 2019.42, to: 2020.38 },
  { line: "branch", from: 2024.42, to: 2024.64 },
  { line: "branch", from: 2024.92, to: 2026.13, ends: true },
  { line: "study", from: null, to: 2021.38 },
  { line: "study", from: 2024, to: 2025.95 },
  { line: "work", from: 2021.67, to: 2025.72 },
  { line: "work", from: 2026, to: null },
];

export const mapStops = [
  {
    id: "bucknell-research",
    line: "branch",
    at: 2019.42,
    label: "Bucknell AI research",
  },
  {
    id: "bucknell",
    line: "study",
    at: 2021.38,
    label: "Bucknell B.S.",
    anchor: "end",
  },
  {
    id: "fast",
    line: "work",
    at: 2021.67,
    label: "FAST Enterprises",
    above: true,
  },
  { id: "chewy-1", line: "work", at: 2022.67, label: "Chewy" },
  {
    id: "columbia",
    line: "study",
    at: 2024,
    label: "Columbia M.S.",
    anchor: "end",
  },
  { id: "ask2ai", line: "branch", at: 2024.42, label: "Ask2AI", anchor: "end" },
  { id: "chewy-2", line: "work", at: 2024.78, label: "Chewy, promoted" },
  { id: "silhouet", line: "branch", at: 2024.92, label: "Silhouet" },
  {
    id: "fractional",
    role: "ode",
    line: "work",
    at: 2026,
    label: "Fractional AI",
  },
  {
    id: "ode",
    line: "work",
    at: 2026.5,
    label: "Acquired, now Ode",
    anchor: "end",
    above: true,
  },
];
