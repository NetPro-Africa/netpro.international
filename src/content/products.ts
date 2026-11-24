/** The Dolfin Health Apps product suite. */

export type Product = {
  id: string
  name: string
  tag: string
  summary: string
  features: string[]
  /** Designed product panel in /public (used on the Products page). */
  image: string
  /** Which half of `image` holds the app mockup, so we crop to it. */
  mockupSide: 'left' | 'right'
}

export const products: Product[] = [
  {
    id: 'dolphin-home-health',
    name: 'Dolphin Home Health Software',
    tag: 'Home Health',
    summary:
      'A comprehensive solution for managing home healthcare operations. It simplifies scheduling, billing, patient documentation, and compliance — enabling agencies to deliver high-quality care efficiently. With built-in AI analytics and reporting, Dolphin helps providers make data-driven decisions that improve patient outcomes and operational performance.',
    features: [
      'Scheduling & visit management',
      'Billing & patient documentation',
      'Compliance tracking',
      'Built-in AI analytics & reporting',
    ],
    image: '/home-health.png',
    mockupSide: 'left',
  },
  {
    id: 'dolfin-qms',
    name: 'Dolfin QMS for Healthcare',
    tag: 'Quality Management',
    summary:
      'Dolfin QMS (Quality Management System) is designed to help healthcare organisations maintain compliance, manage audits, and enhance service quality. From incident reporting to document control, Dolfin QMS ensures your organisation operates with precision, accountability, and continuous improvement.',
    features: [
      'Compliance & audit management',
      'Incident reporting',
      'Document control',
      'Continuous improvement',
    ],
    image: '/qms.png',
    mockupSide: 'right',
  },
  {
    id: 'dolfin-hospice',
    name: 'Dolfin Hospice Software',
    tag: 'Hospice',
    summary:
      'Part of the Dolfin Health Apps suite, Dolfin Hospice Software supports hospice agencies with the scheduling, documentation, and compliance workflows that end-of-life care demands — so teams can focus on comfort and dignity for patients and families.',
    features: [
      'Interdisciplinary scheduling',
      'Clinical documentation',
      'Compliance workflows',
      'Family & care coordination',
    ],
    image: '/hospice%20software.png',
    mockupSide: 'left',
  },
  {
    id: 'dolfin-home-care',
    name: 'Dolfin Home Care Software',
    tag: 'Home Care',
    summary:
      'Dolfin Home Care Software brings the intelligence of the Dolfin platform to non-medical and personal home care — coordinating caregivers, visits, and billing under one secure, easy-to-use system.',
    features: [
      'Caregiver & visit coordination',
      'Care plans',
      'Billing & payroll support',
      'Secure, HIPAA-aligned data',
    ],
    image: '/home-care.png',
    mockupSide: 'right',
  },
]
