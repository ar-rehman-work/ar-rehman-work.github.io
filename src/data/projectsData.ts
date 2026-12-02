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
  description:
    'A deployed full-stack URL shortening platform with authenticated link management, fast redirects, click tracking, and analytics. The application uses a versioned Rails API with a React frontend, backed by PostgreSQL, Redis, and background job processing.',
  highlights: [
    'Implemented authentication and user-scoped URL management through Rails API endpoints.',
    'Generated compact short codes with Base62 encoding and resolved redirects using PostgreSQL-backed lookups.',
    'Tracked link clicks and surfaced usage analytics through the application dashboard.',
    'Integrated Redis for caching and rate limiting, with Sidekiq for asynchronous background processing.',
    'Containerized the production stack with Docker Compose, including Rails, PostgreSQL, Redis, Sidekiq, and Nginx.',
    'Configured production HTTPS, automated database backups, and a disaster-recovery standby environment.',
  ],
  preview: {
    shortUrl: 'short.ly/aB92x',
    description: 'A shortened link with click tracking and analytics',
    metrics: ['Base62', 'Click analytics', 'Background jobs'],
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
