
export type ExperienceItem = {
  title: string
  company: string
  location: string
  period: string
  highlights: string[]
}

export const experience: ExperienceItem[] = [
  {
    title: 'Senior Software Engineer',
    company: 'Baaytrix',
    location: 'Faisalabad, Pakistan (Remote)',
    period: 'May 2026 - Present',
    highlights: [
      'Developed a multi-tenant SaaS learning management system (LMS) serving two academies: Brain Box Academy and Code S Academy, implementing administrative controls and customizable chatbot features.',
      'Built an AI-powered chatbot supporting student and teacher workflows, contributing to a 32% increase in student enrollment.',
      'Integrated web and SMS chatbot channels using Redis, third-party SMS APIs, and webhooks, implementing tenant isolation and role-based access control.',
      'Extended chatbot accessibility through SMS, contributing to a further 13% increase in student enrollment.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'StackUp Technologies',
    location: 'Lahore, Pakistan (On-site)',
    period: 'July 2025 - April 2026',
    highlights: [
      'Developed scalable backend services for Hyly.ai, an AI-powered PropTech SaaS platform supporting 1M+ residential units and 8.7M+ renter engagements.',
      'Designed and optimized REST and GraphQL APIs, reducing p99 API latency by approximately 30% and improving backend responsiveness.',
      'Helped standardize RSpec test-case guidance, contributing to approximately 60% fewer recurring customer complaints and improved customer satisfaction.',
      'Investigated and resolved production issues across backend services, APIs, and application workflows using New Relic and Grafana, improving production reliability and addressing urgent post-deployment incidents.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Rastah Labs',
    location: 'Lahore, Pakistan (On-site)',
    period: 'August 2023 - July 2025',
    highlights: [
      'Developed features for Nearcut, a SaaS booking and business management platform serving 6,500+ businesses.',
      'Contributed to Crawlbase, a web crawling platform accessing 120+ previously inaccessible websites.',
      'Integrated Stripe and PayPal for payment processing and subscription management.',
      'Improved application features and business workflows while maintaining a scalable and maintainable architecture.',
      'Participated in Agile/Scrum development, code reviews, debugging, and collaborative feature delivery.',
    ],
  },
  {
    title: 'Associate Software Engineer',
    company: 'GrubExpress',
    location: 'Faisalabad, Pakistan (Remote)',
    period: 'March 2021 - July 2023',
    highlights: [
      'Developed and maintained full-stack web applications for Junior Coderz, an online coding education platform.',
      'Built and integrated backend APIs connecting frontend applications with third-party services, supporting course management and educational workflows across programs ranging from 48–144 classes.',
      'Integrated a third-party WhatsApp API to automate class scheduling and notifications, reducing manual coordination and improving communication among students, parents, and operations teams.',
      'Designed reusable components and optimized database operations to improve application performance, maintainability, and code reusability.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Science in Software Engineering (BSSE)',
  school: 'Punjab University College of Information Technology (PUCIT)',
  location: 'Lahore, Pakistan',
  graduation: 'July 2023',
}

export const certifications = [
  'Microsoft Azure Data Scientist Associate (DP-100)',
  'Docker Certified Associate',
  'Python Certified Associate',
]
