# quintonjkolb.github.io

Quinton Kolb's portfolio, built with [Astro](https://astro.build) and published on GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # static site in dist/
```

| To change | Edit |
| --- | --- |
| Jobs, schools, projects, contact links | `src/data/profile.ts` |
| Colours and fonts | `src/styles/global.css` |
| The circuit board at the top | `src/components/Board.astro` |

Every push to `main` publishes the site through `.github/workflows/deploy.yml`.
