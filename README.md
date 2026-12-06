# Learn SuperNova

This is the learning and use guide for [SuperNova](https://github.com/raf212/SuperNova/tree/develop). On this site, each lesson explains a concept, traces its implementation, or gives an exercise. SuperNova’s own manuals cover compilation, drivers, and dependencies.

## Preview and publish

The site is plain HTML, CSS, and JavaScript. Open `index.html` directly or run `python -m http.server 8000` in this directory. For GitHub Pages, put this directory’s **contents** at the root of the `Learn-SuperNova` repository. Set Pages to deploy from the chosen branch and `/ (root)`. Keep `.nojekyll`. If the project repository is renamed, update the base path in `404.html`.

## Where to edit

| Source that changed | Lesson or site code |
| --- | --- |
| `core/src/AdaptivePackedCellContainer/` | `core/src/AdaptivePackedCellContainer/index.html` |
| `core/src/NeuromorphicTimeSpace/` | `core/src/NeuromorphicTimeSpace/index.html` |
| `core/src/Models/ModelIR/` | `core/src/Models/ModelIR/index.html` and `Runtime/DenseMutation/index.html` beneath it |
| `core/src/SuperNovaComputeManager/` | `core/src/SuperNovaComputeManager/index.html` |
| `core/src/Models/Dense/` | `core/src/Models/Dense/index.html` |
| `core/src/Models/GHGF/` | `core/src/Models/GHGF/index.html` |
| `integrations/pytorch/` and `core/bindings/` | `integrations/pytorch/index.html` |
| `core/tests/` and `external/UseCase` | `core/tests/index.html` |
| Project design and planned work | `core/index.html` and `research/index.html`, respectively |
| Package publication | `index.html` |
| Tracked paths | `guide/source.html` |
| Styles, interactions, lesson search | `assets/css/site.css`, `assets/js/site.js`, `assets/js/search-data.js` |

The `learn/` directory holds redirects for the old lesson addresses. Shared navigation is static in the HTML so it works without JavaScript. When adding or renaming a lesson, update the sidebars, search metadata, and adjacent-lesson links. Paths are relative to each page to support hosting under the GitHub Pages project prefix.

## Review against develop

This edition uses SuperNova develop commit [`98195c12`](https://github.com/raf212/SuperNova/tree/develop). The main navigation links to live develop. Lesson citations link to the reviewed commit, and the source atlas marks pinned submodules separately.

When advancing the reviewed revision, use `git ls-files` from the new checkout to update the atlas. Follow changes from the public headers through the implementations, then confirm any changed example using the matching backend and inputs. Update the footer revision and the relevant source links. Keep the homepage focused on installation when verified packages are available.

The official SuperNova logo comes from `docs-source/SuperNova.png` in the upstream repository. The small icon is a resized rendition of that asset. See [NOTICE](NOTICE) and [LICENSE.txt](LICENSE.txt).
