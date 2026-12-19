# Portfolio website

Each page has one Astro file. The markup, styles, and browser scripts for that page live together.

| To edit | Open |
| --- | --- |
| Main page at `/` | [src/pages/index.astro](src/pages/index.astro) |
| Comic page at `/fun`, including map locations | [src/pages/fun.astro](src/pages/fun.astro) |
| Contact details, social links, and featured skills | [src/data/profile.ts](src/data/profile.ts) |
| Experience and hackathons | [src/data/work.ts](src/data/work.ts) |
| Projects and featured titles | [src/data/projects.ts](src/data/projects.ts) |
| Full skill lists | [src/data/resume.json](src/data/resume.json) |
| Shared HTML, metadata, and email copy behavior | [src/shared/Layout.astro](src/shared/Layout.astro) |
| Icons and theme switch | [src/shared](src/shared) |
| Photos, résumé, and CV files | [public](public) |

A project with the same title as a hackathon's `project` appears under Hackathons only.
Keep existing portfolio entries when updating the résumé. Correct or add entries instead of dropping them.

## Local development

Use Node.js 20 or later. Run `npm install` and then `npm run dev`.

Open [the main page](http://localhost:4321/) or [the comic page](http://localhost:4321/fun).

Run `npm run build` to check both pages and `npm run preview` to preview the production build.
