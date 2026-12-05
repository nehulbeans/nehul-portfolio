export const experience = [
  {
    company: "Grafieks",
    link: "https://www.grafieks.com/",
    logo: "/company-logo/grafieks-logo.png",
    period: "Feb 2025 - Nov 2026",
    roles: [
      {
        title: "Software Engineer",
        type: "Part-time",
        period: "Aug 2025 - Nov 2026",
        points: [
          "Building and shipping features for Grafieks’ AI-powered BI platform across backend, infrastructure, and frontend.",
          "Led development of Notebooks in Grafieks, enabling secure SQL and Python execution with AI-assisted workflows in a sandboxed environment.",
          "Worked on Kubernetes-based architecture, networking, deployment, storage, and runtime isolation for scalable notebook execution.",
          "Designed resilient systems for notebook sessions, reconnection, fault tolerance, and recovery from pod restarts.",
        ],
      },
      {
        title: "SDE Intern",
        type: "Internship",
        period: "Feb 2025 - Jul 2025",
        points: [
          "Contributed to features including calculated fields, pivot tables, AI-powered BI workflows, and platform performance improvements.",
        ],
      },
    ],
  },
  {
    company: "Upsurge Labs",
    link: "https://upsurge.io",
    logo: "/company-logo/upsurge-logo.png",
    period: "Aug 2024 - Nov 2024",
    roles: [
      {
        title: "ML & Backend Intern",
        type: "Internship",
        period: "Aug 2024 - Nov 2024",
        points: [
          "Worked on Cosmo, a web-navigation AI agent project, from development to production, integrating ML models and data pipelines.",
          "Built API-integration and database microservice blocks for LemmeBuild, a low-code PaaS platform.",
          "Developed an RL model for a robotic-arm balance-control system as a curiosity project.",
        ],
      },
    ],
  },
];

export const projectIconNames = {
  image: "file-image",
  formula: "chart-no-axes-combined",
  library: "library-big",
  database: "database-zap",
  health: "heart-pulse",
  robotics: "bot",
  appliquill: "clipboard-check",
  multicloud: "cloud-cog",
  metrics: "gauge",
  voice: "audio-lines",
};

export const projects = [
  {
    title: "MultiCloud PaaS Platform",
    description:
      "Go platform to deploy, operate and manage apps across multiple cloud providers from one place.",
    image: "/project-logo/multicloud-paas-platform.png",
    link: "https://github.com/nehulbeans/multicloud-paas-platform",
    icon: projectIconNames.multicloud,
    type: "Cloud / Go",
    accent: "coral",
    cta: "explore the platform",
  },
  {
    title: "ShardMetrics",
    description:
      "Go service that shards high-volume events by hash, aggregates in memory, and batch-flushes to PostgreSQL.",
    image: "/project-logo/shardmetrics.png",
    link: "https://github.com/nehulbeans/inMemoryAggregation",
    icon: projectIconNames.metrics,
    type: "Backend / Go",
    accent: "coral",
    cta: "explore the aggregator",
  },
  {
    title: "F1nalyze",
    description:
      "Regression model that predicts F1 driver positions. Ranked 23rd of 76 in a Kaggle datathon.",
    image: "project-logo/f1.jpg",
    link: "https://github.com/nehulbeans/F1nalyze",
    icon: projectIconNames.formula,
    type: "ML / Python",
    accent: "chartreuse",
    cta: "predict the podium",
  },
  {
    title: "Realtime Voice Agent",
    description:
      "Real-time voice AI agent on LiveKit, Deepgram, Groq and Cartesia, with interruption handling and latency metrics.",
    image: "/project-logo/voice-agent.png",
    link: "https://github.com/nehulbeans/voice-agent",
    icon: projectIconNames.voice,
    type: "AI / Realtime",
    accent: "chartreuse",
    cta: "talk to the agent",
  },
  {
    title: "Image Metadata Editor",
    description:
      "Go CLI that bulk-fixes EXIF timestamps, keeps the time gaps between photos, and reads dates from filenames.",
    image: "project-logo/metadata-editor.png",
    link: "https://github.com/nehulbeans/metadata-editor",
    icon: projectIconNames.image,
    type: "CLI / Go",
    accent: "coral",
    cta: "inspect the metadata",
  },
  {
    title: "Adv. Library Management System",
    description:
      "Library API with borrowing workflows, fine tracking and analytics. PostgreSQL, Prisma, secure auth.",
    image: "project-logo/adv-lib.webp",
    link: "https://github.com/nehulbeans/adv-library-ms",
    icon: projectIconNames.library,
    type: "API / PostgreSQL",
    accent: "coral",
    cta: "open the library",
  },
  {
    title: "BabelFish.DB",
    description:
      "Ask your database questions in plain English. It infers the schema and writes the queries for you.",
    image: "project-logo/babelfish.jpg",
    link: "https://babelfish-db.vercel.app",
    icon: projectIconNames.database,
    type: "AI / Databases",
    accent: "chartreuse",
    cta: "talk to the database",
  },
  {
    title: "MediMate",
    description:
      "ML healthcare assistant with disease prediction, medicine availability and a vernacular AI helper. Django, scikit-learn.",
    image: "project-logo/medimate.webp",
    link: "https://github.com/nehulbeans/medimate",
    icon: projectIconNames.health,
    type: "ML / Django",
    accent: "coral",
    cta: "meet MediMate",
  },
  {
    title: "Robotic Arm RL",
    description:
      "Reinforcement learning teaches a two-segment robotic arm to stand and balance at 90° in simulation.",
    image: "project-logo/rob.jpg",
    link: "https://github.com/nehulbeans/roboticArmRL",
    icon: projectIconNames.robotics,
    type: "RL / Simulation",
    accent: "chartreuse",
    cta: "watch it balance",
  },
  {
    title: "Appliquill",
    description:
      "Open-source Chrome extension that tracks job applications and autofills forms. Local-first, with optional Notion sync.",
    image: "/project-logo/appliquill.png",
    link: "https://appliquill.nehuls.space",
    icon: projectIconNames.appliquill,
    type: "Extension / JavaScript",
    accent: "chartreuse",
    cta: "track your applications",
  },
];

