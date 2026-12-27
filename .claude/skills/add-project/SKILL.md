---
name: add-project
description: Adds a new project to the portfolio site's Projects section. Use when Ali wants to add, list, or show a new project on the site.
argument-hint: "[project name and anything about it]"
---

# Add a project

Add a project to the portfolio site, using what Ali typed after the command:

$ARGUMENTS

## 1. Collect the facts

Read the `projects` list in `src/data/profile.js` to see the fields and the writing style. If the project is already there, ask whether to update that entry instead.

Then ask, in one message, for whatever is still missing:

- What the project does, and who it is for
- The setting and dates: class, team size, freelance, or personal
- What Ali personally built, especially if it was a team project
- The main tools used
- A public link, if there is one
- Where it goes in the list (suggest the top, since visitors read that first)

If Ali points to the project's folder or repository, read its README and dependency files before asking, so only the gaps are left. Code shows what the project does, but not who wrote it, so still ask what Ali built.

Never guess a fact, number, or date. If Ali wants to fill something in later, write it as a `[placeholder]` in square brackets.

## 2. Write the entry

Add one object to the `projects` array, with these fields in this order:

| Field      | What goes in it                                                     |
| ---------- | ------------------------------------------------------------------- |
| `id`       | Short lowercase name with hyphens, different from every other `id`  |
| `name`     | The project's name                                                  |
| `summary`  | One sentence on what it does and for whom                           |
| `context`  | Setting and dates, such as `"University team project, Spring 2026"` |
| `points`   | One to three full sentences, starting with what Ali built           |
| `tools`    | The main tools, spelled as in the other projects                    |
| `url`      | The full `https://` link to the live version, or `""` to hide it    |
| `urlLabel` | Optional text for the live link's button, such as `"Play the game"` |
| `urlNote`  | Optional short note under the live link, such as a slow first load  |
| `codeUrl`  | Optional link to the public GitHub repository                       |
| `page`     | Optional page for a closer look, best when there is no live version |

For `page`, copy the shape of GardenSense's entry: `image`, `myPart`, and `sections`. Each section can have `text`, `items`, and an `images` array. Put images in `public/projects/`, and ask Ali for real screenshots.

- Write in the first person and in plain words, like the existing entries.
- Do not repeat a sentence within `points`, or a tool within `tools`. React uses their text as keys.
- Besides images, only `profile.js` needs to change. `Projects.jsx` loops over the list, so leave the components alone.
- Everything in this file is public. Leave out phone numbers, home city, other email addresses, and anything confidential from a client or employer.

## 3. Check it

1. Run `npx prettier --check src/data/profile.js`, and fix the formatting if it complains.
2. Run `npm run build`, and fix any error. If `node_modules` is missing, run `npm install` first.

## 4. Report back

Show Ali the finished entry, list any placeholders left, and say to run `npm run dev` to see it on the page. If the project uses a tool that is missing from the `skills` list, mention it, but do not add it without asking. Do not commit or publish anything unless Ali asks.
