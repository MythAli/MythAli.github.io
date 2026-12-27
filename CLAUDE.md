# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A portfolio site for Ali Dalloul, built with React 19 and Vite. It is static: there is no backend or state library, and no router package (see "Project pages").

## Commands

Needs Node 20.19+ or 22.12+.

- `npm install`
- `npm run dev` (same as `npm start`): development server, opens the browser
- `npm run build`: writes the static site to `dist/`
- `npm run preview`: serves `dist/` locally
- `npx prettier --check .`: checks formatting with Prettier's defaults (Prettier is not a dependency, so `npx` downloads it)

No tests or linter are set up.

Every push to `main` publishes the site to https://mythali.github.io through `.github/workflows/deploy.yml`.

## Architecture

**Content is separate from components.** Text about Ali belongs in `src/data/profile.js`, and the sections loop over its exports. The exceptions are the page title and description in `index.html`, which repeat the name, role, and intro, so update both places.

- `Text` outlines any string that is entirely wrapped in `[square brackets]` as a placeholder. It calls string methods on its children, so give it exactly one string. The hero, header, and skills render their text directly, without placeholder support.
- An empty or missing `url`, `codeUrl`, or `page` hides that project link, but an empty contact link shows as a placeholder.
- List items use their own text as the React key, so entries in one list must be unique.

**The site displays its own source code.** `src/utils/helpers.js` imports every `src/components/*.jsx` file as `?highlight` with `import.meta.glob`. The Vite plugin in `highlightCode.js` handles that query: it colors the file at build time with Shiki, using VS Code's `dark-plus` theme, and returns HTML. `Code` inserts that HTML and adds the editor frame, line numbers, and indent guides. This has consequences:

- Component files are public content. Visitors read their comments and formatting, so keep both presentable.
- The `file` prop on `Section`, and on `Code` in `Hero.jsx`, is a file name string. Renaming a component means updating that string, or its code view breaks at runtime while the build still passes.
- `Projects.jsx` deliberately passes `Project.jsx`, the more interesting file.
- Only `.jsx` files directly inside `src/components/` can be shown.

**Project pages.** A project with a `page` object in `profile.js` gets its own page at `#/<id>`. `App` reads the address hash: `#/<id>` renders `ProjectPage`, and any other hash is the home page, scrolled to that section. Hash addresses work on any static host without server rules. Page images go in `public/projects/`, and a section of the page takes an `images` array.

**Games.** Floppy Bird and Animal Match are plain static pages in `public/games/`, copied from Ali's 2021 repositories (`js-canvas-games` and `phaser-games`) with small fixes, and linked through the project's `url`. They are not part of the React app, and are excluded from Prettier so the original formatting stays. Link to their `index.html` in full, because the development server doesn't open folders.

"View code" flow: `App` holds `openFile`, passes `setOpenFile` to the sections as `onViewCode`, and mounts `CodeDialog` while a file is set. `CodeDialog` is a native modal `<dialog>` that React mounts and unmounts, so it intercepts the browser's own cancel event and closes through `onClose`.

**Adding a section** takes a component wrapped in `Section`, a place in `App.jsx`, and a link in `Header.jsx` whose hash matches the section's `id`.

**Asset paths stay relative.** `base: "./"` in `vite.config.js` lets the build work from a subfolder such as GitHub Pages, so link to files in `public/` as `./file`, not `/file`.

## Code style

Match the existing files:

- Each component and helper file opens with a `/* ... */` description. Do not add author, tester, or credit headers.
- Imports are grouped under `// LIBRARY IMPORTS`, `// COMPONENT IMPORTS`, `// HELPERS IMPORTS` (this includes profile data), and `// CSS IMPORTS`, in that order. `// MAIN COMPONENT` goes above the component.
- Components are arrow functions with `export default` on the last line.
- Handlers are named `xxxHandler`, each with a "For ..." comment above it.
- Styles are CSS Modules imported as `classes`, with snake_case class names and mostly rem units. Shared colors are variables in `src/index.css`.

## Privacy

Everything in `public/` and `profile.js` is published. Keep phone numbers, home city, and any email address other than the one already in `profile.js` off the site, including in `public/Ali-Dalloul-Resume.pdf`. When replacing that PDF, keep the file name, because `profile.js` links to it.
