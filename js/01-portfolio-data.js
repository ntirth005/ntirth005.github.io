/* =======================================================================
   1. MASTER PORTFOLIO_DATA CONFIGURATION
   Inject your real bio, photo URL, projects, skills, and links right here.
   ======================================================================= */
const PORTFOLIO_DATA = {
  profile: {
    name: "Naumish",
    greeting: "Hi, I'm Naumisharanya Tirth",
    role: "Systems & ML Infrastructure Engineer, building reliable pipelines & tools, based in India.",
    shortRole: "Systems & ML Infra Engineer",
    location: "Raichur, Karnataka, India • UTC+5:30",
    status: "Open to select engineering collaborations",
    email: "ntirth005@gmail.com",
    resumeUrl: "https://drive.google.com/file/d/1PLNr9dQZzLSBRs9r9IE-sUQtSo1aMOLv/view?usp=drive_link",
    photoUrl: "" // Paste your portrait image URL (e.g., "./me.jpg"). Leave blank for built-in avatar.
  },

  socials: [
    { label: "Github", url: "https://github.com/ntirth005", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/ntirth005", icon: "linkedin" },
    { label: "X / Twitter", url: "https://x.com/ntirth005", icon: "x" },
    { label: "Website / Blog", url: "https://ntirth005.github.io", icon: "globe" },
    { label: "Email", url: "mailto:ntirth005@gmail.com", icon: "mail" },
    { label: "Resume / CV", url: "https://drive.google.com/file/d/1PLNr9dQZzLSBRs9r9IE-sUQtSo1aMOLv/view?usp=drive_link", icon: "resume" }
  ],

  about: {
    headline: "Engineering production AI systems, RAG pipelines & reliable AI agents.",
    identityBadge: "IIIT Raichur · B.Tech CSE (2023–2027)",
    aboutTitle: "Engineering production AI systems & reliable AI agents.",
    aboutParagraphs: [
      "I am a Computer Science undergraduate at IIIT Raichur focused on AI Engineering—taking LLMs and AI agents beyond demos into reliable, production-based systems.",
      "I work across RAG, fine-tuning, LangChain workflows, and Python/Linux tooling—building systems where retrieval quality, explicit boundaries, and deterministic execution matter."
    ],
    snapshot: [
      { label: "Based in", value: "India (IST · UTC+5:30)", sub: "Ranchi & Raichur" },
      { label: "College", value: "IIIT Raichur", sub: "B.Tech CSE · 2023–2027" },
      { label: "Focus", value: "AI Engineering & AI Agents", sub: "RAG, Fine-Tuning & LangChain" },
      { label: "Target", value: "Production-Based Systems", sub: "Open to AI Engineering roles" }
    ],
    timeline: [
      { when: "2023 – 2027", title: "IIIT Raichur", text: "B.Tech, Computer Science and Engineering" }
    ],
    timelineNext: "Experience: coming next",
    downloads: {
      title: "The AI Engineering Protocol",
      text: "Ten protocols (v1.1) for AI engineering, plus AGENTS.md and 9 lifecycle skills.",
      repoUrl: "https://github.com/ntirth005/skills",
      repoLabel: "Skills",
      files: [
        {
          id: "protocol",
          label: "Protocol (.md)",
          shortLabel: "AI Protocol",
          title: "The AI Engineering Protocol",
          eyebrow: "AI ENGINEERING PROTOCOL",
          url: "ai-engineering-protocol.md",
          name: "ai-engineering-protocol.md",
          readerUrl: "doc.html?doc=protocol"
        },
        {
          id: "agents",
          label: "AGENTS.md",
          shortLabel: "AGENTS.md",
          title: "AGENTS.md — Drop-in Agent Rules",
          eyebrow: "DROP-IN REPO RULES",
          url: "AGENTS.md",
          name: "AGENTS.md",
          readerUrl: "doc.html?doc=agents"
        }
      ]
    },
    focusTags: [
      "AI Engineering",
      "AI Agents",
      "RAG & Fine-Tuning",
      "LangChain · Production Systems"
    ],
    principles: [
      { num: "01", title: "Architecture First", text: "Define state ownership and contracts before writing code." },
      { num: "02", title: "Real-Surface Proof", text: "Built isn't proven—test on real data, APIs, and logs." },
      { num: "03", title: "Fail-Closed Security", text: "Never weaken checks to pass; isolate permissions and secrets." },
      { num: "04", title: "Single Authority", text: "One source of truth per state; prove new paths before cleanup." },
      { num: "05", title: "Minimal & Fast", text: "Zero bloat where simple, deterministic code gets the job done." },
      { num: "06", title: "Reproducible", text: "Clear docs, deterministic pipelines, and clean commit history." }
    ],
    vibeRules: [
      { num: "01", title: "Vision → Plan", text: "“First plan all design documents, then start execution.”" },
      { num: "02", title: "Owner Calls", text: "“Don't take big decisions on your own; small is yours.”" },
      { num: "03", title: "Truth & Gates", text: "“Answer like a critic. Reality should not change in any case.”" },
      { num: "04", title: "Architecture", text: "“Find the duplication, keep one authority, remove the old paths.”" },
      { num: "05", title: "Security Bar", text: "“Tighten-only. Fail closed. Never trade security for speed.”" },
      { num: "06", title: "Cost & Logs", text: "“Don't waste tokens. Continuity between sessions is a deliverable.”" }
    ]
  },

  // Populate with confirmed public GitHub repositories when ready
  coreProjects: [],

  // Populate with confirmed public GitHub repositories when ready
  vibeProjects: [],

  skills: [
    {
      category: "Programming",
      accent: "#38bdf8",
      items: ["Python", "SQL", "C++", "C"]
    },
    {
      category: "Data Science",
      accent: "#a78bfa",
      items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Plotly"]
    },
    {
      category: "Machine Learning",
      accent: "#fb923c",
      items: ["PyTorch", "TensorFlow", "XGBoost", "Hugging Face Transformers"]
    },
    {
      category: "AI Systems & LLMs",
      accent: "#34d399",
      items: ["LangChain", "LangGraph", "Ollama", "Retrieval-Augmented Generation (RAG)"]
    },
    {
      category: "Databases",
      accent: "#60a5fa",
      items: ["PostgreSQL", "SQLite", "SQLAlchemy"]
    },
    {
      category: "Tools",
      accent: "#f472b6",
      items: ["Git", "Docker", "Linux", "FastAPI", "Kaggle"]
    }
  ]
};
