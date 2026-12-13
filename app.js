let geometry, selected;
const read = (k) => $(k).valueAsNumber;
function render() {
  try {
    geometry = plan(
      read("thick"),
      read("kerf"),
      read("step"),
      +$("n").value,
      read("depth"),
    );
    const g = geometry;
    selected = null;
    $("size").textContent = `${g.width} × ${g.height} mm`;
    $("drawing").innerHTML = svg(g, $("labels").checked);
    $("stats").innerHTML = stats({
      "Tightest path": g.slots[0].drawn + " mm",
      "Nominal path": round(g.thick - g.kerf) + " mm",
      "Widest path": g.slots.at(-1).drawn + " mm",
    });
    $("rows").innerHTML = g.slots
      .map(
        (s) =>
          `<tr><td><input type="radio" name="fit" aria-label="Choose slot ${s.id}" value="${s.id}"></td><td>${s.id}</td><td>${s.drawn.toFixed(3)}</td><td>${s.predicted.toFixed(3)}</td><td>${s.clearance > 0 ? "+" : ""}${s.clearance.toFixed(3)}</td></tr>`,
      )
      .join("");
    $("svg").disabled = $("csv").disabled = false;
    message();
  } catch (e) {
    message(e.message);
    $("svg").disabled = $("csv").disabled = true;
    for (const id of ["drawing", "size", "stats", "rows"])
      $(id).replaceChildren();
  }
}
for (const k of ["thick", "kerf", "step", "n", "depth"]) $(k).oninput = render;
$("labels").onchange = () => {
  if (!$("svg").disabled)
    $("drawing").innerHTML = svg(geometry, $("labels").checked);
};
$("measure").onclick = () => {
  try {
    $("kerf").value = estimate(read("hole"), read("plug"));
    render();
  } catch (e) {
    message(e.message + " Previous kerf retained.");
  }
};
$("rows").onchange = (e) => {
  selected = Number(e.target.value);
};
$("svg").onclick = () =>
  save("comb.svg", svg(geometry, $("labels").checked), "image/svg+xml");
$("csv").onclick = () =>
  save("fit.csv", worksheet(geometry, selected), "text/csv");
render();
