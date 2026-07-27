import { defineHastPlugin } from "satteri";

// Add class "language-text" to inline code elements
export default function inlineCodeClass() {
  return defineHastPlugin({
    name: "inline-code-class",
    element: {
      filter: ["code"],
      visit(node, ctx) {
        const parent = ctx.parent(node);

        // skip code blocks (code nested inside <pre>)
        if (parent?.type === "element" && parent.tagName === "pre") {
          return;
        }

        const classes = Array.isArray(node.properties?.className)
          ? node.properties.className
          : [];

        if (!classes.includes("language-text")) {
          ctx.setProperty(node, "className", [...classes, "language-text"]);
        }
      },
    },
  });
}
