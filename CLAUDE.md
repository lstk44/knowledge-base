# Repo rules

## Owner and safety

- "The owner" means the repo owner. Only the owner changes `status` to `reviewed`, merges pull requests and decides what is published.
- Always ask before deleting or overwriting any file. Name the files first and wait for a yes.

## Repo and publishing

- The site is public: GitHub Pages publishes what is built from `src/content/docs/` and `public/`, and the repo itself is public. Never put personal data, private records or credentials in any file, including skills.
- The default branch is `main`. Changes reach it only through a pull request. Pages deploys from `main`.
- Commit only when the owner asks. This includes the topic workflow: consult first, and commit only after approval. Leave all other edits uncommitted.
- Never merge a pull request. The owner merges.
- Commit messages: short imperative summary, then a body if needed. End every commit with this fixed line:
  `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`

## Layout

The site is built with Astro Starlight. The owner reads it on GitHub Pages; Obsidian is not used.

| Path | Holds |
|---|---|
| `src/content/docs/<area>/<category>/` | Notes, one `.mdx` file per topic |
| `src/content/docs/index.mdx` | Home page |
| `src/components/viz/` | Interactive visualizations |
| `src/components/Quiz.astro` | Quiz questions |
| `src/lib/` | Area list, sidebar and wiki links |
| `src/styles/global.css` | Palette and theme |
| `templates/` | Note templates, one per area for concepts |
| `.claude/skills/write-note/` | How to write a note: method, chapters, quizzes, checks |

Commands: `npm install`, `npm run build`, `npm run preview`. Search works only in a built site, not with `npm run dev`. The workflow in `.github/workflows/deploy.yml` builds and deploys `main`.

## Writing a note

Use the `write-note` skill for every new note and for rewrites. It holds the writing method, the chapters per area, the visualization and quiz rules and the checks. Git rules for a topic:

Examples use simple, everyday cases a beginner can follow, such as house price from living area for linear regression, "should I bring an umbrella today?" for decision trees and spam or not spam for naive Bayes and daily coffee sales or commute times for basic statistics. Pick the case that fits the concept. Name the inputs in plain words, not as x1 and x2.

1. Create `topic/<slug>` from an up-to-date `main`. Never draft on `main`.
2. Do not commit or push while drafting. Report the files and wait for the owner's go-ahead.
3. After approval, push the branch and open a draft pull request into `main`.

## Notes

- **Areas.** `statistics/`, `machine-learning/`, `cloud-infrastructure/`, `data-engineering/`, `devops/`. A new area needs the owner's agreement and an entry in `src/lib/areas.mjs`.
- **Placement.** File a note under the area you would study it for. Basic statistics such as averages, distributions, correlation and A/B testing belong to `statistics/`, and other areas link to them. Use tags for topics that cross areas. Standalone methods such as gradient descent get their own note.
- **Folders.** The category folder is the lowercase, hyphenated form of the `category:` field, for example `category: Supervised learning` gives `supervised-learning/`.
- **Naming.** Lowercase, hyphenated file names that match the title, for example `mean-squared-error.mdx`.
- **Frontmatter.** `title`, `description`, `type`, `category`, `status`, `prerequisites`, `tags`, `aliases`, `autolink`. `description` is the summary shown at the top of the note.
  - `type` is `concept` (including methods), `tool` or `cheatsheet`. The home page alone uses `index`.
  - `status` is `draft` (complete draft), `stub` (short placeholder) or `reviewed` (set only by the owner). Draft and stub notes show a badge.
  - `prerequisites` lists titles of notes the reader cannot follow this note without, and is empty for most notes. An unknown title fails the build.
  - `autolink` lists the phrases that other notes link to this note automatically, for example `[mean squared error, MSE]`. Only unambiguous phrases: `mean` or `model` would link in the wrong places. Empty means the note is only linked by hand. Two notes claiming the same phrase fails the build.
- **Links.** Write `[[Title]]` or `[[Title|label]]`, matching a title, alias or file name. An unknown link fails the build.
  - Automatic links: in every other note, the first plain-text mention of an `autolink` phrase becomes a link. Headings, code, maths, existing links and a note's own phrases are skipped, and a `[[...]]` written by hand to the same note replaces the automatic link. They exist only in the built site. `AUTOLINK_REPORT=1 npm run build` prints each one.
- **MDX.** `{` and `<` are read as code outside code blocks and maths. Write comments as `{/* ... */}`.

## Colour palette

| Role | Colour |
|---|---|
| Background | `#fafaf8` |
| Primary (buttons, highlights, active states, chart lines) | `#d97757` |
| Text and ink | `#141413` |
| Secondary (quiet panels, dividers, secondary chart series) | `#cbcadb` |

- The site is light only. Do not add a dark theme.
- Use the CSS variables `--bg`, `--primary`, `--ink`, `--secondary` and `--panel`.
- Keep text contrast WCAG AA. Terracotta is low contrast for small text, so use it for graphics and for button backgrounds with ink text.
