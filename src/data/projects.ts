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
    description: "I mapped public aircraft, earthquake, radiation, and ISS feeds on a live 3D globe. A YAML-driven service makes new sources easy to add. I also fixed a bug that had created 372,000 duplicate rows and batched marker updates so tens of thousands of points stay interactive.",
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
    description: "I built this to find Summer 2027 internships that fit my sponsorship needs. It checks job feeds and ATS APIs, tracks applications after I click Apply, and updates statuses from forwarded recruiter emails. It runs on one EC2 Graviton instance and tracks about 1,460 live listings.",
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
    title: "Virgule",
    description: "A native Mac editor for LaTeX, Markdown, and plain text. Markdown gets a full-width Write mode and a rendered Read view; LaTeX builds a PDF locally beside the source.",
    tags: ["Swift", "SwiftUI", "AppKit", "PDFKit", "LaTeX", "Markdown", "Pandoc"],
    website: "https://virgule.ayushmadhav.com/",
    repo: "https://github.com/ayushmk7/Virgule",
  },
  {
    title: "2D to 3D Image Modelling",
    description: "Reconstructs 3D scenes from photos taken at multiple angles, then renders new viewpoints with NeRF.",
    tags: ["Python", "AI/ML", "Neural Radiance Fields (NeRF)"],
    repo: "https://github.com/ayushmk7/3DModelling.git",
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
