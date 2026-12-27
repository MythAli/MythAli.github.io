/*
A Vite plugin that turns any file imported with "?highlight" into HTML colored like VS Code.
  It uses the same language rules and theme as VS Code itself, and runs while building, so visitors
  only download the finished HTML.
*/

// LIBRARY IMPORTS
import { readFile } from "node:fs/promises";
import { codeToHtml } from "shiki";
import { transformerColorizedBrackets } from "@shikijs/colorized-brackets";
import { transformerRenderIndentGuides } from "@shikijs/transformers";

const QUERY = "?highlight";

// MAIN PLUGIN
const highlightCode = () => {
  return {
    name: "highlight-code",
    enforce: "pre", // Run before the React plugin, so it doesn't treat the file as a component

    async load(id) {
      if (!id.endsWith(QUERY)) return;

      const file = id.slice(0, -QUERY.length);
      this.addWatchFile(file); // Refresh the displayed code when the file changes

      const source = await readFile(file, "utf8");
      const html = await codeToHtml(source.trimEnd(), {
        lang: "jsx",
        theme: "dark-plus", // The name of VS Code's default dark colors
        transformers: [
          transformerColorizedBrackets(),
          transformerRenderIndentGuides({ indent: 2 }),
        ],
      });

      // Keep only the <code> tag, since the Code component has its own <pre>
      const code = html.slice(html.indexOf("<code>"), html.indexOf("</pre>"));
      return `export default ${JSON.stringify(code)};`;
    },
  };
};

export default highlightCode;
