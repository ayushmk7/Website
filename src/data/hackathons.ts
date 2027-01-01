interface Hackathon {
  event: string;
  previewTitle?: string;
  organizer: string;
  date: string;
  placement?: string;
  project: string;
  description: string;
  tags?: string[];
  prize?: string;
  repo?: string;
  website?: string;
}

// Newest first; the first card sits at the front of the folder.
export const hackathons: Hackathon[] = [
  {
    event: "Meta Closer Together AI Hackathon",
    previewTitle: "Meta Closer Together",
    organizer: "Meta",
    date: "Nov 2026",
    project: "Meetups",
    tags: ["React Native", "Expo", "TypeScript", "FastAPI", "Python", "WebSockets", "Muse API"],
    description:
      "A Facebook feature concept that helps people make friends by starting with a plan. Tell Meta's Muse AI what you want to do, and it forms a group and sets up the time, chat, and directions. Bookings and payments are simulated in the demo.",
    repo: "https://github.com/ayushmk7/Meetups-MetaCloserTogether",
  },
  {
    event: "MHacks 2026",
    organizer: "MHacks, Major League Hacking",
    date: "Oct 2026",
    placement: "Winner, MLH Best Use of Solana + Judged by an LLM",
    project: "NoBadgeActors",
    description:
      "Turned the ESP32-S3 Solana badge into a hardware wallet with custom firmware. The wallet checks payees and requires approval on a screen apps cannot control before it signs.",
    repo: "https://github.com/ayushmk7/NoBadgeActors-MHacks2026",
  },
  {
    event: "HackMIT 2026",
    organizer: "HackMIT",
    date: "Sep 2026",
    project: "Dhyaan",
    tags: ["Arduino", "ESP32-S3", "Python", "FastAPI", "MongoDB", "Expo", "YOLO-World", "Ollama", "Deepgram", "Twilio"],
    description:
      "A wristband that detects falls and phones the grandparent first. If they need help or don't answer, it calls the family. The camera models run on a laptop at home, and no video is saved.",
    repo: "https://github.com/ayushmk7/Dhyaan-HackMIT2026",
  },
  {
    event: "Jaseci Hackathon",
    organizer: "Jaseci, University of Michigan",
    date: "Apr 2026",
    placement: "2nd Place, Agentic AI Track",
    project: "GhostWatch",
    tags: ["Jac", "GitHub", "Security", "Graph Analysis", "Static Analysis"],
    description:
      "Runs security reviews from verified GitHub webhooks, mapping dependencies and flagging changes with a large blast radius.",
    prize: "Cash prize",
    repo: "https://github.com/ayushmk7/GhostWatch-JacHacks",
  },
  {
    event: "Red Bull Kappa Theta Pi Hackathon",
    previewTitle: "Red Bull KTP",
    organizer: "Kappa Theta Pi, University of Michigan",
    date: "Mar 2026",
    placement: "Winner, Education Track",
    project: "ConceptPilot",
    tags: ["FastAPI", "Next.js", "PostgreSQL", "Alembic", "Anthropic API", "NetworkX"],
    description:
      "Turns exam results and a prerequisite graph into a clear view of which concepts students are missing and what instructors should reteach.",
    repo: "https://github.com/ayushmk7/ConceptPilot-RedBullKTP",
  },
  {
    event: "MLH RevolutionUC",
    organizer: "Major League Hacking",
    date: "Mar 2026",
    placement: "Winner, ElevenLabs Track",
    project: "SaveSurance",
    tags: ["React", "FastAPI", "PostgreSQL", "Redis", "Gemini API", "ElevenLabs", "Deepgram", "AI Workflows", "Firebase"],
    description:
      "Breaks medical bills into line items, flags potential savings, drafts editable appeals, and helps patients follow up with a live call assistant.",
    repo: "https://github.com/UAgarwal7/SaveSurance",
    website: "https://savesurance.tech",
  },
  {
    event: "24-Hour AI + Business Hackathon",
    previewTitle: "AI + Business",
    organizer: "Ross School of Business and College of Engineering",
    date: "Feb 2026",
    placement: "Top 5 Finish",
    project: "PreReq",
    tags: ["React", "FastAPI", "PostgreSQL", "OpenAI"],
    description:
      "Uses exam scores and a concept graph to build class heatmaps for instructors and personal study plans for students.",
    repo: "https://github.com/ayushmk7/PreReq-AIBusinessHackathon",
  },
  {
    event: "Anthropic Claude Hackathon",
    previewTitle: "Anthropic Claude",
    organizer: "Anthropic, University of Michigan",
    date: "Nov 2025",
    placement: "Winner, Audited AI Track",
    project: "SiteSense",
    tags: ["Astro", "TypeScript", "Vite", "WebExtension APIs"],
    description:
      "Checks privacy policies, cookie notices, and extension permissions, then surfaces the findings most likely to affect a user's data.",
    repo: "https://github.com/ayushmk7/SiteSense-ClaudeHackathon",
    website: "https://your-site-sense.vercel.app",
  },
];
