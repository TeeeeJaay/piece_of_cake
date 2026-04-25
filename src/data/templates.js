// Kageskabeloner (templates)

// Dynamically import all SVGs in the cake_svgs folder
const svgModules = import.meta.glob("../assets/cake_svgs/*.svg", {
  eager: true,
});

// Load template metadata from JSON
import templatesData from "./templates.json";

// Map SVG filenames to their imported modules
const svgMap = {};
for (const path in svgModules) {
  // Extract filename from path
  const match = path.match(/\/([^/]+\.svg)$/);
  if (match) {
    svgMap[match[1]] = svgModules[path].default || svgModules[path];
  }
}

// Only export templates that have a matching SVG
export const cakeTemplates = templatesData
  .filter((tpl) => tpl.svg && svgMap[tpl.svg])
  .map((tpl) => ({
    ...tpl,
    svgUrl: svgMap[tpl.svg],
  }));

export const getTemplate = (id) => cakeTemplates.find((t) => t.id === id);
