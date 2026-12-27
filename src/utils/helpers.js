/*
This helper file has the methods shared across components:
  - isPlaceholder: Checks if a text still needs to be filled in
  - getCode: Returns the colored code of a component by file name
*/

// Load the code of every component file while building, so the site can display its own code.
//    "?highlight" is handled by "highlightCode.js", which colors the code and returns it as HTML
const files = import.meta.glob("../components/*.jsx", {
  query: "?highlight",
  import: "default",
  eager: true,
});

export const getCode = (file) => {
  return files[`../components/${file}`];
};

export const isPlaceholder = (text) => {
  return text.startsWith("[") && text.endsWith("]");
};
