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

  coreProjects: [
    {
      id: "geosurge",
      category: "Data Systems",
      title: "GeoSurge",
      subtitle: "Hyper-local quick-commerce demand forecasting & ad-trigger engine.",
      metricBadge: "Kafka · Iceberg · LGBM",
      stack: ["Kafka 4.4", "PySpark", "ClickHouse"],
      repoUrl: "https://github.com/ntirth005/geosurge-demand-ad-engine",
      metrics: [
        { label: "Lakehouse / OLAP", value: "Iceberg 1.12 + ClickHouse" },
        { label: "Scoring", value: "LightGBM + SHAP (0–100)" },
        { label: "Holdout Trial", value: "15 Treat / 15 Control Pins" }
      ],
      previewNote: "Streams 11 isolated connector containers across 13 Kafka KRaft topics into Apache Iceberg and ClickHouse. Applies counterfactual LightGBM + SHAP scoring with a hysteresis state machine (IDLE → BOOST_ACTIVE → COOLDOWN), dark-store capacity circuit breakers, and HMAC-SHA256 FastAPI webhooks."
    },
    {
      id: "minirag",
      category: "Data Systems",
      title: "Minirag",
      subtitle: "Structure-aware hybrid RAG with Jina reranking & citation audits.",
      metricBadge: "Hybrid RAG · Live",
      stack: ["FastAPI", "Qdrant", "Jina AI"],
      liveUrl: "https://minirag-sand.vercel.app/",
      repoUrl: "https://github.com/ntirth005/minirag",
      metrics: [
        { label: "Retrieval", value: "512-d Dense + BM25 (RRF)" },
        { label: "Reranker Gate", value: "Jina v3.5 (< 0.25 abstains)" },
        { label: "Chunking", value: "900 tok target / 1,200 cap" }
      ],
      previewNote: "Accepts pasted text or .txt/.md/.pdf uploads, fuses dense and BM25 prefetch results in Qdrant Cloud with Jaccard deduplication (>0.85), gates low-confidence queries at zero LLM cost, and audits every inline [n] citation against XML-fenced source chunks."
    },
    {
      id: "hindi-ner-llm",
      category: "MLOps / Infra",
      title: "Hindi NER (<2B LoRA)",
      subtitle: "Strict JSON Hindi entity extraction with LoRA fine-tuned small LLMs.",
      metricBadge: "0.799 Strict F1",
      stack: ["Python", "LoRA", "Qwen3-1.7B"],
      repoUrl: "https://github.com/ntirth005/hindi-ner-llm",
      metrics: [
        { label: "Qwen3-1.7B F1", value: "0.799 (base 0.359)" },
        { label: "Gemma / SmolLM2", value: "0.770 / 0.737 Strict F1" },
        { label: "Train / Test", value: "30k Naamapadam / 864 held-out" }
      ],
      previewNote: "Frames PER, ORG, and LOC extraction on ai4bharat/naamapadam (hi) as schema-constrained JSON output using sub-2B open models. LoRA tuning lifted strict JSON exact-match F1 from 0.359 to 0.799 across multi-seed runs and cut invalid JSON outputs to 0.2–1.9%."
    },
    {
      id: "capstone-fraud-mlops",
      category: "MLOps / Infra",
      title: "Fraud Detection MLOps",
      subtitle: "End-to-end credit card fraud pipeline with DVC, MLflow & AWS ECR.",
      metricBadge: "DVC · MLflow · ECR",
      stack: ["DVC", "MLflow", "Flask"],
      repoUrl: "https://github.com/ntirth005/capstone-Project",
      metrics: [
        { label: "Versioning", value: "DVC + DagsHub Registry" },
        { label: "Serving / Ops", value: "Flask + Prometheus" },
        { label: "Deployment", value: "GitHub Actions → AWS ECR" }
      ],
      previewNote: "Reproducible end-to-end MLOps pipeline featuring automated DVC stage tracking, hosted MLflow experiment tracking and production model registry on DagsHub, dynamic Flask inference serving, Prometheus telemetry, and Docker CI/CD to AWS ECR."
    },
    {
      id: "internflow",
      category: "Platform",
      title: "InternFlow",
      subtitle: "Full-stack internship workflow, review & certificate portal.",
      metricBadge: "Next.js · Prisma · Live",
      stack: ["Next.js", "TS", "Prisma"],
      liveUrl: "https://internflow-sepia.vercel.app",
      repoUrl: "https://github.com/ntirth005/internflow",
      metrics: [
        { label: "Stack", value: "Next.js + Tailwind + TS" },
        { label: "Database", value: "Prisma ORM + PostgreSQL" },
        { label: "Workspaces", value: "Student · Mentor · Admin" }
      ],
      previewNote: "Multi-role platform supporting Student progress & deployment submissions, Mentor reviews and approval workflows, Admin cohort analytics and certificate issuance, plus a public certificate verification portal on Vercel."
    },
    {
      id: "auth2prod",
      category: "Platform",
      title: "Auth2Prod",
      subtitle: "Architecture analysis of Sessions, JWT, OAuth2/OIDC, API keys & RBAC.",
      metricBadge: "Arch Reference",
      stack: ["OAuth2 / OIDC", "JWT", "RBAC"],
      repoUrl: "https://github.com/ntirth005/Auth2Prod"
    },
    {
      id: "image-forgery-cnn",
      category: "MLOps / Infra",
      title: "Image Forgery Detector",
      subtitle: "Resaved-image difference (NLSS) CNN classifier with PyQt5 GUI.",
      metricBadge: "Keras CNN · PyQt5",
      stack: ["Keras", "Python", "PyQt5"],
      repoUrl: "https://github.com/ntirth005/image-forgery-detection",
      metrics: [
        { label: "Preprocessing", value: "128×128 NLSS Diff (q=90)" },
        { label: "Classifier", value: "Keras CNN (trained_model.h5)" },
        { label: "Desktop UI", value: "PyQt5 Interactive Viewer" }
      ],
      previewNote: "Converts suspect images into 128×128 RGB noise/recompression difference maps (convert_to_nlss_image at quality 90), scores Forged vs. Authentic probabilities with a trained Keras CNN, and surfaces confidence scores in a PyQt5 desktop app."
    },
    {
      id: "medical-seg-study",
      category: "MLOps / Infra",
      title: "Medical Segmentation Study",
      subtitle: "Empirical segmentation benchmarks across MRI, WBC, nuclei & retinal scans.",
      metricBadge: "4 Kaggle Studies",
      stack: ["Python", "OpenCV", "Notebooks"],
      repoUrl: "https://github.com/ntirth005/Medical-Image-Segmentation-Study",
      metrics: [
        { label: "Studies", value: "Brain MRI · WBC · Nuclei · Vessel" },
        { label: "Methods", value: "Otsu · Sauvola · K-Means · FCM" },
        { label: "Metrics", value: "Dice · Jaccard · Area Comp." }
      ],
      previewNote: "Comparative classical computer vision experiments across four medical datasets: Brain MRI thresholding (Otsu vs. Sauvola with Dice/Jaccard analysis), WBC nucleus clustering (K-Means vs. Fuzzy C-Means), Cell Nuclei separation, and Retinal Vessel extraction."
    }
  ],

  vibeProjects: [
    {
      id: "appmesh",
      title: "AppMesh",
      durationTag: "v0.3.0 · Android",
      description: "Android capability discovery, fail-closed AIDL execution gateway & durable workflows for LLM agents.",
      stack: ["Kotlin", "AIDL", "Workflows"],
      liveUrl: "https://ntirth005.github.io/appmesh/",
      isPrivate: true,
      metrics: [
        { label: "Target / Min SDK", value: "Android 14 / 8.0" },
        { label: "Test Suite", value: "487 JVM Tests Passing" },
        { label: "Control Plane", value: "Zero-ADB + Shizuku + AIDL" }
      ],
      previewNote: "Persistent on-device service (com.appmesh.service) indexing apps, shortcuts, and hardware capabilities behind an explicit AIDL execution gateway, Universal Control Plane, and durable workflow engine."
    },
    {
      id: "aerogrid",
      title: "AeroGrid 3D",
      durationTag: "Offline 3D · Rust",
      description: "Offline-first 3D precision path-drafting engine & 5-gate mission authority for air-gapped autonomy.",
      stack: ["Rust", "3D Lazy Theta*", "SQLite"],
      isPrivate: true,
      metrics: [
        { label: "Corridors", value: "3–45 km · 30° Ramps" },
        { label: "Planning", value: "3D Lazy Theta* + Rolling" },
        { label: "Authority", value: "5-Gate Go / No-Go Engine" }
      ],
      previewNote: "Air-gapped 3D trajectory authority drafting smooth any-angle paths through city geometry with 3-horizon fusion: global macro spine (flights.sqlite), 10–200 m tactical window, and Jetson reflex handoff."
    },
    {
      id: "location-agent",
      title: "agent.location",
      durationTag: "Rust · Maps",
      description: "Compiled Rust spatial daemon (locationd) & 2D spatial workbench over Unix domain sockets.",
      stack: ["Rust", "TypeScript", "React"],
      isPrivate: true,
      metrics: [
        { label: "Daemon", value: "locationd (/crates/location)" },
        { label: "IPC Sockets", value: "location · agent · board" },
        { label: "Workbench", value: "Express + Vite 2D Console" }
      ],
      previewNote: "Standalone 2D spatial debugging workbench wrapping the Rust locationd engine over Saiy's Unix domain socket protocols, with named-road pass-through (via_roads) and routing regression prompts."
    },
    {
      id: "saiy-memory",
      title: "agent.memory",
      durationTag: "Cognitive · TS",
      description: "Interactive developer console for inspecting, querying & verifying the Saiy OS cognitive memory subsystem.",
      stack: ["React 19", "TypeScript", "Express 5"],
      isPrivate: true,
      metrics: [
        { label: "Backend", value: "Express 5 + tsx Server" },
        { label: "Frontend", value: "React 19 + Tailwind + Vite" },
        { label: "Scope", value: "Inspect · Query · Consolidate" }
      ],
      previewNote: "Developer console for browsing, querying, consolidating, and verifying cognitive memory states inside the Saiy OS subsystem."
    },
    {
      id: "phantombridge",
      title: "PhantomBridge",
      durationTag: "ESP32-S3 · HID",
      description: "Wi-Fi + BLE USB keyboard/mouse bridge on XIAO ESP32-S3 with browser dashboard & native SSH handoff.",
      stack: ["C++", "ESP32-S3 HID", "Python CLI"],
      repoUrl: "https://github.com/ntirth005/phantombridge",
      metrics: [
        { label: "Transport", value: "WS/HTTP · TCP :3333 · BLE" },
        { label: "Target Interface", value: "USB Composite HID" },
        { label: "Dependencies", value: "Zero External Libraries" }
      ],
      previewNote: "Input-only hardware bridge running on Seeed XIAO ESP32-S3 (forked from 4SWED/esp32-wifi-touchpad) exposing an AP dashboard at 192.168.4.1, TCP JSON socket on port 3333, pb_client.py CLI, and optional one-time SSH setup for direct terminal output."
    }
  ],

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
