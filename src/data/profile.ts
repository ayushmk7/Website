import resume from './resume.json';

export const profile = {
  name: 'Ayush Madhav Kumar',
  headline: 'Computer Science and Math @ University of Michigan',
  location: 'Ann Arbor, MI',
  availability: 'I’m looking for software engineering and machine learning internships, as well as research opportunities',
  site: 'https://ayushmadhav.com',
  email: 'contactayushmadhav@gmail.com',
  resumeHref: '/AyushMadhavResume.pdf',
  cvHref: '/AyushMadhavCV.pdf',
  metaDescription:
    'Ayush Madhav Kumar, a full-stack developer studying computer science and math at the University of Michigan, interested in machine learning, cybersecurity, and AI security',
} as const;

export const social = [
  { key: 'github', label: 'GitHub', handle: 'ayushmk7', href: 'https://github.com/ayushmk7' },
  { key: 'linkedin', label: 'LinkedIn', handle: 'ayushmk', href: 'https://www.linkedin.com/in/ayushmk' },
  { key: 'x', label: 'X', handle: '@ayushmk_007', href: 'https://x.com/ayushmk_007' },
  { key: 'scholar', label: 'Google Scholar', handle: profile.name, href: 'https://scholar.google.com/citations?user=sBq0JxIAAAAJ&hl=en' },
  { key: 'orcid', label: 'ORCID', handle: '0009-0005-1117-7033', href: 'https://orcid.org/0009-0005-1117-7033' },
] as const;

const skillLabels = {
  aiMl: 'AI and ML',
  cybersecurity: 'Cybersecurity',
  programmingLanguages: 'Programming Languages',
  softwareDevelopment: 'Software Development',
  databases: 'Databases and Data Engineering',
  devOps: 'DevOps and Cloud Infrastructure',
  coreCs: 'Core Computer Science',
  compilersGpu: 'Compilers and GPU Systems',
} satisfies Record<keyof typeof resume.skills, string>;

export const skillGroups = (Object.keys(skillLabels) as (keyof typeof skillLabels)[]).map((key) => ({
  label: skillLabels[key],
  previewTitle: key === 'databases' ? 'Databases' : undefined,
  all: resume.skills[key],
}));
