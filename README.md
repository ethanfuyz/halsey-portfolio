# Halsey Pan · Portfolio

A responsive academic portfolio for Halsey (Huazi) Pan. It covers research experience, education, publications, engineering projects and skills from the supplied CV. The layout and stack follow [Ethan Fu’s portfolio](https://github.com/ethanfuyz/ethan-portfolio).

## Run locally

Use Node.js 22.22.3 or later in the 22.x series, or Node.js 24.15 or later in the 24.x series, and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Nuxt, normally `http://127.0.0.1:3000`.

## Production

```sh
npm run build
npm run preview
```

Nuxt 4 and Vue 3 render the page with Nuxt UI and Tailwind CSS. Nitro serves the production application from `.output/server/index.mjs`. Set `HOST` and `PORT` to configure the server.

## Editing the site

- `app/app.vue` contains the identity, contact links, section order and navigation.
- `app/data/portfolio.ts` contains the CV entries, publication links, research project details and skills.
- `app/components/` contains the entry layout, detail dialog, scrollable skill strips and pointer effect.
- `app/assets/css/main.css` controls the desktop and mobile layouts.
- `public/resume/Resume.pdf` is the original CV linked from the sidebar.
- `public/fonts/` contains the local Inter font and its licence. `public/images/` is reserved for project images.
- `nuxt.config.ts` contains the page title, metadata and Nuxt configuration.
