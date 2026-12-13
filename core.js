"use strict";
const round = (n) => Math.round(n * 1000) / 1000;
function estimate(hole, plug) {
  const k = round((hole - plug) / 2);
  if (
    ![hole, plug].every((v) => Number.isFinite(v) && v > 0) ||
    k < 0 ||
    k > 2 ||
    hole < plug
  )
    throw Error(
      "Check measurements. The opening should be at least as large as the square.",
    );
  return k;
}
function plan(thick, kerf, step, n, depth) {
  const bounds = [
    [thick, 0.5, 25],
    [kerf, 0, 2],
    [step, 0.005, 0.5],
    [depth, 3, 60],
  ];
  if (
    ![5, 7, 9, 11, 13, 15].includes(n) ||
    bounds.some(
      ([v, lo, hi]) =>
        !Number.isFinite(v) || v < lo || v > hi || v !== round(v),
    )
  )
    throw Error(
      "Use up to three decimals. Thickness 0.5–25, kerf 0–2, step 0.005–0.5 and depth 3–60 mm.",
    );
  const center = (n - 1) / 2;
  const pitch = Math.ceil(
    Math.max(10, thick + step * center + Math.max(4, kerf + 3)),
  );
  const width = n * pitch + 6,
    height = depth + 14;
  let path = "M0 0";
  const slots = Array.from({ length: n }, (_, i) => {
    const clearance = round((i - center) * step);
    const predicted = round(thick + clearance),
      drawn = round(predicted - kerf);
    if (drawn < 0.25)
      throw Error(
        "Narrowest path gap is under 0.25 mm. Reduce step, slot count or kerf.",
      );
    const x = 3 + pitch * (i + 0.5);
    path += ` H${x - drawn / 2} V${depth} H${x + drawn / 2} V0`;
    return { id: i + 1, x, drawn, predicted, clearance };
  });
  return {
    width,
    height,
    path: path + ` H${width} V${height} H0 Z`,
    slots,
    kerf,
    thick,
    depth,
    step,
  };
}
function svg(g, labels) {
  const marks = g.slots
    .map(
      (s) =>
        `<text x="${s.x}" y="${g.depth + 5}">${s.id}</text><text font-size="2.1" x="${s.x}" y="${g.depth + 10}">${s.drawn.toFixed(3)}</text>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${g.width}mm" height="${g.height}mm" viewBox="0 0 ${g.width} ${g.height}"><path id="cut" d="${g.path}" fill="none" stroke="#ff0000" stroke-width="0.05"/>${labels ? `<g id="mark" text-anchor="middle" font-family="sans-serif" font-size="3" fill="#0000ff">${marks}</g>` : ""}</svg>`;
}
function worksheet(g, chosen) {
  return (
    [
      "slot,thickness_mm,kerf_mm,depth_mm,drawn_mm,predicted_mm,clearance_mm,best_fit",
      ...g.slots.map((s) =>
        [
          s.id,
          g.thick,
          g.kerf,
          g.depth,
          s.drawn,
          s.predicted,
          s.clearance,
          s.id === chosen ? "yes" : "",
        ].join(","),
      ),
    ].join("\r\n") + "\r\n"
  );
}
if (typeof module !== "undefined")
  module.exports = { estimate, plan, svg, worksheet };