export const skills = [
  {
    name: "GoLang",
    icon: "🐹",
    description:
      "Concurrency so easy, even a gopher can do it! Fast, clean, and built for scale.",
    logo: "/skill-logo/gopher-logo.png",
  },
  {
    name: "Kubernetes & Docker",
    icon: "⎈",
    description:
      "Orchestrating containerized fleets, setting up TLS registries, and managing multi-node clusters.",
    logo: "/skill-logo/kubernetes-logo.svg",
  },
  {
    name: "Python",
    icon: "🐍",
    description:
      "Powering ML workflows, data pipelines, and intelligent backends.",
    logo: "/skill-logo/python-logo.png",
  },
  {
    name: "AWS & Cloud",
    icon: "☁️",
    description:
      "Architecting scalable cloud infrastructure, EC2, S3, and serverless deployments.",
    logo: "/skill-logo/aws-logo.png",
  },
  {
    name: "Machine Learning",
    icon: "🧠",
    description:
      "Scikit-learn, LangChain, TensorFlow & PyTorch. Turning raw data into predictive intelligence.",
    logo: "/skill-logo/tf-logo.png",
  },
  {
    name: "Django & FastAPI",
    icon: "dj",
    description:
      "Building robust, lightning-fast REST APIs and backend microservices.",
    logo: "/skill-logo/django-logo.png",
  },
  {
    name: "JavaScript/TypeScript",
    icon: "JS",
    description:
      "Full-stack agility from Express and Node.js to React and Next.js.",
    logo: "/skill-logo/js-logo.svg",
  },
  {
    name: "PostgreSQL & Prisma",
    icon: "🗄️",
    description:
      "Designing reliable database schemas, ORM integrations, and complex query optimizations.",
    logo: "/skill-logo/postgres-logo.png",
  },
];

export const skillTags = [
  "GoLang",
  "Cloud & DevOps",
  "Kubernetes",
  "Machine Learning",
  "Data Pipelines",
  "Backend Architecture",
];

export const research = [
  {
    title:
      "Hybrid Quantum-Classical Learning Architectures for 6G/7G Edge Intelligence",
    role: "Book Chapter Co-author",
    link: "https://link.springer.com/chapter/10.1007/978-981-95-1683-4_14",
    publisher: "Springer",
    date: "Jan 2026",
  },
  {
    title:
      "Quantum Convolutional Neural Networks for Intelligent Spectrum Management in 6G/7G",
    role: "Book Chapter Co-author",
    link: "https://link.springer.com/chapter/10.1007/978-981-95-1683-4_15",
    publisher: "Springer",
    date: "Jan 2026",
  },
];

export const awards = [
  {
    title: "First Prize Winner - Jugaad Hacks",
    description:
      "Led team to victory by building an AI-powered spoken language tool for immersive language learning and practicing.",
    date: "Feb 2024",
    certificate: "/certificate/jugaad_hacks.jpg",
  },
  {
    title: "Runner-Up - Data-Vizard Hackathon",
    description:
      "Awarded 2nd place among 40+ teams for data-driven insights and exceptional visualization techniques.",
    date: "Mar 2024",
    certificate: "/certificate/data_vizard.jpg",
  },
  {
    title: "Top 5%ile - Adobe GenSolve Hackathon",
    description:
      "Recognized for innovative problem-solving and successfully clearing Round 1.",
    date: "Aug 2024",
    certificate: "/certificate/adobe_gensolve_r1.jpg",
  },
];

export const instaPosts = [
  "https://www.instagram.com/p/C6mVrpRSTgI",
  "https://www.instagram.com/p/DWwGuPymG68",
  "https://www.instagram.com/p/C0rTTzOvLge",
  "https://www.instagram.com/p/C-QLVRsPABH",
  "https://www.instagram.com/p/Cygda02vhuw",
];

export const resumeUrl =
  "https://drive.google.com/file/d/1Coc_HaxUYiiNCw3R9jJnA42iYY-6bz2K/preview";
