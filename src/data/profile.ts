import resume from './resume.json';

export const profile = {
  name: 'Ayush Madhav Kumar',
  headline: 'CS and Math @ University of Michigan',
  location: 'Ann Arbor, MI',
  availability: 'I am looking for software engineering internships and research collaborations.',
  site: 'https://ayushmadhav.com',
  email: 'contactayushmadhav@gmail.com',
  resumeHref: '/AyushMadhavResume.pdf',
  cvHref: '/AyushMadhavCV.pdf',
  metaDescription:
    'Ayush Madhav Kumar. CS and Math @UMichigan. Systems programming, AI infrastructure, on-device inference, and hackathon wins.',
} as const;

export const social = [
  { key: 'github', label: 'GitHub', handle: 'ayushmk7', href: 'https://github.com/ayushmk7' },
  { key: 'linkedin', label: 'LinkedIn', handle: 'ayushmk', href: 'https://www.linkedin.com/in/ayushmk' },
  { key: 'x', label: 'X', handle: '@ayushmk_007', href: 'https://x.com/ayushmk_007' },
] as const;

// Full lists come from the résumé. The comic page shows the featured skills.
const skills = resume.skills;
const categories = {
  programmingLanguages: {
    label: 'Programming Languages',
    featured: ['C', 'Go', 'Jac', 'Python', 'Rust', 'TypeScript'],
  },
  aiMl: {
    label: 'AI and ML',
    featured: ['LLMs', 'LoRA/QLoRA fine tuning', 'PyTorch', 'Quantization', 'RAG', 'vLLM'],
  },
  compilersGpu: {
    label: 'Compilers and GPU Systems',
    featured: ['CUDA', 'PTX', 'Nsight Systems', 'GPU kernel benchmarking', 'Memory coalescing', 'Data layout optimization'],
  },
  softwareDevelopment: {
    label: 'Software Development',
    featured: ['FastAPI', 'GraphQL', 'Next.js', 'Node.js', 'React', 'WebSockets'],
  },
  databases: {
    label: 'Databases and Data Engineering',
    featured: ['ETL pipelines', 'MongoDB', 'PostgreSQL', 'Redis', 'Vector databases'],
  },
  devOps: {
    label: 'DevOps and Cloud Infrastructure',
    featured: ['AWS Lambda', 'CI/CD pipelines', 'Docker', 'Kubernetes', 'Linux', 'Terraform'],
  },
  cybersecurity: {
    label: 'Cybersecurity',
    featured: ['CTF authoring', 'PCAP forensics', 'Reverse engineering', 'TLS protocol analysis', 'YARA based malware triage'],
  },
  coreCs: {
    label: 'Core Computer Science',
    featured: ['Algorithms', 'Concurrency and Multithreading', 'Data Structures', 'Operating Systems Basics'],
  },
} satisfies Record<keyof typeof skills, { label: string; featured: string[] }>;

export const skillGroups = (Object.keys(skills) as (keyof typeof skills)[]).map((key) => {
  const { label, featured } = categories[key];
  const all = skills[key];
  for (const skill of featured) {
    if (!all.includes(skill)) throw new Error(`Missing "${skill}" in resume.json skills.${key}`);
  }
  return { key, label, featured, all };
});
