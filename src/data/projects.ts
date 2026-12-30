interface Project {
  title: string;
  description: string;
  tags: string[];
  website?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    title: "MK-OSINT",
    description: "I mapped 90+ public feeds, from aircraft and ships to earthquakes and radiation, on a live 3D globe. Each source is one YAML file, and scheduled SQL and LLM analyses look for links between them. I also fixed a bug that had created 372,000 duplicate rows and batched marker updates so tens of thousands of points stay interactive.",
    tags: ["TypeScript", "CesiumJS", "React", "Redux Toolkit", "Material UI", "SQLite", "WebSockets", "OpenAPI", "YAML", "GitHub Actions"],
    repo: "https://github.com/ayushmk7/mk-osint",
  },
  {
    title: "NASA SUITS Challenge",
    description: "I lead the six-person AI team at Michigan CLAWS. Our lunar navigation system reached 96.8% waypoint accuracy in simulation. I also built obstacle detection and voice controls for HoloLens.",
    tags: ["Python", "PyTorch", "A*/JPS", "LiDAR Fusion", "faster-whisper", "WebSockets", "Unity"],
    website: "https://www.nasa.gov/learning-resources/spacesuit-user-interface-technologies-for-students/",
    repo: "https://github.com/ayushmk7/NASA_ML_ModelArchitecture",
  },
  {
    title: "Internship Tracker",
    description: "I built this to find Summer 2027 internships that fit my sponsorship needs. It checks job lists, a newsletter and 41 company careers sites, tracks applications after I click Apply, and updates statuses from forwarded recruiter emails. It runs on one EC2 Graviton instance and tracks about 1,460 live listings.",
    tags: ["Python", "FastAPI", "PostgreSQL", "React", "Vite", "Amazon Bedrock", "AWS EC2", "CloudFormation", "S3", "Docker", "Caddy", "AgentMail"],
  },
  {
    title: "Jac ML Studio",
    description: "Train, test, and chat with Jac coding models locally. The MLX training pipeline and Jac web app live in one codebase.",
    tags: ["Jac", "Python", "MLX", "LoRA", "React", "TypeScript", "Vite", "TailwindCSS", "React Router", "React Hook Form", "Zod", "Recharts"],
    repo: "https://github.com/jaseci-labs/jac_ml_studio",
  },
  {
    title: "ML Reads",
    description: "Every day, this site picks five machine learning papers from arXiv and links to their abstracts and PDFs.",
    tags: ["Next.js", "React", "TypeScript", "arXiv", "fast-xml-parser", "ESLint", "Vitest"],
    website: "https://mlreads.ayushmadhav.com",
    repo: "https://github.com/ayushmk7/MLReads",
  },
  {
    title: "Inferno",
    description: "A Flask service that queues model inference with RabbitMQ and stores results in MongoDB.",
    tags: ["Python", "Flask", "TensorFlow", "PyTorch", "Celery", "Redis", "MongoDB", "Kubernetes"],
    repo: "https://github.com/ayushmk7/Inferno",
  },
  {
    title: "NightShift",
    description: "Each night, NightShift audits a repository, runs deterministic checks, asks Claude to fix small issues, and opens draft PRs under a spend cap.",
    tags: ["Bash", "Jac", "Zig", "Claude Agent SDK", "launchd", "GitHub CLI", "pre-commit", "JSONL"],
    repo: "https://github.com/ayushmk7/NightShift",
  },
  {
    title: "Domain Portfolio Manager",
    description: "I made DNS changes conversational: add domains, apply bulk updates, and check change history through a Cloudflare Workers backend.",
    tags: ["React", "TypeScript", "Vite", "TailwindCSS", "Cloudflare Workers", "Durable Objects", "Workflows", "Workers AI", "PostgreSQL", "Vercel", "Firebase", "Vectorize"],
    website: "https://domain-portfolio-manager-eta.vercel.app",
    repo: "https://github.com/ayushmk7/cf_ai_DomainPortfolioManager",
  },
  {
    title: "Gridlight",
    description: "A browser game where you swing, run, climb, swim and ride through all five boroughs of New York, built from the city's open data. Subways, buses and ferries run, and the city loads around you as you move.",
    tags: ["JavaScript", "three.js", "WebGL 2", "Web Workers", "NYC Open Data"],
    repo: "https://github.com/ayushmk7/Gridlight",
  },
  {
    title: "Virgule",
    description: "A native Mac editor for LaTeX, Markdown, Makefiles, and plain text. Markdown gets a full-width Write mode and a rendered Read view; LaTeX builds a PDF locally beside the source.",
    tags: ["Swift", "SwiftUI", "AppKit", "PDFKit", "LaTeX", "Markdown", "Pandoc"],
    website: "https://virgule.ayushmadhav.com/",
    repo: "https://github.com/ayushmk7/Virgule",
  },
  {
    title: "LibreLean",
    description: "A local reader for Lean 4 proofs. It pairs each step with its source line, the facts it uses and the goals before and after, and flags missing proofs and extra assumptions. The page works offline.",
    tags: ["Lean 4", "TypeScript", "Node.js", "HTML", "CSS"],
    repo: "https://github.com/ayushmk7/LibreLean",
  },
  {
    title: "2D to 3D Image Modelling",
    description: "Reconstructs 3D scenes from photos taken at multiple angles, then renders new viewpoints with NeRF. Views held out of training score 23.16 dB PSNR on the synthetic Lego scene and 22.45 dB on real photos.",
    tags: ["Python", "PyTorch", "Neural Radiance Fields (NeRF)"],
    repo: "https://github.com/ayushmk7/3DModelling.git",
  },
  {
    title: "Apollo EVA Command Classifier",
    description: "I turned 20,000+ lines of astronaut dialogue from seven Apollo missions into a dataset of voice commands, then fine-tuned DistilBERT to recognize six intents with 97.9% macro F1.",
    tags: ["Python", "PyTorch", "HuggingFace Transformers", "scikit-learn"],
    repo: "https://github.com/ayushmk7/NASA_ML_ModelArchitecture",
  },
  {
    title: "Orbit Wars",
    description: "A Kaggle agent, built with a teammate, for a real-time strategy game about conquering planets. I wrote a simulator that matches the official game tick for tick, then a lookahead search that beat our greedy agent in 10 of 16 local games.",
    tags: ["Python", "Kaggle", "Game AI", "Simulation", "Search"],
    repo: "https://github.com/ayushmk7/OrbitWarsKaggle",
  },
  {
    title: "COGnitiveStudy",
    description: "Records lectures and turns them into notes and summaries you can review later.",
    tags: ["Hono", "Next.js", "React", "TypeScript", "Drizzle ORM", "LangChain", "OpenAI"],
    website: "https://cog-nitive.vercel.app",
  },
  {
    title: "CompVis",
    description: "Tracks 468 facial landmarks in real time with MediaPipe and OpenCV.",
    tags: ["Python", "OpenCV", "MediaPipe", "NumPy", "Next.js", "React", "TensorFlow.js"],
    repo: "https://github.com/ayushmk7/FaceDetection",
  },
  {
    title: "Taskpilot",
    description: "A task manager with a Django REST API and React frontend.",
    tags: ["Django", "Python", "React", "TypeScript", "Material-UI", "Socket.io", "React Query"],
    repo: "https://github.com/ayushmk7/TaskPilot",
  },
  {
    title: "SMS_Classifier_Ayush",
    description: "Classifies SMS spam with PyTorch and runs the model in Unity through Sentis.",
    tags: ["Python", "PyTorch", "Pandas", "scikit-learn"],
    repo: "https://github.com/ayushmk7/SMSClassifier",
  },
  {
    title: "CursorBuddy",
    description: "A prototype voice companion for VS Code. It streams your request to an AI agent, then runs the matching editor commands and asks before anything high-risk.",
    tags: ["TypeScript", "Go", "VS Code Extension API", "WebSockets"],
    website: "https://cursorbuddy.vercel.app",
    repo: "https://github.com/ayushmk7/CursorBuddy",
  },
  {
    title: "TV-Reconfig",
    description: "A command-line tool that detects a smart TV, previews the ads and bloat it would remove, and can undo every change. Tested so far against a simulated TV.",
    tags: ["Python", "ADB", "Android TV", "DNS"],
    repo: "https://github.com/ayushmk7/TV-reconfig",
  },
  {
    title: "Instagram-CLI",
    description: "Read Instagram chats in the terminal without getting pulled into stories or reels.",
    tags: ["TypeScript", "React", "Ink", "Node.js"],
    repo: "https://github.com/ayushmk7/CLI_Instagram.git",
  },
  {
    title: "ClassicFocus",
    description: "A Pomodoro timer styled after Macintosh System 6 and 7.",
    tags: ["React", "TypeScript", "Vite", "TailwindCSS", "Zustand"],
    website: "https://classicfocus.vercel.app",
    repo: "https://github.com/ayushmk7/ClassicFocus",
  },
  {
    title: "mkrl",
    description: "An open source URL shortener built with FastAPI and React, designed to scale horizontally.",
    tags: ["FastAPI", "Python", "React", "TypeScript", "Vite", "Radix UI"],
    website: "https://mkrl.vercel.app",
    repo: "https://github.com/ayushmk7/mkrl",
  },
  {
    title: "Photos_Tin",
    description: "A swipe-based photo organizer for React Native and Expo.",
    tags: ["React Native", "Expo"],
    repo: "https://github.com/ayushmk7/Photos_Tin",
  },
  {
    title: "Scrape_for_Sponsor",
    description: "Collects Ann Arbor restaurant leads for CLAWS club sponsorship outreach.",
    tags: ["Python", "AgentQL", "Playwright"],
    repo: "https://github.com/ayushmk7/SponsorScrape",
  },
  {
    title: "Portfolio Website",
    description: "The site you're reading, built with Astro and TypeScript.",
    tags: ["Astro", "TypeScript", "CSS"],
    website: "https://ayushmadhav.com",
    repo: "https://github.com/ayushmk7/Website",
  },
  {
    title: "ScreenCleanLock",
    description: "Locks the keyboard and screen while you clean a monitor. Hold Space to unlock; fullscreen stays in sync even if you press Escape.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    website: "https://screencleanlock.vercel.app",
    repo: "https://github.com/ayushmk7/ScreenCleanLock",
  },
  {
    title: "SessionSwitch",
    description: "A macOS app for switching Claude Code models and effort levels across terminals and IDEs without going back to the command line.",
    tags: ["Swift 6", "SwiftUI", "AppKit", "Carbon", "SwiftPM", "AXBackend", "AppleScript"],
    repo: "https://github.com/ayushmk7/SessionSwitch",
  },
  {
    title: "Marketing Agent Studio",
    description: "Built a content agent for Jaseci under an NSF POSE grant. Nine trend pollers suggest topics, and a human approves every piece before it ships.",
    tags: ["Jac", "Python", "LLMs", "Agentic systems"],
    repo: "https://github.com/jaseci-labs/Jaseci-Marketing-Agent-Studio",
  },
];
