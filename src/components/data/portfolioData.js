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
        period: "Aug 2025 - Present",
        points: [
          "Building and shipping features for Grafieks’ AI-powered BI platform across backend, infrastructure, and frontend.",
          "Led development of Notebooks in Grafieks, enabling secure SQL and Python execution with AI-assisted workflows in a sandboxed environment.",
          "Worked on Kubernetes-based architecture, networking, deployment, storage, and runtime isolation for scalable notebook execution.",
          "Designed resilient systems for notebook sessions, reconnection, fault tolerance, and recovery from pod restarts.",
        ],
      },
      {
        title: "Software Engineer Intern",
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
      "A Go-based platform for multi-cloud deployment and infrastructure management. It provides scalable workflows for deploying, operating, and managing applications across multiple cloud providers.",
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
      "A concurrent, sharded in-memory metrics aggregation service built with Go, PostgreSQL, and Go kit. It ingests high-volume events, routes them using hash-based shard keys, aggregates counters and unique users with lock-protected shards, and periodically flushes batched results to PostgreSQL using transactions.",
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
      "A predictive model for Formula 1 driver positions using regression, with extensive exploratory analysis and feature engineering. Ranked 23rd among 76 participants and outperformed 95 of 188 submissions in a Kaggle datathon.",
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
      "A real-time conversational voice AI agent built with LiveKit, Deepgram, Groq, and Cartesia. It handles speech-to-text, LLM responses, text-to-speech, interruption handling, and voice activity detection, while collecting latency and usage metrics for performance analysis.",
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
      "A Go-based CLI tool for bulk image metadata editing. It corrects EXIF timestamps, preserves sequential time shifts, and extracts dates from filenames automatically.",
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
      "A library management platform with REST APIs, borrowing workflows, fine tracking, advanced analytics, PostgreSQL, Prisma, and secure authentication. Deployed on Render.",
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
      "A natural-language interface for conversational database queries. It infers database schemas and automates query generation so people can explore complex data without writing SQL manually.",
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
      "An ML-powered healthcare assistant with disease prediction, medicine availability tracking, and a vernacular AI assistant. Built with Django, Scikit-learn, and WebRTC.",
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
      "A reinforcement-learning experiment that teaches a two-segment robotic arm to stand and balance at 90 degrees inside a simulation environment.",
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
      "A free, open-source Chrome extension that tracks job applications and autofills forms from your saved profile and learned answers. It asks before saving anything, keeps data local in your browser, and optionally syncs two ways with your own Notion database.",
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
  "https://drive.google.com/file/d/1SVRKQ7faTpssqUtPPuctbtkNpoJeEeV9/preview";
