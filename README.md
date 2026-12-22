# Portfolio website

The site has one Astro page. Edit the content in [src/data](src/data) and the interface in [src/components](src/components).

| To edit | Open |
| --- | --- |
| Main page at `/` | [src/pages/index.astro](src/pages/index.astro) |
| Folders, cards, and detail view | [src/components/Portfolio.astro](src/components/Portfolio.astro) |
| Carousel navigation and gestures | [src/components/carousel.ts](src/components/carousel.ts) |
| Contact details, social links, and download URLs | [src/data/profile.ts](src/data/profile.ts) |
| Projects in display order | [src/data/projects.ts](src/data/projects.ts) |
| Experience | [src/data/experience.ts](src/data/experience.ts) |
| Hackathons and their project links and tags | [src/data/hackathons.ts](src/data/hackathons.ts) |
| Skill groups | [src/data/skills.ts](src/data/skills.ts) |
| Articles, mentions, and source links | [src/data/articles.ts](src/data/articles.ts) |
| Colors, type, metadata, and email copy behavior | [src/components/Layout.astro](src/components/Layout.astro) |
| Browser tab icon | [public/favicon.svg](public/favicon.svg) |
| Interface icons | [src/components/Icon.astro](src/components/Icon.astro) |
| Résumé source and published PDFs | [resume.tex](resume.tex), [résumé](public/AyushMadhavResume.pdf), [CV](public/AyushMadhavCV.pdf) |

The site uses Cobalt’s static blue grain background.

[Allo Variable Friendly](https://github.com/joshpuckett/allo) and [Oswald](public/fonts/Oswald-OFL.txt) are self-hosted. See the [Allo license](public/fonts/OFL.txt).

Each data file sets the order of its cards. Put hackathon projects in `hackathons.ts` only. The build flags duplicate project titles.
Keep existing portfolio entries when updating the résumé. Correct or add entries instead of dropping them.

## Local development

Use Node.js 20 or later. Run `npm ci` and then `npm run dev`.

Open [the main page](http://localhost:4321/).

Run `npx tsc --noEmit` to check the TypeScript files. Run `npm run build` to build the site and `npm run preview` to preview it.
