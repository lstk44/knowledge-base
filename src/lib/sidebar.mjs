// Builds the sidebar as area -> category -> notes, labelled from each note's category field.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import matter from "gray-matter"
import { areas } from "./areas.mjs"

const docsDir = fileURLToPath(new URL("../content/docs/", import.meta.url))

export function sidebar() {
  const notes = fs
    .readdirSync(docsDir, { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(/\.mdx$/, ""),
      ...matter(fs.readFileSync(path.join(docsDir, file), "utf8")).data,
    }))
    .sort((a, b) => a.title.localeCompare(b.title))

  return Object.entries(areas).flatMap(([area, label]) => {
    const inArea = notes.filter((note) => note.slug.startsWith(`${area}/`))
    if (!inArea.length) return []
    const categories = [...new Set(inArea.map((note) => note.category))].sort()
    return {
      label,
      items: categories.map((category) => ({
        label: category,
        items: inArea.filter((note) => note.category === category).map((note) => note.slug),
      })),
    }
  })
}
