# Portfolio

A portfolio website built with React and Vite.

## Prerequisites

1. **Node.js** (v20.19 or higher, or v22.12 or higher)

## RUNNING APPLICATION:

1. Navigate to this folder in your terminal using the `cd` command.
2. Run `npm install`.
3. Run `npm run dev` (or `npm start`). It should automatically open the website for you.
4. Keep the terminal open to keep the website running.

## Updating the content

All the text about you is in `src/data/profile.js`. Anything inside `[square brackets]` is a placeholder, and shows on the site with a dashed outline until you replace it.

To give a project its own page, add a `page` to it in the same file (GardenSense is an example), and place its images inside `public/projects`.

The playable games are inside `public/games`, and each one is a separate page that opens from its project.

To update your résumé, replace `public/Ali-Dalloul-Resume.pdf` with a file of the same name. Anyone can download it, so keep private details off it.

## Building for release

The site is online at https://mythali.github.io, and hosted by GitHub Pages. Every push to `main` builds and publishes it, using `.github/workflows/deploy.yml`.

To build it yourself, run `npm run build`. The finished website is placed in the `dist` folder.

## Files

**Project Configs (Path: /)**

    - vite.config.js: The configuration for Vite, which runs and builds the site.

    - highlightCode.js: Colors the code that the site displays, using VS Code's theme.

**Core (Path: /src)**

    - index.jsx: The entry point for the React application.

    - App.jsx: The root of the site. It shows the home page or the page of a single project, and holds the code window.

    - index.css: The global stylesheet, including the colors used across the site.

    - data/profile.js: All the text about you.

    - utils/helpers.js: Reusable JavaScript functions shared across components.

**UI Components (Path: /src/components)**

    - Header.jsx, Hero.jsx, Projects.jsx, About.jsx, Experience.jsx, Skills.jsx, Contact.jsx: The sections of the page, from top to bottom.

    - Section.jsx: The title and "View code" button shared by the middle sections.

    - Project.jsx & ProjectLinks.jsx: One project in the list, and its links.

    - ProjectPage.jsx: The page of a single project, for the projects that have a `page` in the profile data.

    - Code.jsx & CodeDialog.jsx: Display a component's own source code with VS Code's colors, inside the page or in a window on top of it.

    - Text.jsx: Displays a text, and outlines it if it is still a placeholder.

    - Module.css files: Every component with its own styles has a corresponding .module.css file.
