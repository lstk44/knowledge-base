import { defineConfig } from "astro/config"
import starlight from "@astrojs/starlight"
import { unified } from "@astrojs/markdown-remark"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import remarkWikiLinks from "./src/lib/wiki-links.mjs"
import { sidebar } from "./src/lib/sidebar.mjs"

const base = "/knowledge-base"

export default defineConfig({
  site: "https://lstk44.github.io",
  base,
  integrations: [
    starlight({
      title: "Knowledge Base",
      customCss: ["katex/dist/katex.min.css", "./src/styles/global.css"],
      sidebar: sidebar(),
      editLink: { baseUrl: "https://github.com/lstk44/knowledge-base/edit/main/" },
      expressiveCode: { themes: ["github-light"] },
      // Light only: these overrides fix the theme and hide the theme menu.
      components: {
        ThemeProvider: "./src/components/ThemeProvider.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
        PageTitle: "./src/components/PageTitle.astro",
        PageSidebar: "./src/components/PageSidebar.astro",
        EditLink: "./src/components/EditLink.astro",
      },
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, [remarkWikiLinks, { base }]],
      rehypePlugins: [rehypeKatex],
    }),
  },
})
