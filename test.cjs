const { estimate, plan, svg, worksheet } = require("./core"),
  test = require("node:test"),
  a = require("node:assert/strict");
const g = plan(3, 0.16, 0.05, 9, 12);
test("paired square cancels original width", () => {
  a.equal(estimate(20.16, 19.84), 0.16);
  a.throws(() => estimate(3, 4));
});
test("nominal slot", () => {
  a.equal(g.slots[4].drawn, 2.84);
  a.equal(g.slots[4].clearance, 0);
});
test("non-overlapping slots over a grid", () => {
  for (const n of [5, 9, 15])
    for (const t of [2, 5, 15, 25])
      for (const s of [0.005, 0.05, 0.15]) {
        const p = plan(t, 0.35, s, n, 30);
        let end = 0;
        for (const slot of p.slots) {
          a.ok(slot.x - slot.drawn / 2 > end);
          end = slot.x + slot.drawn / 2;
        }
        a.ok(end < p.width);
      }
});
test("one closed outline without engraving", () => {
  let x = svg(g, false);
  a.equal(x.split("<path").length, 2);
  a.doesNotMatch(x, /<text/);
  a.match(x, /Z"/);
  a.match(x, /width="96mm"/);
});
test("reject impossible kerf", () => a.throws(() => plan(0.5, 1, 0.1, 7, 4)));
test("worksheet marks one fit", () =>
  a.equal(worksheet(g, 4).split(",yes").length, 2));
