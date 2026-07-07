export type ProcessStep = {
  key: string
  title: string
  body: string
}

/** Consult. Design. Develop. Sustain. — how the work moves. */
export const processSteps: ProcessStep[] = [
  {
    key: 'consult',
    title: 'Consult',
    body: 'We start by understanding your systems, goals, and constraints, then craft a transformation plan that fits your timeline and budget. No assumptions, no template answers.',
  },
  {
    key: 'design',
    title: 'Design',
    body: 'We design intuitive, human-centred workflows that reduce cognitive load for clinicians and staff — so the software fits the way you already work instead of forcing change.',
  },
  {
    key: 'develop',
    title: 'Develop',
    body: 'We build secure, scalable solutions — AI-driven healthcare platforms, web and mobile apps — engineered to HIPAA standards with end-to-end encryption.',
  },
  {
    key: 'sustain',
    title: 'Sustain',
    body: 'We stay on as an extension of your team: 24/7 monitoring, cloud management, cybersecurity, and maintenance that keep your operations secure, fast, and reliable.',
  },
]
