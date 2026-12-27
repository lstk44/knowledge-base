// Turns [[Title]] and [[Title|label]] into links. An unknown title fails the build.
//
// It also links plain mentions. A note lists the phrases that should point to it in its
// `autolink` frontmatter field. In every other note, the first plain-text mention of such a
// phrase becomes a link. Set AUTOLINK_REPORT=1 to print each automatic link during a build.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import matter from "gray-matter"

const notesDir = fileURLToPath(new URL("../content/docs/", import.meta.url))

// Nodes whose text is never auto-linked: headings, code, maths, existing links and the like.
const SKIP_TYPES = new Set([
  "heading", "code", "inlineCode", "math", "inlineMath", "link", "linkReference",
  "definition", "image", "imageReference", "html", "mdxjsEsm", "mdxFlowExpression", "mdxTextExpression",
])

function skipsAutolink(node) {
  if (SKIP_TYPES.has(node.type)) return true
  if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
    // Components such as Quiz, and <summary>, whose click already toggles the block.
    return node.name === "summary" || /^[A-Z]/.test(node.name ?? "")
  }
  return false
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")
// An all-capitals phrase such as MSE or OLS must match in capitals, so "mse" or "ols" never link.
const isAcronym = (phrase) => /[A-Z]/.test(phrase) && phrase === phrase.toUpperCase()
const noteUrl = (base, id) => (id === "index" ? `${base}/` : `${base}/${id}/`)

function buildLookup(base) {
  const lookup = new Map([["home", `${base}/`]])
  const phrases = new Map() // lower-case phrase -> { phrase, url, title }
  for (const file of fs.readdirSync(notesDir, { recursive: true })) {
    if (!file.endsWith(".mdx")) continue
    const { data } = matter(fs.readFileSync(path.join(notesDir, file), "utf8"))
    const id = file.replaceAll("\\", "/").replace(/\.mdx$/, "")
    const url = noteUrl(base, id)
    for (const name of [data.title, path.basename(id), ...(data.aliases ?? [])]) {
      lookup.set(String(name).toLowerCase(), url)
    }
    for (const phrase of data.autolink ?? []) {
      const key = String(phrase).toLowerCase()
      if (phrases.has(key)) {
        throw new Error(`Autolink phrase "${phrase}" is claimed by both ${phrases.get(key).id} and ${id}`)
      }
      phrases.set(key, { phrase: String(phrase), url, title: data.title, id })
    }
  }

  // Longest phrases first, so "mean squared error" wins over a shorter phrase at the same spot.
  const sorted = [...phrases.values()].sort((a, b) => b.phrase.length - a.phrase.length)
  const body = sorted
    .map((e) => escapeRegExp(e.phrase).replace(/\s+/g, "\\s+") + "(?:s|es)?") // optional plural
    .join("|")
  const pattern = body
    ? new RegExp(`(?<![\\p{L}\\p{N}_/-])(?:${body})(?![\\p{L}\\p{N}_-])`, "giu")
    : null
  return { lookup, phrases, pattern }
}

function findPhrase(phrases, matched) {
  const key = matched.toLowerCase().replace(/\s+/g, " ")
  return phrases.get(key) ?? phrases.get(key.replace(/es$/, "")) ?? phrases.get(key.replace(/s$/, ""))
}

export default function remarkWikiLinks({ base = "" } = {}) {
  return (tree, file) => {
    const { lookup, phrases, pattern } = buildLookup(base)

    const relative = file.path ? path.relative(notesDir, file.path).replaceAll("\\", "/") : ""
    const selfId = relative.replace(/\.mdx$/, "")
    // Notes already linked, so each note is linked at most once. A note never links to itself,
    // and a link written by hand counts as the link to that note.
    const linked = new Set(selfId ? [noteUrl(base, selfId)] : [])

    function collectHandLinks(node) {
      if (node.type === "text") {
        for (const [, part] of node.value.matchAll(/\[\[([^\]]+)\]\]/g)) {
          const url = lookup.get(part.split("|")[0].trim().toLowerCase())
          if (url) linked.add(url)
        }
      }
      node.children?.forEach(collectHandLinks)
    }

    function autolink(text) {
      if (!pattern) return [{ type: "text", value: text }]
      const out = []
      let last = 0
      for (const match of text.matchAll(pattern)) {
        const entry = findPhrase(phrases, match[0])
        if (!entry || linked.has(entry.url)) continue
        if (isAcronym(entry.phrase) && !match[0].startsWith(entry.phrase)) continue
        linked.add(entry.url)
        if (process.env.AUTOLINK_REPORT) console.log(`autolink ${selfId}: "${match[0]}" -> ${entry.title}`)
        if (match.index > last) out.push({ type: "text", value: text.slice(last, match.index) })
        out.push({ type: "link", url: entry.url, children: [{ type: "text", value: match[0] }] })
        last = match.index + match[0].length
      }
      if (last < text.length) out.push({ type: "text", value: text.slice(last) })
      return out
    }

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

    function walk(node, auto) {
      if (!node.children) return
      node.children = node.children.flatMap((child) => {
        if (child.type === "text") {
          const parts = split(child.value)
          return auto ? parts.flatMap((p) => (p.type === "text" ? autolink(p.value) : p)) : parts
        }
        walk(child, auto && !skipsAutolink(child))
        return child
      })
    }

    collectHandLinks(tree)
    walk(tree, true)
  }
}
