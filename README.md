# Sam Zhang | Manufacturing Engineering

[Portfolio](https://samzhang.pages.dev/) · [Résumé (PDF)](https://samzhang.pages.dev/Sam_Zhang_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/samzhangsx/) · [Email me](mailto:samzhangsx@gmail.com)

I study Manufacturing Engineering at the University of British Columbia in Vancouver. I’m looking for a **4-8 month co-op starting in May 2027** in manufacturing, mechanical design or industrial automation. I’m open to relocating.

At Ember Prototypes, the same defect showed up in roughly three out of ten units. I traced the cause and introduced quality checks that stopped it from recurring. I also used [mechanical tooling to set a critical dimension after printing](https://samzhang.pages.dev/projects/batch-quality-control/). Across a batch, the extra step saved more time on rework than it added in labour.

## Selected work

| Project | What I worked on |
| --- | --- |
| [UBC Sailbot · Mechanical design](https://samzhang.pages.dev/projects/sailbot-encoder-coupling/) | I moved a coupling pin so the crew could connect the wing sail while lowering the mast. The redesign **halved installation time** and preserved encoder resolution. |
| [Ember Prototypes · Machine vision](https://samzhang.pages.dev/projects/custom-plate-validator/) | I built an offline Windows tool around Justin Lam’s inspection algorithm. It uses OpenCV to flag details too small to reproduce on a 3D printer build plate. |
| [RC car wheels · Manufacturing economics](https://samzhang.pages.dev/projects/a380-wheel-and-die/) | In my ANSYS simulation, the wheel reached 450 °C in under six seconds, but the full casting took over 26 seconds. I used the longer time to compare costs and check capacity at **80,000 wheels a year**. |
| [Pneumatic positioning · Controls](https://samzhang.pages.dev/projects/pneumatic-control/) | I analysed six moves of a PLC-controlled cylinder. All six met the **±5 mm tolerance**. We tried variable pulses and added a second deadband to restart the approach when the piston stalled near the target. |
| [Robot programming · RoboDK](https://samzhang.pages.dev/projects/robotic-arm-analysis/) | I programmed a spray gun to follow a curved surface in simulation and compared our team’s Kinova Gen3 Lite programs with physical pick-and-place trials. |

[Browse all projects](https://samzhang.pages.dev/projects/) · [Experience and education](https://samzhang.pages.dev/cv/) · [Contact and scheduling](https://samzhang.pages.dev/contact/)

## Portfolio guide for AI agents

[llms.txt](./llms.txt) summarises my experience and links to the case studies behind each result. The site publishes [the same guide](https://samzhang.pages.dev/llms.txt) from this file at build time.

## Local development

1. Use Node.js 22 or newer.
2. Enable Corepack, then install the pinned pnpm version with `corepack pnpm install --frozen-lockfile`.
3. Start the local server with `corepack pnpm dev`.
4. Create a production build with `corepack pnpm build`.

The package manager is pinned in `package.json`. The project currently uses Astro 4 with static output.

## Cloudflare Pages

Connect the GitHub repository `samzhangubc/portfolio` to a new Cloudflare Pages project with these settings:

- Framework preset: Astro
- Production branch: `main`
- Root directory: `/`
- Build command: `pnpm run build`
- Build output directory: `dist`
- Node.js: `22`

The repository includes `.nvmrc` and `.node-version` to select Node.js 22. The `packageManager` field pins pnpm 8.15.8. Cloudflare Pages will deploy production commits from `main` and can build previews for other branches.

## Project structure

- `src/config.ts`: site title, description, and template feature flags.
- `src/pages/index.astro`: portfolio landing page.
- `src/pages/projects.astro`: selected project list.
- `src/pages/cv.astro`: experience and résumé page.
- `src/components`: shared navigation, layout, and project card components.
- `public`: static files and images.

The 16 project case studies live in src/data, with static image assets in public/project-images. Update project copy in these JSON files. The sidebar and mobile header share a portrait in `public/sam-zhang.webp`. Adjust its circular crop in `src/components/ProfilePhoto.astro`. Set PUBLIC_SITE_URL in Cloudflare Pages to the selected production URL (default: https://samzhang.pages.dev).

## Checks

The GitHub Actions workflow installs the locked dependencies and builds the site on pushes and pull requests.

## Credits

Built from [Astrofy](https://github.com/manuelernestog/astrofy), an MIT-licensed Astro portfolio template.

