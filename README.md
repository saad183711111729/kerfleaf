# Kerfleaf

Design a numbered material fit comb with measured kerf, export true-scale SVG paths and record the winning slot in a CSV worksheet.

![Kerfleaf running with sample data](preview.png)

## Start in a minute

Download the source ZIP from **Code → Download ZIP**, extract it and open `index.html` in a current desktop Chrome or Edge browser. Keep the files together. No account, build step, package install or server required. Refreshing clears your session.

## From measurement to a fit record

1. Measure the actual sheet thickness. Enter full kerf (width of material lost). With a measured opening and its matching square, use the built-in estimate. Use the same axis and an uncompensated path.
2. Choose slot count, step and depth. Each slot is numbered from tight to loose. Its second label is the **drawn** width in millimeters.
3. Export SVG. Verify the millimeter dimensions and closed outline in your editor. The optional blue labels are live text. Convert them to outlines or disable them if unsupported. The brown preview is illustrative. The file has one red outline with no fill.
4. Record the best physical fit and export CSV before changing geometry. Any dimension change clears the selection.

### Geometry

The estimate is (opening − removed square) / 2. The nominal drawn gap equals sheet thickness minus full kerf. Each neighboring slot changes by one step. Example: a 3 mm sheet and 0.16 mm kerf produce a 2.84 mm nominal path gap. Do not enable a second compensation in downstream software.

Inputs use millimeters with up to three decimals. Thickness 0.5–25, kerf 0–2, step 0.005–0.5 and depth 3–60. The tool rejects drawn gaps below 0.25 mm. It assumes uniform symmetric kerf. Physical tolerances, shrinkage, taper and material suitability remain untested.

## Verify or contribute

With Node.js 22 or 24, run `node --test test.cjs` and `node scan.cjs` in the extracted directory. The checks use built-in modules. To host a copy, serve this directory as static files over HTTPS. No server-side code or environment variables are needed.

See [Contributing](CONTRIBUTING.md), [security and privacy](SECURITY.md), [licenses](DEPENDENCIES.md) and the [change log](CHANGELOG.md).

Foldframe is the project label. Development included AI assistance. Released under the [MIT license](LICENSE).
