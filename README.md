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

## Editing the portfolio

Each case study lives in a single file named `src/data/projects-<slug>.json`. Its title, role, outcome, methods and description feed the detail page, search, link preview and listing. Use optional period and team size fields only when documented.

- Add the slug to one group in `src/data/projects.json`. To feature it on the home page, add the slug and a short description to `src/data/home.json`.
- Put original images in `src/assets/project-images/`. Pair each filename with its own alt text in a figure. Set the project cover to a figure or presentation preview filename. Astro generates responsive WebP images and JPEG previews.
- Use plain text or inline runs for paragraphs, links and emphasis. Keep captions with figures and column labels with table rows. The schemas in `src/data/content.ts` validate these fields during the build.
- Update experience and grouped skill items in `src/data/cv.json`. The shared portrait is in `public/sam-zhang.webp`.
- Set `PUBLIC_SITE_URL` to the production origin if it changes. The default is https://samzhang.pages.dev.

Run `corepack pnpm check` and `corepack pnpm build` before publishing. GitHub Actions runs both checks on pushes to main and on pull requests.

## Credits

Built from [Astrofy](https://github.com/manuelernestog/astrofy), an MIT-licensed Astro portfolio template.
