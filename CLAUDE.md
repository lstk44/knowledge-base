# Repo rules

## Owner and safety

- "The owner" means the repo owner. Only the owner changes `status` to `reviewed`, merges pull requests and decides what is published.
- Always ask before deleting or overwriting any file. Name the files first and wait for a yes.

## Repo and publishing

- The site is public: GitHub Pages publishes what is built from `src/content/docs/` and `public/`, and the repo itself is public. Never put personal data, private records or credentials in any file.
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
| `templates/` | Note templates |

Commands: `npm install`, `npm run build`, `npm run preview`. Search works only in a built site, not with `npm run dev`. The workflow in `.github/workflows/deploy.yml` builds and deploys `main`.

## Topic workflow

Use this procedure whenever the owner asks for a new topic note.

1. **Branch.** Create `topic/<slug>` from an up-to-date `main`. Never draft on `main`.
2. **Check.** Search `src/content/docs/` for an existing note on the topic. If one exists, extend it instead of creating a new one.
3. **Place.** Choose the area and category, and start from the matching file in `templates/`.
4. **Link.** Link related notes that exist. Do not invent note titles. Then ask the owner whether related topics that do not exist yet should also be created and linked. Create the ones the owner agrees to, and link each new note to the others.
5. **Draft.** Set `status: draft`. Add visualizations where they help explain the topic.
6. **Check the result.** Run `npm run build`. Check the maths, code and visualizations.
7. **Consult.** Do not commit or push. Report the files created or changed, the links added and any open questions, then wait for the owner's go-ahead.
8. **Commit and open a pull request (only after the owner approves).** Push the branch and open a draft pull request into `main`.

## Notes

- **Areas.** `data-science-ml/`, `infrastructure-cloud/`, `data-engineering/`, `software-devops/`. A new area needs the owner's agreement and an entry in `src/lib/areas.mjs`.
- **Placement.** File a note under the area you would study it for. Use tags for topics that cross areas. Standalone methods such as gradient descent get their own note.
- **Folders.** The category folder is the lowercase, hyphenated form of the `category:` field, for example `category: Supervised learning` gives `supervised-learning/`.
- **Naming.** Lowercase, hyphenated file names that match the title, for example `mean-squared-error.mdx`.
- **Frontmatter.** `title`, `description`, `type`, `category`, `status`, `tags`, `aliases`. `description` is the summary shown at the top of the note.
  - `type` is one of `concept` (including methods), `tool`, `cheatsheet`, `index`.
  - `status` is `draft` for new notes.
- **Structure.** Follow the template. Delete middle sections that do not apply. Concept notes end with Check your understanding, Related and References. Tool notes end with Related and References.
- **Links.** Write `[[Title]]` or `[[Title|label]]`, matching a title, alias or file name. An unknown link fails the build. Under Related, say why each note is connected.
- **MDX.** `{` and `<` are read as code outside code blocks and maths. Write comments as `{/* ... */}`.

## Visualizations and quizzes

- A topic is one note, with text and visualizations together. Do not create separate lesson notes or standalone HTML pages.
- Each visualization is a component in `src/components/viz/`, imported by the note (`../../../../components/viz/Name.astro`) and placed next to the text it explains.
- Use a custom element, as the existing components do. Reuse `chart.ts` and `viz.css`. Find elements inside the component with `data-` attributes, not page-wide ids.
- Controls work with a keyboard. Dragging is an extra, never the only way.
- No external network calls unless the owner asks.
- Every concept note has at least three quiz questions, each with feedback on every answer.
- Check the maths and code in every visualization and quiz before asking the owner to review it.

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
