---
name: write-note
description: Write, extend or rewrite a note in this knowledge base. Covers choosing the area and template, the summary, area-specific chapters, linked topics, a visualization, quiz questions, cited sources and the checks before reporting. Use whenever the owner asks for a new topic note or a change to how a note is written.
---

# Write a note

Repo rules (safety, git, folders, palette) are in `CLAUDE.md`. This skill covers how to write the note itself. The chapter lists per area are in [chapters.md](chapters.md). The templates are in `templates/`.

## The reader

- The reader is a beginner who reads a note once to learn and again to revise. Build up from the basics and define every term the first time it appears.
- Tone is textbook formal: precise, impersonal, complete definitions.
- A note is short and covers one idea. Put detail that would double its length into a deep-dive note and link to it.
- Language is English.

## Procedure

1. **Branch.** Follow the topic workflow in `CLAUDE.md`.
2. **Check for existing notes.** Search `src/content/docs/`. If a note on the topic exists, extend it instead of creating a new one.
3. **Place.** Choose the area and category. Copy the matching template: `templates/concept-<area>.mdx` for concepts, `tool.mdx` or `cheatsheet.mdx` otherwise. Keep the area's chapters in the order of [chapters.md](chapters.md). Delete a middle chapter only if it truly does not apply.
4. **Research.** Look up authoritative sources (textbooks, papers, official documentation) and write from them. Mark any claim you could not confirm. Do not invent sources: every URL in References must load.
5. **Draft.** Set `status: draft`. Write the parts below.
6. **Link.** See "Links".
7. **Visualize.** See "Visualizations". Every concept note has one.
8. **Quiz.** See "Quiz".
9. **Check.** See "Checks".
10. **Report.** Do not commit. Report the files created or changed, the links added, the topics proposed, the checks run and any open questions. Wait for the owner.

## Parts of a note

- **Summary.** The `description` field is shown as the summary box. One to three sentences: what kind of method or tool it is, what it does, why it matters, and its main limitation. State the scope if the note covers only one case.
- **Key takeaways.** Three to five bullets, directly under the summary.
- **Intuition.** The plain-language entry point to the topic. Start from an everyday picture or a concrete situation, with no formulas, and explain why the method's formal choices make sense. Machine learning and Statistics notes use an Intuition chapter. Other areas open with the chapter that plays this role, such as "Problem and use case".
- **Running example.** Pick one simple, everyday use case that a beginner can follow without domain knowledge, and use it in the Intuition, the worked examples and the visualization where it fits. Examples: house price from living area for linear regression, "should I bring an umbrella today?" for decision trees, spam or not spam from the words in an email for naive Bayes, daily coffee-shop sales or commute times for a statistics concept. Choose the case that fits the concept best; there is no fixed list. Name the inputs and the outcome in plain words (area in square metres, price in thousands) before using symbols. Avoid abstract features such as x1 and x2 in examples; use symbols only in the formal definition. Real numbers should be plausible and small enough to check by hand.
- **Defaults.** For a choice such as a loss function, an optimiser or a distance, use the default or most common option and state it in a clause. Do not discuss the alternatives inside the note. Link to the note on that topic (for example `[[Loss functions]]`) and list it under `prerequisites` if the reader needs it. If that note does not exist, propose it as a linked topic.
- **Area chapters.** As listed in [chapters.md](chapters.md).
- **Derivations.** Keep the main text light. Put each derivation in a collapsible block, with the chapter heading outside it:

  ```mdx
  ## Derivation

  <details>
  <summary>Show the derivation</summary>

  ...

  </details>
  ```

- **Maths.** Give a numeric example next to each formula, and recompute it. Keep formulas out of tables: a table cell is narrow, and a long formula wraps badly, especially on a phone. Put each formula in display maths (`$$ ... $$`) and use tables only for short text or short symbols.
- **References.** Required on every note. List the sources you used, with working links.
- **Stubs.** A stub has `status: stub`, a summary, Key takeaways and References, and nothing else. It exists so that links to it work and the topic can be filled in later.

## Links

- Write `[[Title]]` or `[[Title|label]]` when you mention another note and want a link in a particular place or with a different label. An unknown title fails the build. A hand-written link to a note replaces the automatic link to it.
- Automatic links: the first plain mention of a note's `autolink` phrases in every other note becomes a link at build time, so older notes pick up a new note without being edited. Fill `autolink` in every new note with its title, its acronym and its common spellings, for example `[mean squared error, MSE]`. Leave out any word that is ordinary English or has a second meaning in this knowledge base (`mean`, `model`, `loss`, `mode`). A phrase must belong to one note only. Run `AUTOLINK_REPORT=1 npm run build` and report which notes gained a link, and check that none is misplaced.
- Use the `prerequisites` field sparingly. List a note only if the reader cannot follow this one without it, for example Neural networks for a note on convolutional networks. Most notes have none. A note that is only related or helpful is linked inline instead. Use titles; an unknown title fails the build. The page shows them under the summary as "Read first".
- There is no Related section. Connections are the inline links and `prerequisites`.
- Propose a neighbourhood of three to six topics: background, next steps, alternatives and methods used together. Link only to notes that exist. Ask the owner which of the missing ones to create, then create them as stubs or full drafts as the owner chooses, and link them to each other.

## Visualizations

- One interactive visualization per concept note, simple or rich as the topic needs. If none fits, say why in the report.
- It is a component in `src/components/viz/`, imported with `../../../../components/viz/Name.astro`. Put it in the Explore chapter, and also inline next to the idea it explains when it is small.
- Use a custom element, as the existing components do. Reuse `chart.ts` and `viz.css`. Find elements with `data-` attributes, not page-wide ids. If a part appears in three visualizations, move it into a shared block.
- Start with a `<p class="description">` saying what the visualization shows.
- All controls work with the keyboard. Dragging is only an extra.
- It stays usable at 360 px width, with controls large enough to tap.
- No external network calls.
- A static diagram can replace the interactive visualization when the idea is a structure or a procedure, not something to explore, and the owner agrees. Use a `<figure>` with a text description, keep it responsive and legible at 360 px, and use only the palette colours.

## Quiz

- One question per main idea of the note. Mix recall, apply, spot the mistake and predict the change.
- Use the `Quiz` component. Give every answer feedback, mark the right answer with `correct: true`, and set `chapter` to the heading text of the chapter to reread. Wrong answers then link to it.
- Quiz text is plain text. Write `ŷ`, `×` and `β₁` as Unicode, not `$...$`.
- Vary which position the right answer is in.

## Checks

1. `npm run build` passes: no broken wiki links, no unknown prerequisites, no duplicate `autolink` phrase.
2. Recompute every formula, number, code output and quiz answer independently. Do not copy a result from the text you are checking.
3. Every URL in References loads.

Report anything you could not check. Do not set `status: reviewed`.
