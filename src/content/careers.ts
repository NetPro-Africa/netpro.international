import {
  CurrencyDollarIcon,
  GlobeSimpleIcon,
  GraduationCapIcon,
  HeartbeatIcon,
  UsersThreeIcon,
  type Icon,
} from '@phosphor-icons/react'

export type Role = {
  title: string
  team: string
  location: string
  type: string
  blurb: string
}

/** Open positions. */
export const roles: Role[] = [
  {
    title: 'Software Engineer',
    team: 'Software Engineering',
    location: 'Remote',
    type: 'Full-time',
    blurb:
      'Join our team as a Software Engineer to build modern, scalable, and high-performing web applications.',
  },
  {
    title: 'AI Developer',
    team: 'AI Development',
    location: 'Remote',
    type: 'Full-time',
    blurb:
      'Join our team as an AI Developer to build modern, scalable, and high-performing web applications.',
  },
  {
    title: 'Data Scientist',
    team: 'Data Science',
    location: 'Remote',
    type: 'Full-time',
    blurb:
      'Join our team as a Data Scientist to build modern, scalable, and high-performing web applications.',
  },
  {
    title: 'Consultant',
    team: 'HealthCare IT Consulting',
    location: 'Remote',
    type: 'Full-time',
    blurb:
      'Join our team as a Consultant to build modern, scalable, and high-performing web applications.',
  },
]

/** Shared job template used across open roles. */
export const jobDetail = {
  responsibilities: [
    'Write clean, maintainable, and testable code.',
    'Collaborate with designers, product managers, and other developers to deliver new features.',
    'Review code, share feedback, and support best practices.',
    'Stay updated with the latest technologies and suggest improvements.',
  ],
  requiredSkills: [
    'Strong knowledge of JavaScript, Python, Java, or Go.',
    'Experience with frameworks like React and Node.js.',
    'Understanding of REST APIs, SQL/NoSQL databases, and cloud services (AWS, Firebase).',
    'Familiar with Git, CI/CD tools, and agile development.',
    'Excellent debugging and problem-solving skills.',
  ],
  niceToHave: [
    'Experience with Docker, Kubernetes, or other container tools.',
    'Familiarity with testing tools like Jest, Mocha, or Cypress.',
    'Portfolio of personal or open-source contributions.',
    'Interest or experience in DevOps or security practices.',
  ],
} as const

export type Benefit = {
  title: string
  body: string
  icon: Icon
}

export const benefits: Benefit[] = [
  {
    title: 'Attractive salary',
    body: 'Competitive pay with performance-based bonuses that reward the impact you make.',
    icon: CurrencyDollarIcon,
  },
  {
    title: 'Remote-friendly',
    body: 'A remote-friendly culture and flexible hours, so you can work from where you do your best thinking.',
    icon: GlobeSimpleIcon,
  },
  {
    title: 'Learning budget',
    body: 'A dedicated budget for courses, certifications, and learning to keep growing your craft.',
    icon: GraduationCapIcon,
  },
  {
    title: 'Health & wellness',
    body: 'Health insurance and wellness perks that look after you and the things that matter.',
    icon: HeartbeatIcon,
  },
  {
    title: 'A team that cares',
    body: 'A collaborative team focused on impact and growth, with flat hierarchies and full ownership.',
    icon: UsersThreeIcon,
  },
]

export const cultureStatement =
  'We are looking for passionate people to join us on our mission. We value flat hierarchies, clear communication, and full ownership and responsibility.'
