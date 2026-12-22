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
    web3formsKey: "07900c0e-080c-495d-b609-5d6b11284de8",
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
        { label: "Orchestration", value: "Airflow 3.4 · React 19 UI" },
        { label: "Holdout Trial", value: "15 Treat / 15 Control Pins" }
      ],
      previewNote: "Streams 11 isolated connector containers across 13 Kafka KRaft topics into Apache Iceberg 1.12 (SeaweedFS S3) for immutable history, ClickHouse for millisecond OLAP, and PostgreSQL 17 for ad state.",
      highlights: [
        { label: "Connectors & Streams", text: "Weather, civic RSS, Google trends, events, sports, traffic, POIs, POS, WMS, and clickstream fed into Dual PySpark 4.1.4 drivers (spark-bronze + spark-hot-olap)." },
        { label: "ML & Guardrails", text: "Counterfactual LightGBM + SHAP (0–100 Spike Score) with cold_start_prior_v1 (<14d POS), IDLE → BOOST_ACTIVE → COOLDOWN hysteresis, and dark-store capacity breakers." },
        { label: "Serving & Ops", text: "FastAPI /assortment/seven-pillar/* engine, HMAC-SHA256 Meta v27 / Google v26 ad sandbox webhooks, React 19 + Streamlit UIs, and 3-laptop LAN cluster profile." }
      ]
    },
    {
      id: "minirag",
      category: "AI / ML",
      title: "Minirag",
      subtitle: "Structure-aware hybrid RAG with Jina reranking & citation audits.",
      metricBadge: "Hybrid RAG · Live",
      stack: ["FastAPI", "Qdrant", "Jina AI"],
      liveUrl: "https://minirag-sand.vercel.app/",
      repoUrl: "https://github.com/ntirth005/minirag",
      metrics: [
        { label: "Retrieval", value: "512-d Dense + BM25 (RRF)" },
        { label: "Reranker Gate", value: "Jina v3.5 (< 0.25 abstains)" },
        { label: "Deduplication", value: "Jaccard (>0.85) · XML Audit" },
        { label: "Chunking", value: "900 tok target / 1,200 cap" }
      ],
      previewNote: "Full-stack FastAPI + Qdrant Cloud RAG pipeline accepting pasted text or .txt/.md/.pdf uploads with strict citation grounding and automated evaluation suites.",
      highlights: [
        { label: "Hybrid Search", text: "Fuses 512-d dense vectors with BM25 lexical prefetch in Qdrant Cloud via Reciprocal Rank Fusion and Jaccard near-duplicate pruning (>0.85)." },
        { label: "Abstention & Grounding", text: "Gates low-confidence queries at zero LLM cost when Jina v3.5 reranker scores fall below 0.25, and audits inline [n] citations against XML-fenced chunks." },
        { label: "Packaging & Eval", text: "Includes eval/ + tests/ suites, Dockerized FastAPI runtime, uv lockfile, and live deployment on Vercel." }
      ]
    },
    {
      id: "hindi-ner-llm",
      category: "AI / ML",
      title: "Hindi NER (<2B LoRA)",
      subtitle: "Strict JSON Hindi entity extraction with LoRA fine-tuned small LLMs.",
      metricBadge: "0.799 Strict F1",
      stack: ["Python", "LoRA", "Qwen3-1.7B"],
      repoUrl: "https://github.com/ntirth005/hindi-ner-llm",
      metrics: [
        { label: "Qwen3-1.7B F1", value: "0.799 (base 0.359)" },
        { label: "Gemma / SmolLM2", value: "0.770 / 0.737 Strict F1" },
        { label: "JSON Validity", value: "98.1–99.8% (multi-seed)" },
        { label: "Train / Test", value: "30k Naamapadam / 864 held-out" }
      ],
      previewNote: "Frames Hindi PER, ORG, and LOC extraction on ai4bharat/naamapadam (hi) as schema-constrained JSON generation across sub-2B open-weight models.",
      highlights: [
        { label: "Model Benchmarks", text: "LoRA fine-tuning lifted Qwen3-1.7B strict JSON exact-match F1 from 0.359 to 0.799, alongside Gemma (0.770) and SmolLM2 (0.737) baselines." },
        { label: "Schema Reliability", text: "Multi-seed training over 30k samples cut malformed/invalid JSON outputs down to 0.2–1.9% on 864 held-out sentences." },
        { label: "Repo Artifacts", text: "Ships reproducible src/ training/eval scripts, predictions.jsonl outputs, tools/, notebooks/, and unit tests." }
      ]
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
        { label: "Tracked Metrics", value: "Acc · Prec · Rec · AUC" },
        { label: "Serving / Ops", value: "Flask + Prometheus" },
        { label: "Deployment", value: "GitHub Actions → AWS ECR" }
      ],
      previewNote: "Reproducible credit card fraud detection MLOps pipeline with automated DVC stages, hosted MLflow tracking on DagsHub, and containerized cloud CI/CD.",
      highlights: [
        { label: "Experiment & Registry", text: "Logs accuracy, precision, recall, AUC, hyperparameters (C, solver, penalty), and PowerTransformer/model binaries to DagsHub MLflow (my-dvc-pipeline)." },
        { label: "Stage Lifecycle", text: "Promotes registered my_model and power_transformer artifacts across Staging → Production → Archived stages." },
        { label: "Serving & CI/CD", text: "Dynamically loads production models in a Flask API instrumented with Prometheus metrics and deploys Docker images to AWS ECR via GitHub Actions." }
      ]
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
        { label: "Workspaces", value: "Student · Mentor · Admin" },
        { label: "Public Portal", value: "Certificate Verification" }
      ],
      previewNote: "Documentation-first multi-role internship management platform built with Next.js, TypeScript, Prisma, and PostgreSQL, deployed on Vercel.",
      highlights: [
        { label: "Student & Mentor Flow", text: "Students submit GitHub repos, deployment links, and track feedback timelines; Mentors review assigned cohorts with approval/rejection workflows." },
        { label: "Admin & Certificates", text: "Administrators manage users, internship assignments, analytics dashboards, and automated certificate generation." },
        { label: "Public Verification", text: "Includes JWT + certificate secret signing and a public Certificate Verification portal live on Vercel." }
      ]
    },
    {
      id: "auth2prod",
      category: "Platform",
      title: "Auth2Prod",
      subtitle: "Architecture analysis of Sessions, JWT, OAuth2/OIDC, API keys & RBAC.",
      metricBadge: "Arch Reference",
      stack: ["OAuth2 / OIDC", "JWT", "RBAC"],
      repoUrl: "https://github.com/ntirth005/Auth2Prod",
      metrics: [
        { label: "Scope", value: "Sessions · JWT · OAuth2/OIDC" },
        { label: "Access Control", value: "API Keys · Refresh · RBAC" },
        { label: "Focus", value: "Scaling · Security · Failures" },
        { label: "Context", value: "Designed alongside RAG2Prod" }
      ],
      previewNote: "Engineering and architectural study born while designing RAG2Prod—evaluating auth mechanisms by scaling behavior, security assumptions, and failure modes.",
      highlights: [
        { label: "Stateful vs. Stateless", text: "Compares server-side session stores & sticky sessions against stateless JWT claims, signature verification, and revocation complexity." },
        { label: "Token Lifecycle", text: "Analyzes access/refresh token rotation, theft mitigation, API key scoping, and OAuth 2.0 / OIDC delegation flows." },
        { label: "Decision Framework", text: "Documents RBAC trade-offs, token size overhead, and operational cost to justify production architecture choices." }
      ]
    },
    {
      id: "image-forgery-cnn",
      category: "AI / ML",
      title: "Image Forgery Detector",
      subtitle: "Resaved-image difference (NLSS) CNN classifier with PyQt5 GUI.",
      metricBadge: "Keras CNN · PyQt5",
      stack: ["Keras", "Python", "PyQt5"],
      repoUrl: "https://github.com/ntirth005/image-forgery-detection",
      metrics: [
        { label: "Preprocessing", value: "128×128 NLSS Diff (q=90)" },
        { label: "Classifier", value: "Keras CNN (trained_model.h5)" },
        { label: "Output", value: "Forged vs. Authentic + Score" },
        { label: "Desktop UI", value: "PyQt5 Interactive Viewer" }
      ],
      previewNote: "Detects tampered images via JPEG recompression noise differences (NLSS), scored by a trained Keras CNN and surfaced in a PyQt5 desktop app.",
      highlights: [
        { label: "NLSS Pipeline", text: "nlss.py resaves candidate images at JPEG quality 90 and computes 128×128 RGB difference maps (convert_to_nlss_image) to expose compression artifacts." },
        { label: "CNN Inference", text: "prediction.py runs trained_model.h5 (with training curves logged in model_history.json) to output Forged vs. Authentic class probabilities." },
        { label: "Desktop App", text: "ui.py + gui.ui provide an interactive PyQt5 interface for loading images and inspecting forgery confidence scores." }
      ]
    },
    {
      id: "medical-seg-study",
      category: "AI / ML",
      title: "Medical Segmentation Study",
      subtitle: "Empirical segmentation benchmarks across MRI, WBC, nuclei & retinal scans.",
      metricBadge: "4 Kaggle Studies",
      stack: ["Python", "OpenCV", "Notebooks"],
      repoUrl: "https://github.com/ntirth005/Medical-Image-Segmentation-Study",
      metrics: [
        { label: "Studies", value: "Brain MRI · WBC · Nuclei · Vessel" },
        { label: "Methods", value: "Otsu · Sauvola · K-Means · FCM" },
        { label: "Metrics", value: "Dice · Jaccard · Area Comp." },
        { label: "Key Finding", value: "Thresholds struggle on MRI" }
      ],
      previewNote: "Comparative classical computer vision experiments across four Kaggle medical imaging datasets evaluating thresholding, clustering, and watershed segmentation.",
      highlights: [
        { label: "Brain MRI & WBC", text: "Otsu vs. Sauvola showed intensity overlap limits classical MRI tumor thresholding; Fuzzy C-Means yielded smoother WBC nucleus boundaries than K-Means." },
        { label: "Retinal Vessels (DRIVE)", text: "Niblack achieved high sensitivity with noise over-segmentation, while Sauvola produced cleaner Dice scores at moderate sensitivity." },
        { label: "Cell Nuclei (DSB 2018)", text: "Simple thresholding averaged 0.7293 Dice on separated nuclei, while marker-controlled watershed (0.6673) reduced over-segmentation on overlapping cells." }
      ]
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
        { label: "Control Plane", value: "Zero-ADB + Shizuku + AIDL" },
        { label: "Service", value: "com.appmesh.service" }
      ],
      previewNote: "Persistent on-device Android service indexing apps, shortcuts, and hardware capabilities behind an explicit AIDL execution gateway and durable workflow engine.",
      highlights: [
        { label: "Capability Index", text: "Discovers installed apps, deep links, shortcuts, and device hardware capabilities on-device via com.appmesh.service." },
        { label: "Fail-Closed Gateway", text: "Executes agent actions through an explicit AIDL contract and Universal Control Plane using Zero-ADB + Shizuku." },
        { label: "Durable Workflows", text: "Supports multi-step workflow execution on Android 8.0–14 backed by 487 passing JVM tests." }
      ]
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
        { label: "Authority", value: "5-Gate Go / No-Go Engine" },
        { label: "Persistence", value: "Air-Gapped · flights.sqlite" }
      ],
      previewNote: "Air-gapped 3D trajectory authority drafting smooth any-angle paths through city geometry with 3-horizon fusion and deterministic safety gating.",
      highlights: [
        { label: "3-Horizon Fusion", text: "Combines a global macro spine (flights.sqlite), a 10–200 m rolling tactical window, and Jetson reflex handoff." },
        { label: "Any-Angle Drafting", text: "Computes 3–45 km corridors with 30° climb/descent ramps using 3D Lazy Theta* path planning." },
        { label: "5-Gate Authority", text: "Enforces deterministic Go / No-Go validation before committing air-gapped autonomous trajectories." }
      ]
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
        { label: "Routing", value: "Valhalla Bridge + OSM" },
        { label: "Workbench", value: "Express + Vite 2D Console" }
      ],
      previewNote: "Standalone 2D spatial workbench wrapping the compiled Rust locationd engine (axum, h3o, rusqlite) over Saiy's Unix domain socket protocols.",
      highlights: [
        { label: "Rust Spatial Daemon", text: "Runs locationd over location.sock, agent.sock, and board.sock with an embedded TypeScript UDS fallback." },
        { label: "Constraint Routing", text: "Handles exact via_roads pass-through, ephemeral avoid_places, relative stop ordering, and round-trip loops via valhalla_bridge." },
        { label: "2D Testbench UI", text: "React + Leaflet console with drop-pin live OSM sync, telemetry simulation, memory watches, and Gemini agent chat." }
      ]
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
        { label: "Scope", value: "Inspect · Query · Consolidate" },
        { label: "Target", value: "Saiy OS Memory Subsystem" }
      ],
      previewNote: "Full-stack developer console built for browsing, querying, consolidating, and verifying cognitive memory states inside the Saiy OS subsystem.",
      highlights: [
        { label: "State Inspection", text: "Provides an interactive UI to browse stored memory entries and inspect subsystem state transitions." },
        { label: "Query & Consolidation", text: "Supports targeted memory queries, consolidation workflows, and verification checks across runs." },
        { label: "TS Architecture", text: "Built with React 19, Tailwind, and Vite on the client backed by an Express 5 + tsx TypeScript server." }
      ]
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
        { label: "AP Dashboard", value: "192.168.4.1 (Browser UI)" },
        { label: "Dependencies", value: "Zero External Libraries" }
      ],
      previewNote: "Input-only hardware bridge running on Seeed XIAO ESP32-S3 (forked from 4SWED/esp32-wifi-touchpad) with zero external library dependencies.",
      highlights: [
        { label: "Composite USB HID", text: "Emulates native USB keyboard and mouse input on the host without target-side agent software." },
        { label: "Multi-Transport Control", text: "Accepts commands via the 192.168.4.1 AP browser dashboard, WebSocket/HTTP, TCP JSON (:3333), BLE, and pb_client.py CLI." },
        { label: "SSH Handoff", text: "Includes optional one-time SSH setup for reading direct terminal output alongside input-only HID control." }
      ]
    }
  ],

  skills: [
    {
      category: "Languages",
      accent: "#38bdf8",
      items: ["Python", "Rust", "TypeScript", "SQL", "Kotlin", "C++"]
    },
    {
      category: "AI & Agents",
      accent: "#34d399",
      items: ["PyTorch", "Hugging Face", "Hybrid RAG", "Jina AI", "Gemini", "Keras"]
    },
    {
      category: "Data & Streaming",
      accent: "#a78bfa",
      items: ["Kafka", "PySpark", "ClickHouse", "Iceberg", "Airflow", "LightGBM"]
    },
    {
      category: "Databases & Vector",
      accent: "#60a5fa",
      items: ["PostgreSQL", "Qdrant", "SQLite", "Prisma"]
    },
    {
      category: "Web & Serving",
      accent: "#fb923c",
      items: ["FastAPI", "Next.js", "React", "Flask"]
    },
    {
      category: "MLOps & Infra",
      accent: "#f472b6",
      items: ["Docker", "MLflow", "DVC", "GitHub Actions"]
    },
    {
      category: "Coding Agents",
      accent: "#2dd4bf",
      fullWidth: true,
      items: ["Claude Code", "Codex", "Antigravity", "Antigravity CLI", "OpenCode", "Zed"]
    }
  ]
};
