export type ProjectCategory = 'all' | 'ai-data' | 'systems-iot' | 'java';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  statusNote: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillItem {
  index: string;
  name: string;
  level: 'Intermediate' | 'Basic' | 'Academic Focus';
  strengthSteps: number; // Out of 4, strictly visual rhythm reflecting honest level
  description: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  focus: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Abilesh T',
  shortMark: 'AT',
  role: 'B.Tech Artificial Intelligence & Data Science Student',
  aspiration: 'Aspiring Software Developer',
  college: 'V.S.B College of Engineering Technical Campus',
  location: 'Coimbatore, Tamil Nadu',
  degree: 'Bachelor of Technology (B.Tech)',
  department: 'Artificial Intelligence and Data Science',
  cgpa: '8.64',
  cgpaScale: '10.0',
  /**
   * Placeholder contact email — replace this single value when ready to publish
   * your preferred public email address.
   */
  email: 'contact@example.com',
  emailIsPlaceholder: true,
  /**
   * Resume placeholder — drop your final PDF into /public/Abilesh_T_Resume.pdf
   * and set resumePdfAvailable to true.
   */
  resumePdfPath: '/Abilesh_T_Resume.pdf',
  resumePdfAvailable: false,
  githubUrl: 'https://github.com/abilesh8267',
  githubHandle: 'github.com/abilesh8267',
  linkedinUrl: 'https://www.linkedin.com/in/abilesh-t-a68a86349',
  linkedinHandle: 'linkedin.com/in/abilesh-t-a68a86349',
  heroImage: '/src/assets/images/hero_editorial_abstract_1798525065001.jpg',
  heroImageAlt:
    'Minimalist alabaster arches, translucent lavender glass slabs, and a deep plum stone cylinder arranged in studio daylight',
  aboutParagraphs: [
    'I am Abilesh T, a B.Tech Artificial Intelligence and Data Science student at V.S.B College of Engineering Technical Campus, Coimbatore, maintaining a CGPA of 8.64.',
    'My work brings together structured software fundamentals and applied intelligence — exploring how computer vision, natural language processing, clustering, and disciplined application engineering can address practical civic, industrial, and everyday problems.',
    'Whether building an academic Java system, experimenting with multimodal AI concepts in CivicSense, or presenting an industrial monitoring dashboard like ConsensusIoT, I value clarity, reliability, and honest continuous learning.'
  ],
};

export const HERO_FACTS = [
  { label: 'Academic Standing', value: '8.64', unit: 'CGPA' },
  { label: 'Degree Program', value: 'B.Tech', unit: 'AI & Data Science' },
  { label: 'Documented Projects', value: '04', unit: 'Applied Builds' },
  { label: 'National Hackathon', value: 'SIH 2026', unit: 'Participant' },
];

