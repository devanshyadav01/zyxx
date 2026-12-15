# ZYXX visual comparison

44 viewport and page pairs were inspected in Chrome at device scale 1. The final set includes 348 individual ZYXX sections. The local comparison viewer at `audit/index.html` opens directly from disk in the original D: project. Select a page, viewport and section to compare images. The full dimension table is in [geometry.md](audit/geometry.md).

## Homepage measurements

| Width | Yumix height | ZYXX height | Change | Hero change | Button pixels above tolerance |
|---:|---:|---:|---:|---:|---:|
| 1440 | 11043 | 11043 | 0 | 0 | 79 / 13846 |
| 768 | 14864 | 14868 | 4 | -0.04 | 27 / 6396 |
| 390 | 18415 | 18372 | -43 | 0 | 264 / 6396 |
| 1920 | 11043 | 11043 | 0 | 0 | 79 / 13846 |
| 1280 | 11043 | 11043 | 0 | 0 | 79 / 13846 |
| 1024 | 10937 | 10841 | -96 | 0 | 311 / 13846 |
| 430 | 18503 | 18460 | -43 | 0 | 239 / 6396 |
| 375 | 18308 | 18266 | -42 | 0 | 262 / 6396 |

All lengths are CSS pixels. For the raster sample, the test compares the reference-position interiors of the Explore Menu button and, on desktop, the header Contact Us button. It omits the outer 3–4 px to reduce JPEG edge noise. A pixel counts as different when any RGB channel changes by more than 32 levels. The sample deliberately excludes photographs, logos, ratings and venue copy. It measures these controls only. It cannot establish a site-wide similarity percentage.

## Corrections and remaining differences

- The first desktop capture measured 11,088px against 11,043px. Shortening a wrapping menu heading, matching story title line height and restoring footer spacing brought the final desktop height into line.
- The second pass moved the mobile FAQ above its illustration, restored the stacked newsletter photos, adjusted mobile nav spacing and brought the hero copy and call to action to the measured positions. The last pass removed a visible photo edge on wide displays and stacked the dish information at tablet widths.
- The ZYXX wordmark, venue details, menu, unverified offer and review replacements, and illustrative photos differ intentionally. In place of fabricated reviews the carousel shows descriptions from ZYXX. Instagram cards open the supplied account. The About media area uses a slideshow.
- Different text lengths still change some sections, particularly near 1024px, in long item names, and on news and dish pages. The policy pages use short operational notes pending approved legal text. The style guide demonstrates the implemented brand and components.
- Reference screenshots use the published Yumix site. The capture script settles or reveals animated wrappers when full-page capture would otherwise hide them. Local comparison uses reduced motion. Separate normal-motion tests check interactions, with screenshots under audit/states. Animation curves and timing remain approximations.
- Linked templates were sampled at 1440, 768 and 390px with representative entries for category, dish and article pages. The smoke test checks local asset and link targets across all exported HTML. External frames are isolated during offline QA, so the map and external sites require a live connectivity check. Test widths emulate responsive layouts in Chrome. Physical devices and Safari were not tested.
