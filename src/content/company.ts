import {
  HeartbeatIcon,
  ShieldCheckIcon,
  SparkleIcon,
  HandshakeIcon,
  type Icon,
} from '@phosphor-icons/react'

export type Stat = { value: string; label: string }

/** Grounded facts drawn from the company's own positioning. */
export const stats: Stat[] = [
  { value: '24/7', label: 'Systems monitoring & support' },
  { value: 'HIPAA', label: 'Standards & encryption' },
  { value: 'AI', label: 'At the core of every build' },
  { value: 'Global', label: 'Team across continents' },
]

export type Value = {
  title: string
  body: string
  icon: Icon
}

export const values: Value[] = [
  {
    title: 'Healthcare meets engineering',
    body: 'We’re not just software developers. Our team blends clinicians, data scientists, and IT consultants who build solutions that fit your workflow, not force you to change it.',
    icon: HeartbeatIcon,
  },
  {
    title: 'Secure & compliant',
    body: 'Every solution follows HIPAA standards, uses end-to-end encryption, and undergoes regular security audits to ensure data privacy and patient trust.',
    icon: ShieldCheckIcon,
  },
  {
    title: 'Intelligent, intuitive, impactful',
    body: 'We are committed to building technology that is intelligent, intuitive, and impactful — ensuring every client achieves measurable success and long-term value.',
    icon: SparkleIcon,
  },
  {
    title: 'A trusted partner',
    body: 'We work collaboratively with your team to ensure sustainable, successful outcomes — reliability, innovation, and excellence in every solution we deliver.',
    icon: HandshakeIcon,
  },
]

export const companyStory = {
  lead: 'NetPro International LLC is a Texas-based technology company positioning itself as a leader in healthcare technologies, training, and consultancy services.',
  body: [
    'The company specializes in the design, development, implementation, and support of AI-driven healthcare applications, as well as web and mobile apps.',
    'We also provide training and consultancy services that help healthcare organizations put modern AI technologies to practical use — improving operational efficiency, strengthening service delivery, and supporting long-term strategic growth and business transformation.',
  ],
  consultancyAreas: [
    'Healthcare Management',
    'Quality Assurance',
    'Artificial Intelligence in Healthcare Service Delivery & Education',
  ],
} as const

export const missionVision = {
  vision:
    'To be a global leader in healthcare technology innovation, driving the next generation of AI-powered solutions that simplify care delivery, enhance compliance, and improve the quality of life for patients and providers alike.',
  mission:
    'To support healthcare organizations with practical, modern AI technologies and innovation, consulting, and training solutions that improve operational efficiency, strengthen service delivery, and support long-term strategic growth and business transformation.',
} as const

/** Real technology and platforms the team builds with, rendered from Simple Icons. */
export type StackLogo = { name: string; slug: string }

export const stackLogos: StackLogo[] = [
  { name: 'React', slug: 'react' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Python', slug: 'python' },
  { name: 'TypeScript', slug: 'typescript' },
  { name: 'PostgreSQL', slug: 'postgresql' },
  { name: 'Firebase', slug: 'firebase' },
  { name: 'Docker', slug: 'docker' },
  { name: 'Kubernetes', slug: 'kubernetes' },
]
