# Abdul Rehman — Software Engineering Portfolio

A responsive, recruiter-focused portfolio showcasing my work in backend engineering, full-stack product development, Python, Ruby on Rails, and AI-powered applications.

**Live portfolio:** https://ar-rehman-work.github.io

## Built With

- React 19 and TypeScript
- Vite
- SCSS / Sass
- ESLint

## Portfolio Sections

- Professional introduction and engineering focus
- About and technical skills
- Featured production project
- Professional experience highlights
- Resume, education, and certifications
- Contact and professional links

## Featured Project: URL Shortener

A deployed full-stack URL shortening platform built with **Ruby on Rails, React, PostgreSQL, Redis, and Sidekiq**.

Highlights include:

- Authentication and user-scoped link management
- Base62 short-code generation and URL redirects
- Click tracking and analytics
- Redis caching and rate limiting
- Sidekiq background processing
- Docker Compose production stack with Rails, PostgreSQL, Redis, Sidekiq, and Nginx
- HTTPS, automated database backups, and a disaster-recovery standby environment

- **Live application:** https://url-shortner-anh.pages.dev/
- **Source code:** https://github.com/ar-rehman-work/url_shortner

## Run Locally

```bash
npm install
npm run dev
```

## Build and Preview

```bash
npm run build
npm run preview
```

## Deployment

The portfolio is a static Vite application deployed to GitHub Pages through GitHub Actions. The production build is generated in `dist`.

For GitHub Pages, configure **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow should install dependencies, run lint and the production build, then deploy the `dist` artifact.

## Contact

- **LinkedIn:** https://www.linkedin.com/in/ar-rehman-work/
- **GitHub:** https://github.com/ar-rehman-work
- **Email:** ar.rehman.work@gmail.com