export const SKILLS: SkillItem[] = [
  {
    index: '01',
    name: 'Python',
    level: 'Intermediate',
    strengthSteps: 3,
    description:
      'Primary language for scripting, problem solving, data exploration, and building AI and data science prototypes.',
  },
  {
    index: '02',
    name: 'Java',
    level: 'Basic',
    strengthSteps: 2,
    description:
      'Foundational object-oriented programming applied in structured console and desktop-style projects such as the Java Banking Management System.',
  },
  {
    index: '03',
    name: 'HTML',
    level: 'Basic',
    strengthSteps: 2,
    description:
      'Semantic page structure and foundational web markup for building clean, accessible web interfaces.',
  },
  {
    index: '04',
    name: 'Artificial Intelligence',
    level: 'Academic Focus',
    strengthSteps: 3,
    description:
      'Coursework and project exploration covering computer vision, NLP, duplicate detection, and explainable AI concepts.',
  },
  {
    index: '05',
    name: 'Data Science',
    level: 'Academic Focus',
    strengthSteps: 3,
    description:
      'Foundations in data preparation, pattern discovery, spatial clustering techniques such as DBSCAN, and predictive analytics.',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'systems-iot', label: 'IoT & Security' },
  { id: 'java', label: 'Java' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'civicsense',
    index: '01',
    title: 'CivicSense',
    category: 'ai-data',
    categoryLabel: 'AI & Data Science',
    summary:
      'Multimodal AI-based intelligent civic issue detection, classification, severity assessment, and predictive analytics system.',
    description:
      'CivicSense explores how multimodal artificial intelligence can turn unstructured civic reports into structured, actionable insights. By combining visual analysis with text understanding, the system is designed to detect and classify civic issues, spot duplicate submissions, cluster recurring reports geographically with DBSCAN, estimate issue severity, and present transparent reasoning through explainable AI concepts.',
    highlights: [
      'Multimodal detection combining computer vision and natural language processing.',
      'Duplicate report identification and DBSCAN-based spatial clustering.',
      'Severity assessment and predictive analytics framed with explainable AI.',
    ],
    technologies: ['Computer Vision', 'NLP', 'Duplicate Detection', 'DBSCAN', 'Explainable AI'],
    image: '/src/assets/images/project_civicsense_1798525065873.jpg',
    imageAlt:
      'Architectural scale model of white miniature urban blocks with translucent lavender cluster zones and violet contour lines',
    statusNote: 'Multimodal AI System Concept',
    featured: true,
  },
  {
    id: 'consensus-iot',
    index: '02',
    title: 'ConsensusIoT',
    category: 'systems-iot',
    categoryLabel: 'Industrial IoT',
    summary:
      'Industrial IoT anomaly monitoring and consensus verification dashboard deployed live on the web.',
    description:
      'ConsensusIoT is a live web dashboard focused on industrial IoT anomaly monitoring and consensus verification. The interface organizes sensor observation and verification workflows so unusual readings and consensus states can be reviewed clearly.',
    highlights: [
      'Dedicated to industrial IoT anomaly monitoring workflows.',
      'Highlights consensus verification across connected observations.',
      'Publicly deployed and accessible via Vercel.',
    ],
    technologies: ['Industrial IoT', 'Anomaly Monitoring', 'Consensus Verification', 'Web Dashboard'],
    image: '/src/assets/images/project_consensus_iot_1798525065793.jpg',
    imageAlt:
      'Five matte off-white cylindrical sensor nodes linked with satin filaments and deep violet junction rings on a white backdrop',
    statusNote: 'Live Deployment Available',
    liveUrl: 'https://consensus-iot-2.vercel.app/',
    featured: true,
  },
  {
    id: 'java-banking',
    index: '03',
    title: 'Java Banking Management System',
    category: 'java',
    categoryLabel: 'Java Software',
    summary:
      'Completed Java banking management application implementing structured account and transaction logic.',
    description:
      'A completed Java project applying object-oriented programming principles to model core banking management operations. Source code is hosted publicly on GitHub for review and learning.',
    highlights: [
      'Completed end-to-end Java implementation.',
      'Built to strengthen foundational Java programming and logic flow.',
      'Public source repository hosted on GitHub.',
    ],
    technologies: ['Java', 'Object-Oriented Programming', 'Banking Logic'],
    image: '/src/assets/images/project_banking_java_1798525065517.jpg',
    imageAlt:
      'Symmetrical still life of matte white porcelain blocks, soft lilac stone cubes, and a deep aubergine vertical monolith on limestone',
    statusNote: 'Completed · Open Source',
    githubUrl: 'https://github.com/abilesh8267/Java-Banking-Management-System',
  },
  {
    id: 'securevote-pro',
    index: '04',
    title: 'SecureVote Pro',
    category: 'systems-iot',
    categoryLabel: 'Biometric Security',
    summary:
      'Secure fingerprint-based voting application designed around biometric verification.',
    description:
      'SecureVote Pro focuses on improving voting integrity through fingerprint-based biometric authentication, helping ensure voter identity is validated as part of the balloting workflow.',
    highlights: [
      'Centered on fingerprint-based biometric identity verification.',
      'Designed around secure, structured voting workflows.',
    ],
    technologies: ['Biometric Authentication', 'Fingerprint Verification', 'Voting Application'],
    image: '/src/assets/images/project_securevote_1798525066297.jpg',
    imageAlt:
      'Macro studio photograph of a frosted glass cube etched with concentric fingerprint ridges resting on pale lavender paper',
    statusNote: 'Application Project',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'Python Certification',
    issuer: 'Infosys',
    focus: 'Core Python programming fundamentals and structured problem solving.',
  },
  {
    index: '02',
    title: 'Java Certification',
    issuer: 'Infosys',
    focus: 'Foundational Java syntax, object-oriented principles, and program structure.',
  },
];

export const ACHIEVEMENTS = [
  {
    year: '2026',
    title: 'Smart India Hackathon (SIH) 2026',
    role: 'Participant',
    description:
      'Participated in Smart India Hackathon (SIH) 2026, applying collaborative problem solving, technical thinking, and rapid prototyping skills to a national-level innovation challenge.',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export function buildResumeSummaryText(): string {
  const lines = [
    'ABILESH T',
    `${PORTFOLIO_PROFILE.role} | ${PORTFOLIO_PROFILE.aspiration}`,
    `${PORTFOLIO_PROFILE.college}, ${PORTFOLIO_PROFILE.location}`,
    `CGPA: ${PORTFOLIO_PROFILE.cgpa}`,
    '',
    'LINKS',
    `GitHub: ${PORTFOLIO_PROFILE.githubUrl}`,
    `LinkedIn: ${PORTFOLIO_PROFILE.linkedinUrl}`,
    `Email: ${PORTFOLIO_PROFILE.email} (placeholder — update before sharing)`,
    '',
    'TECHNICAL SKILLS',
    ...SKILLS.map((s) => `- ${s.name} (${s.level})`),
    '',
    'PROJECTS',
    ...PROJECTS.flatMap((p) => [
      `- ${p.title}: ${p.summary}`,
      `  Concepts/Tech: ${p.technologies.join(', ')}`,
      ...(p.liveUrl ? [`  Live: ${p.liveUrl}`] : []),
      ...(p.githubUrl ? [`  GitHub: ${p.githubUrl}`] : []),
    ]),
    '',
    'CERTIFICATIONS',
    ...CERTIFICATIONS.map((c) => `- ${c.issuer} ${c.title}`),
    '',
    'ACHIEVEMENTS',
    ...ACHIEVEMENTS.map((a) => `- ${a.title} (${a.role})`),
    '',
    '---',
    'Placeholder summary generated from portfolio data. Replace with your final PDF resume at /public/Abilesh_T_Resume.pdf.',
  ];
  return lines.join('\n');
}
