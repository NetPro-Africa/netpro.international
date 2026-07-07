import { HeartbeatIcon, GraduationCapIcon, type Icon } from '@phosphor-icons/react'

export type Service = {
  id: string
  title: string
  summary: string
  capabilities: string[]
  icon: Icon
}

/** The two practices NetPro's services revolve around. */
export const services: Service[] = [
  {
    id: 'dolphin-health-apps',
    title: 'Dolphin Health Apps',
    summary:
      'AI-driven healthcare applications — home health, hospice, home care, and quality management — that automate scheduling, billing, documentation, and compliance so agencies deliver high-quality care efficiently.',
    capabilities: [
      'Home health, hospice & home care',
      'Scheduling, billing & documentation',
      'HIPAA-compliant & encrypted',
      'Built-in AI analytics & reporting',
    ],
    icon: HeartbeatIcon,
  },
  {
    id: 'training-consulting',
    title: 'Training & Consulting',
    summary:
      'Customised training and consultancy that helps healthcare organisations put modern AI to practical use — focused on Healthcare Management and Quality Assurance.',
    capabilities: [
      'Healthcare Management',
      'Quality Assurance',
      'AI in Healthcare Service Delivery & Education',
      'Audits, compliance & continuous improvement',
    ],
    icon: GraduationCapIcon,
  },
]
