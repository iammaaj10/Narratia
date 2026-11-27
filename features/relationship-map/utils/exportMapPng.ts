import type { MapNode } from "../types";

export function exportMapSvgToPng(svgEl: SVGSVGElement | null, nodes: MapNode[]) {
  if (!svgEl) return;

  const svgClone = svgEl.cloneNode(true) as SVGSVGElement;
  const gElement = svgClone.querySelector("g#canvas-group");
  if (gElement) {
    gElement.setAttribute("transform", "translate(0,0) scale(1)");
  }

  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;
  nodes.forEach((n) => {
    minX = Math.min(minX, n.x - 100);
    minY = Math.min(minY, n.y - 100);
    maxX = Math.max(maxX, n.x + 100);
    maxY = Math.max(maxY, n.y + 100);
  });

  if (nodes.length === 0) {
    minX = 0;
    minY = 0;
    maxX = 800;
    maxY = 600;
  }

  const width = maxX - minX;
  const height = maxY - minY;

  svgClone.setAttribute("viewBox", `${minX} ${minY} ${width} ${height}`);
  svgClone.setAttribute("width", `${width}`);
  svgClone.setAttribute("height", `${height}`);

  const svgData = new XMLSerializer().serializeToString(svgClone);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const img = new Image();
  img.onload = () => {
    if (ctx) {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0);
    }

    const a = document.createElement("a");
    a.download = "character-relationship-map.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };
  img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
}

