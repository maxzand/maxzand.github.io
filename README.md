# maxzand.github.io

Personal site built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

## Edit content

- Profile, experience and education: `src/data/site.ts`
- Projects: one folder per project in `src/content/projects/<slug>/` with an `index.md` and its image. Anything written below the front matter in `index.md` appears on the project's page.
- Files served as-is (resumé, PDFs): `public/uploads/`

## Run locally

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
