## Personal website

Powered by React and (mostly) AI, with a cup of ☕ (flatwhite).

A Windows 95 desktop built with React 19, TypeScript, Vite and React Router. It was a Jekyll site until this rewrite, which keeps the same markup, styles and URLs.

#### Local setup

- **Node**: use the version in `.nvmrc` (Node 24), e.g. `fnm use`.
- Install dependencies: `npm install`
- Run the site: `npm run dev`
- Open **http://localhost:5173/** in your browser.

Other scripts: `npm run build` (type-check and build to `dist/`), `npm run preview` (serve the build), `npm run lint`.

#### Where things live

| Path | What it holds |
| --- | --- |
| `src/App.tsx` | The routes: home, one per tag, one per post and desktop page, and a catch-all 404. |
| `src/components/` | The desktop and its parts: explorer window, document window, taskbar, blue screen, credits. |
| `src/content/sitemap.ts` | Every page's title, URL and tag, as plain data. |
| `src/content/` | The pages themselves as components; `index.ts` pairs each one with its sitemap entry. |
| `src/hooks/` | Tray clock, document title, and the held-keys detector behind the credits. |
| `src/styles/` | `reset.css` and `main.css`, carried over from the Jekyll site. |
| `src/assets/img/` | Icons and images. |

#### Adding a post

1. Write the page as a component in `src/content/`.
2. Add its title, path and tag to `postInfo` in `src/content/sitemap.ts`.
3. Map its path to the component in `src/content/index.ts` (TypeScript complains until you do).

The explorer's file list, the tag folders, the object count, the route and the page's file on GitHub Pages all follow from the sitemap.

#### Deployment

The site is built and deployed to GitHub Pages by the [Deploy site to Pages](.github/workflows/deploy.yml) workflow:

- **Automatic**: pushing to the `master` branch triggers a build and deploy.
- **Manual**: run the workflow from the **Actions** tab (workflow_dispatch).
- **Pull requests**: the workflow builds and lints, but does not deploy.

The repository's Pages source must be set to **GitHub Actions** (Settings > Pages > Build and deployment).

GitHub Pages serves files, not routes, so the build writes a copy of `index.html` for every page in the sitemap (see `staticPages` in `vite.config.ts`). That keeps a direct visit to a URL such as `/desktop/about` a normal 200 response. `404.html` covers every other URL and shows the site's own 404 page.

#### Things to know before changing the UI

- Every navigation gives you a fresh desktop, as a full page load did on the Jekyll site: `App.tsx` keys the routes by navigation.
- The panes and file icons are inline blocks, so the `{' '}` spaces between them in `ExplorerWindow.tsx` are part of the layout.
- The easter eggs: the console greeting, the "?" button, the Start button, holding D + M + S, and the hidden hint in the README page.
