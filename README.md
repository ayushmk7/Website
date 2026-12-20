# Portfolio website

The site has a single Astro page. Each component keeps its markup, styles, and browser scripts together.

| To edit | Open |
| --- | --- |
| Main page at `/` | [src/pages/index.astro](src/pages/index.astro) |
| Folders and card carousel | [src/shared/Portfolio.astro](src/shared/Portfolio.astro) |
| Contact details, social links, and skill categories | [src/data/profile.ts](src/data/profile.ts) |
| Experience and hackathons | [src/data/work.ts](src/data/work.ts) |
| Articles, mentions, and source links | [src/data/articles.ts](src/data/articles.ts) |
| Projects and featured titles | [src/data/projects.ts](src/data/projects.ts) |
| Full skill lists | [src/data/resume.json](src/data/resume.json) |
| Colors, type, metadata, and email copy behavior | [src/shared/Layout.astro](src/shared/Layout.astro) |
| Theme picker, palettes, and BB-8 switch | [src/shared/Themes.astro](src/shared/Themes.astro) and [src/shared/ThemeToggle.astro](src/shared/ThemeToggle.astro) |
| Theme icons in browser tabs and the picker | [public/favicons](public/favicons) |
| Icons | [src/shared/Icon.astro](src/shared/Icon.astro) |
| Photos, résumé, and CV files | [public](public) |

Cobalt uses the original blue grain and is the default. Aurora uses animated green lights. Mono pairs frosted panels with a solid black or white background. The Themes button saves the selection in this browser under `portfolio-theme`.

Mono starts with the device’s light or dark setting unless you’ve saved a preference. The BB-8 switch saves that preference under `theme` and stays available inside the carousel and reader.
[Allo Variable Friendly](https://github.com/joshpuckett/allo) and [Oswald](public/fonts/Oswald-OFL.txt) are self-hosted. See the [Allo license](public/fonts/OFL.txt).

A project with the same title as a hackathon's `project` appears under Hackathons only.
Keep existing portfolio entries when updating the résumé. Correct or add entries instead of dropping them.

## Local development

Use Node.js 20 or later. Run `npm install` and then `npm run dev`.

Open [the main page](http://localhost:4321/).

Run `npm run build` to check the site and `npm run preview` to preview the production build.
