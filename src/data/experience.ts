interface Experience {
  company: string;
  previewTitle?: string;
  role: string;
  period: string;
  location?: string;
  kind: "Work" | "Research" | "Leadership" | "Founder";
  badge?: string;
  url?: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    company: "University of Michigan, College of Engineering",
    previewTitle: "UMich College of Engineering",
    role: "Undergraduate Researcher (NSF POSE)",
    period: "May 2026 – Dec 2026",
    location: "Ann Arbor, MI",
    kind: "Research",
    badge: "NSF, $300K",
    url: "https://jaseci.engin.umich.edu/",
    bullets: [
      "Built the benchmark suites for Jac's experimental GPU walker compiler, measuring on an RTX 3090 when its kernels beat serial Jac.",
      "Reordering nodes in memory made the same GPU kernel up to 1.75× faster on 256³ matrix multiplication across three seeds.",
      "Timed the full GPU call in six graph applications. Shared graphs ran up to 94× faster than serial Jac, compared with about 2× when each walker owned its nodes.",
      "Checked every output against independent oracles and traced speedup to visits per node, pointing to Python graph packing as the likely bottleneck.",
      "Also built Marketing Agent Studio, a 55-module Jac agent, and NightShift, which audits the Jac compiler nightly and opens draft PRs.",
    ],
  },
  {
    company: "Jaseci Labs",
    role: "Software Engineering Intern",
    period: "May 2026 – Aug 2026",
    location: "Ann Arbor, MI",
    kind: "Work",
    url: "https://www.jaseci.org/",
    bullets: [
      "Fine-tuned Qwen3-Coder 30B for Jac using Unsloth and 4-bit QLoRA. Its code compiled on 94% of held-out benchmark tasks.",
      "Generated over 300,000 training examples and checked each one with the Jac compiler and unit tests.",
      "Reduced fallback to Python patterns by 82% through four stages of training.",
      "Removed a net 16,000 lines of dead and duplicated code from the Jac compiler repository in eight merged pull requests.",
      "Co-built Jac ML Studio, a local workbench for training models, tracking jobs and comparing evaluation results.",
    ],
  },
  {
    company: "Michigan CLAWS, NASA SUITS Challenge",
    previewTitle: "Michigan CLAWS",
    role: "Artificial Intelligence Lead",
    period: "Aug 2025 – Present",
    location: "Ann Arbor, MI",
    kind: "Leadership",
    url: "https://claws.engin.umich.edu/",
    bullets: [
      "Lead a six-person AI team building navigation, obstacle detection and voice controls for astronauts.",
      "Combined path planning and LiDAR data to reach 96.8% waypoint accuracy in simulated lunar terrain.",
      "Trained the obstacle detection models served in real time. This year's system uses YOLO26n.",
      "Built a speech interface that routes commands to over 50 HoloLens actions in 200 milliseconds.",
      "Co-authored and presented the ACM UIST 2026 poster on GEMINI, the team's augmented reality assistant.",
    ],
  },
  {
    company: "WolvSec, University of Michigan Cybersecurity Club",
    previewTitle: "WolvSec",
    role: "Vice President",
    period: "Aug 2025 – Present",
    location: "Ann Arbor, MI",
    kind: "Leadership",
    bullets: [
      "Joined as a member, became a developer in January 2026 and was elected vice president in March. I lead weekly training and competition preparation.",
      "Represented Michigan in 12 CTFs, with two first-place finishes and 50+ solved challenges across web and API exploitation, reverse engineering, packet forensics, and cryptography.",
      "Wrote 12 challenges for WolvCTF 2026 across binary exploitation, web security, cryptography and forensics.",
      "Prepared player handouts and solutions, tested challenges locally and set up automated health checks for hosted tasks.",
    ],
  },
  {
    company: "Cactus",
    role: "Open Source Contributor",
    period: "Jan 2026 – Dec 2026",
    location: "Remote",
    kind: "Work",
    badge: "YC S25",
    url: "https://cactuscompute.com/",
    bullets: [
      "Submitted a fix for stalled image completions on Metal and CPU. The engine was splitting a 1,043-token prompt into roughly 1,000 chunks instead of nine.",
      "Submitted fixes for two C++ tokenizer bugs that produced literal hex text and misread tokens containing tabs.",
      "Verified the fixes on Apple silicon and documented transcription vocabulary options for Python, Swift, Kotlin and Flutter.",
    ],
  },
  {
    company: "Patch Summer Accelerator",
    role: "Co-Founder, CareTether",
    period: "Jul 2025 – Aug 2025",
    location: "Dublin, Ireland",
    kind: "Founder",
    badge: "2025 cohort",
    url: "https://www.joinpatch.org/",
    bullets: [
      "Built the React Native front end for a senior-care wearable and piloted it with 5+ families during the eight-week accelerator backed by Stripe and OpenAI.",
      "Reached 20,000+ people through social campaigns and pitched NGOs and care homes on distribution.",
    ],
  },
  {
    company: "GIIT Solutions",
    role: "Associate Software Intern",
    period: "Jun 2024 – Jul 2024, Feb 2025",
    location: "Cork, Ireland",
    kind: "Work",
    url: "https://giitsolutions.com/",
    bullets: [
      "Built and maintained GitHub Actions pipelines for deploying cloud services on AWS.",
      "Automated manual release steps with Python and standardized deployments across environments.",
      "Worked with senior engineers to allocate cloud resources and manage costs.",
    ],
  },
];
