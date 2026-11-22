# sairamnagula.com

Personal portfolio: experience, projects, education and skills. One page,
pre-rendered to static HTML for fast mobile scores.

Built with React 19, Vite and Tailwind CSS. Deployed on Vercel.

## Run it

```bash
yarn install
yarn dev        # local dev server
yarn build      # builds to ./build and pre-renders the page
yarn preview    # serve the production build
```

## Edit content

- Experience, projects, skills, education: `src/data/portfolio.js`
- Email and social links: `src/data/site.js`
- Page layout: `src/pages/Portfolio.jsx`
- SEO title/description: `scripts/prerender.js`
