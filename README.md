# Sam Zhang | Engineering Portfolio

An Astro-based personal portfolio for manufacturing engineering, mechanical design, and automation work.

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

The 15 project case studies live in src/data, with static image assets in public/project-images. Update project copy in these JSON files. The initials avatar can be replaced with an approved profile image. Set PUBLIC_SITE_URL in Cloudflare Pages to the selected production URL (default: https://samzhang.pages.dev).

## Checks

The GitHub Actions workflow installs the locked dependencies and builds the site on pushes and pull requests.

## Credits

Built from [Astrofy](https://github.com/manuelernestog/astrofy), an MIT-licensed Astro portfolio template.

