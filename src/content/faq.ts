/** Frequently asked questions, from the company's own FAQ. */

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'What does NetPro do?',
    answer:
      'NetPro modernises your operations with smart healthcare software that automates scheduling, billing, compliance, and documentation. The result: less paperwork, better coordination, and improved patient outcomes.',
  },
  {
    question: 'What makes NetPro different?',
    answer:
      'We’re not just software developers — we blend healthcare expertise with advanced engineering. Our team includes clinicians, data scientists, and IT consultants who build solutions that fit your workflow, not force you to change it.',
  },
  {
    question: 'How does your Managed Service work?',
    answer:
      'Think of us as an extension of your IT team. We handle 24/7 system monitoring, cloud management, cybersecurity, and maintenance — keeping your operations secure, fast, and reliable.',
  },
  {
    question: 'How secure are your systems?',
    answer:
      'All NetPro solutions follow HIPAA standards, use end-to-end encryption, and undergo regular security audits to ensure data privacy and patient trust.',
  },
  {
    question: 'How can I get started?',
    answer:
      'Just click “Get Started” or contact us through our website. Our team will assess your current systems, understand your goals, and craft a transformation plan that fits your timeline and budget.',
  },
]
