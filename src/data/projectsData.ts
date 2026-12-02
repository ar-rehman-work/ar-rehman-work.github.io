export type Project = {
  title: string
  stack: string
  description: string
  highlights: string[]
  preview: {
    shortUrl: string
    description: string
    metrics: string[]
  }
  links: {
    label: string
    href: string
    external?: boolean
  }[]
}

export const featuredProject: Project = {
  title: 'URL Shortener Platform',
  stack: 'Ruby on Rails / React / PostgreSQL / Redis / Sidekiq',
  description: 'A production-deployed URL shortening platform with authenticated link management, fast redirects, click tracking, and analytics. Built using a versioned Ruby on Rails API and React frontend, with PostgreSQL, Redis, and Sidekiq for data storage, caching, and background processing.',
  highlights: [
    'Implemented authentication and user-scoped URL management through versioned Rails API endpoints.',
    'Developed compact Base62 short-code generation and PostgreSQL-backed URL resolution.',
    'Built click tracking and analytics features to monitor link activity.',
    'Integrated Redis for caching and rate limiting, with Sidekiq for asynchronous background jobs.',
    'Containerized the application using Docker Compose with Rails, PostgreSQL, Redis, Sidekiq, and Nginx.',
    'Configured production HTTPS, automated database backups, and a PostgreSQL standby environment for disaster-recovery testing.',
  ],
  preview: {
    shortUrl: 'URL Shortener',
    description: 'Create, manage, and track shortened URLs.',
    metrics: [
      'Base62 encoding',
      'Click analytics',
      'Background processing',
    ],
  },
  links: [
    {
      label: 'View live application',
      href: 'https://url-shortner-anh.pages.dev/',
      external: true,
    },
    {
      label: 'View source code on GitHub',
      href: 'https://github.com/ar-rehman-work/url_shortner',
      external: true,
    },
  ],
}
