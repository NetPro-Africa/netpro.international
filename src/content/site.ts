/** Global site metadata, navigation, and contact details. */

export const site = {
  name: 'NetPro International',
  legalName: 'NetPro International LLC',
  shortName: 'NetPro',
  tagline: 'Consult. Design. Develop. Sustain.',
  description:
    'A Texas-based technology company and a leader in healthcare technologies, training, and consultancy — specialising in AI-driven healthcare applications, web, and mobile apps.',
  email: 'ask@netpro.international',
  phone: '(202) 916-0252',
  offices: [
    { city: 'Houston, TX', address: '9950 Westpark Drive, Suite 291, Houston, TX 77063' },
    { city: 'Richmond, TX', address: '6923 Escobedo Ln, Richmond, TX 77469' },
  ],
  brand: 'Dolfin Health Apps',
} as const

/** NetPro's Africa operations (NetPro International Limited, netpro.africa). */
export const africa = {
  title: 'Technology infrastructure, security & surveillance in Africa',
  summary:
    'Technology infrastructure, security, surveillance services and support. NetPro works with strategic partners around the world to provide a local support base for their operations in Africa.',
  team: 'Our team of experts cuts across multiple engineering disciplines and diverse ICT domains, logistics and supply chain management.',
  website: 'https://netpro.africa',
  salesEmail: 'sales@netpro.africa',
  director: {
    name: 'Dr. Everest Okpara',
    title: 'Director for Business Development & Transformation',
    email: 'eokpara@netpro.africa',
  },
} as const

export type NavLink = { label: string; to: string }

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Company', to: '/company' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Careers', to: '/career' },
  { label: 'Contact', to: '/contact' },
]

/** Single primary CTA intent reused across the whole site. */
export const primaryCta = { label: 'Get started', to: '/contact' } as const
