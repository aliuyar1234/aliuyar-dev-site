import { parseFragment, serializeOuter } from "parse5";

// Exclude captions, legend swatches and keyboard focus stops from static illustrations.
export function plateSvg(html) {
  function findPlate(node) {
    if (node.tagName === "svg" && node.attrs.some(a => a.name === "class" && a.value.split(" ").includes("iso-svg"))) return node;
    for (const child of node.childNodes ?? []) {
      const match = findPlate(child);
      if (match) return match;
    }
  }
  const plate = findPlate(parseFragment(html));
  return plate ? serializeOuter(plate).replace(/ tabindex="[^"]*"/g, "") : "";
}
