# Repo rules

This file is outside `content/` on purpose, so Quartz does not publish it.

## Owner and safety

- "The owner" means the repo owner. Only the owner changes `status` to `reviewed`, merges pull requests and decides what is published.
- Always ask before deleting or overwriting any file. Name the files first and wait for a yes.
- `docs/` holds planning documents. They are not published, because Quartz reads only `content/`.
- `.obsidian/` settings are local. Do not commit `workspace*.json`.

## Repo and publishing

- The site is public: GitHub Pages publishes everything in `content/` and `static/`. Never put personal data, private records or credentials in any file in this repo.
- The default branch is `main`. Pages deploys from `main`.
- Commit only when the owner asks. This includes the topic workflow: consult first, and commit only after approval. Leave all other edits uncommitted.
- Never merge a pull request. The owner merges.
- Commit messages: short imperative summary, then a body if needed. End every commit with this fixed line:
  `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`

## Topic workflow

Use this procedure whenever the owner asks for a new topic note.

1. **Branch.** Create `topic/<slug>` from an up-to-date `main`. Never draft on `main`.
2. **Check.** Search `content/` for an existing note on the topic. If one exists, extend it instead of creating a new one.
3. **Place.** Choose the area using the placement rule, and create the file from the matching template in `obsidian-templates/`.
4. **Link.** Link the topic hub. Where related notes exist in `content/`, link them too. Do not invent note titles. Link only to notes that exist. Then ask the owner whether related topics that do not exist yet should also be created and linked, for example gradient descent for linear regression. Create the ones the owner agrees to, and link each new note to the others.
5. **Draft.** Set `status: draft`. Write the note in plain Markdown. Do not generate a lesson unless the owner asks for one.
6. **Consult.** Do not commit or push. Report the files created or changed, the links added, and any open questions, then wait for the owner's go-ahead.
7. **Commit and open a pull request (only after the owner approves).** Commit with the fixed Co-Authored-By line, push the branch, and open a pull request into `main` marked as a draft. The owner reviews, changes status to `reviewed` and merges.

## Content (`content/`)

Quartz builds the public site from `content/`. Notes are plain Markdown for Obsidian.

- **Areas.** Use one of: `data-science-ml/`, `infrastructure-cloud/`, `data-engineering/`, `software-devops/`. Everything else goes in `content/index.md` or a new area only after the owner agrees.
- **Placement.** File a note under the area you would study it for. Use tags for topics that cross areas. Standalone methods such as gradient descent get their own note, not a subfolder under another topic.
- **Folders.** Keep a topic as one note while it is short. Create a topic folder with an `index.md` hub only when the topic reaches three notes.
- **Categories.** Notes sit in a category subfolder under their area, in `content/` and in `static/lessons/`. The `category:` frontmatter field names the category in Title case, and its lowercase hyphenated slug is the folder name (for example `category: Supervised learning` gives `supervised-learning/`). The `topic:` field names the note's topic and does not set the folder. Lesson HTML goes under the same category slug in `static/lessons/<area>/<category>/`.
- **Check first.** Search `content/` for an existing note on the topic before creating one. Extend it rather than duplicate.
- **Naming.** Lowercase, hyphenated file names that match the note title, for example `mean-squared-error.md`. Folder names use the area slugs above.
- **Frontmatter.** Start from a template in `obsidian-templates/`. Every note has `title`, `topic`, `category`, `type`, `status` and `tags`.
  - `type` is one of `concept`, `method`, `lesson`, `cheatsheet`, `tool`, `index`.
  - `status` is `draft` for new notes. Only the owner changes it to `reviewed`.
- **Links.** Each note links to its topic hub with `[[...]]`, and to related notes where they exist. Use the note titles exactly.
- **Plain Markdown.** Do not use Obsidian plugin syntax such as Dataview or plugin-only callouts. Use standard Markdown and standard callouts only.
- **Lessons.** An interactive lesson is part of its topic note. Do not create a separate lesson note. In the topic note:
  - Set `lesson:` in the frontmatter to the HTML path.
  - Put a link callout to the HTML at the top of the note, after the frontmatter and before the summary.
  - Do not add an "Interactive Lesson" section or a "What to try" list to the note. Do not embed the HTML in the note (no `<iframe>`). The link callout at the top is the only link to the lesson.
  - The HTML path is `static/lessons/<area>/<category>/<lesson>.html`, matching the note's folders.

## Generated HTML

- Interactive lessons and pages are made with the html-anything skill. Save the output in `static/lessons/<area>/<category>/`, using the same area and category as the note, for example `static/lessons/data-science-ml/supervised-learning/`. If it has `assets/`, put it in a further subfolder named after the lesson.
- Each generated file is a single self-contained HTML file: inline CSS and JavaScript, and no external network calls unless the owner asks.
- Every interactive lesson asks at least three questions, so the reader checks their understanding. Each question has feedback on the answer.
- Every generated HTML page has a button near the top that jumps back to its topic note. Link it with a relative URL to the note's published page. From `static/lessons/<area>/<category>/<lesson>.html` that is `../../../../<area>/<category>/<note-slug>`, with no `.md` or `.html`. Style the button with the palette (for example primary background with ink text).
- Keep hand edits to generated HTML minimal, so the page can be regenerated. When a fix is needed, prefer changing the request and regenerating.
- Check the maths and code in every lesson before it is linked from a note. The skill does not verify them.

## Colour palette for generated HTML

All HTML pages made in this repo use this palette as their main colours. Other colours may be used where they help, for example to tell apart extra chart series. Keep them few and consistent across pages.

| Role | Colour |
|---|---|
| Background (always, including dark mode) | `#fafaf8` |
| Primary (buttons, highlights, active states, chart lines) | `#d97757` |
| Text and ink (headings, body, outlines) | `#141413` |
| Secondary, optional (quiet panels, dividers, secondary chart series) | `#cbcadb` |

Rules:

- The background is always off-white `#fafaf8`. Do not add a dark theme or switch the background for dark mode.
- Define these as CSS custom properties in `:root` (for example `--bg`, `--primary`, `--ink`), and use those variables for the main colours. Define any other colour as a custom property in `:root` too, so each page's colours are in one place.
- Use the primary colour sparingly, for actions and key values. Use the ink colour for everything else.
- Keep text contrast WCAG AA. Terracotta `#d97757` on `#fafaf8` is lower contrast for small text, so use it for large text, buttons with ink text, and graphics. Use `#141413` for body copy.
- Derived tints (for panels, borders and grid lines) may be made from these colours with opacity.
- The style-specific colours of html-anything styles (teaching teal, Clockless orange and others) do not apply in this repo. Use this palette instead, even when a style prompt provides its own tokens.
