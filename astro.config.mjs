// @ts-check
import { defineConfig } from "astro/config";
import inlineCodeClass from "./hast-inline-code-class.js";
import { satteri } from "@astrojs/markdown-satteri";

// https://astro.build/config
export default defineConfig({
  site: "https://arvid.sandin.dev",
  markdown: {
    processor: satteri({
      hastPlugins: [inlineCodeClass()],
    }),
    syntaxHighlight: "prism",
  },
  build: {
    assets: "assets",
  },
});
