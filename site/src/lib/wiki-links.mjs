// Turns [[Title]] and [[Title|label]] into links. An unknown title fails the build.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import matter from "gray-matter"

const notesDir = fileURLToPath(new URL("../content/docs/", import.meta.url))

function buildLookup(base) {
  const lookup = new Map([["home", `${base}/`]])
  for (const file of fs.readdirSync(notesDir, { recursive: true })) {
    if (!file.endsWith(".mdx")) continue
    const { data } = matter(fs.readFileSync(path.join(notesDir, file), "utf8"))
    const id = file.replaceAll("\\", "/").replace(/\.mdx$/, "")
    for (const name of [data.title, path.basename(id), ...(data.aliases ?? [])]) {
      lookup.set(String(name).toLowerCase(), id === "index" ? `${base}/` : `${base}/${id}/`)
    }
  }
  return lookup
}

export default function remarkWikiLinks({ base = "" } = {}) {
  return (tree, file) => {
    const lookup = buildLookup(base)

    function split(text) {
      // With a capturing group, odd positions hold the text between [[ and ]].
      return text.split(/\[\[([^\]]+)\]\]/).map((part, i) => {
        if (i % 2 === 0) return { type: "text", value: part }
        const [target, label = target] = part.split("|")
        const url = lookup.get(target.trim().toLowerCase())
        if (!url) file.fail(`Unknown wiki link [[${target}]]`)
        return { type: "link", url, children: [{ type: "text", value: label }] }
      })
    }

    function walk(node) {
      if (!node.children) return
      node.children = node.children.flatMap((child) => {
        if (child.type === "text") return split(child.value)
        walk(child)
        return child
      })
    }

    walk(tree)
  }
}
