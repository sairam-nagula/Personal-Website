# sairamnagula.com

Two pages, pre-rendered to static HTML for fast mobile scores:

- `/` — services site for local businesses (websites, ads, automations)
- `/portfolio` — experience, projects, education and skills

Built with React 19, Vite and Tailwind CSS. Deployed on Vercel.

## Run it

```bash
yarn install
yarn dev        # local dev server
yarn build      # builds to ./build and pre-renders both pages
yarn preview    # serve the production build
```

## Edit content

- Contact info, prices, availability, services, promises, FAQ: `src/data/site.js`
- Experience, projects, skills, education: `src/data/portfolio.js`
- Page layout: `src/pages/Services.jsx` and `src/pages/Portfolio.jsx`
- SEO titles/descriptions: `scripts/prerender.js`

## Contact form

Without setup, the form opens the visitor's email app. To receive submissions
directly, create a free form at formspree.io and add the endpoint as an
environment variable in Vercel:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```
