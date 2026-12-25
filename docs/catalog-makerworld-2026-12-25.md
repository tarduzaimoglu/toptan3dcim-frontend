# MakerWorld product register – 2026-12-25

Only the two approved models below are added. NFC was not approved and is not included. The official Bambu design records (links below) were checked on 25 December 2026: both report original designs, with no upstream model disclosed. The creators explicitly authorize commercial sale of physical prints. Digital-production files were not downloaded, stored, distributed or reuploaded. Free file access alone is not evidence of physical print sale rights; verify the source terms remain valid at fulfillment. No third-party creator photo is reused because separate commercial photographic-use permission was not established.

## Check engine keychain
- OrangeSs, **Check engine keychain**, MakerWorld 680898, https://makerworld.com/en/models/680898; official public metadata https://api.bambulab.com/v1/design-service/design/680898 . CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/. Creator explicitly allows selling physical prints.
- The catalog keychain offered is source plate 2, a generic engine warning icon with a separate keyring hole. Gallery detail also displays the source plate 1 large icon (without separate keyring hole) for comparison, not as a guaranteed keyring-ready variant. Source plate 3 is not featured. Decorative item, no diagnostic function or automotive brand. Confirm ring fit, physical dimensions, material and durability with a sample before confirming fulfillment; do not assume that the ring is included.
- P1S compatibility profile 801268570 reports 7 g / 31m05s total over three plates. The actual offered plate 2 report is 2 g / 9m12s; a source estimate, not measured, no support or production time promise. One color, no AMS.
- Quote-only source SKU makerworld-680898; slug motor-ariza-lambasi-anahtarlik; category arac-anahtarlik; min quote quantity 12.

## Book page holder
- Tinker Link, **Book page holder Free to sell**, MakerWorld 3470075, https://makerworld.com/en/models/3470075; official public metadata https://api.bambulab.com/v1/design-service/design/3470075 . CC BY-ND 4.0 https://creativecommons.org/licenses/by-nd/4.0/. Creator explicitly authorizes commercial sale of unchanged physical prints free of membership, not reupload/resale of digital files; preserve source credit. Do not distribute derivative models or alter the manufacturing geometry.
- Two source plates are different thumb openings (same external form); fit depends on finger and book, confirm sample rather than promise universal compatibility. Creator describes flat support-free printing, no AMS. Source profile 1082594537 reports 13 g / 31m29s combined for both plates (slicer estimate, not measured).
- Quote-only source SKU makerworld-3470075; slug tek-elle-kitap-sayfasi-tutucu; category islevsel; min quote quantity 12, not a price.

## Media provenance
Independent studio-style digital renders of the exact public low_compression_glb preview geometry only. Imported GLB mesh is unchanged; units converted for scene placement, camera, lighting, FDM surface shading and material color depict illustrative production, not a photograph, fabricated sample, guaranteed finish or color option. The product copy and gallery disclose the renders explicitly. Original PNG 1280px reserved for explicit zoom; regular gallery and thumbnails use WebP (1280px, 500px). The original GLB previews are not included in the repository; these are SHA-256 values for validation of source geometry used.

- 585d6b4ac09b11d9c687e4617d6495b6a9be0e323b69399dd65125f656fdb8fe 680898 input_plate_1.glb
- 67da317e5adf276b2b05bc7bc23c04ba331d933b29c3d892608c8edbaa56a6c6 680898 input_plate_2.glb
- 17fa5106ae6a29423f1ef72c3d50cadd73e08dca0e8a095ce40c5a15e6987f70 3470075 input_plate_1.glb
- f300c3363909e52cb13a10df06a9d21d2533553a0846d3669dc00d21c259fc0f 3470075 input_plate_2.glb

## Checkout / migration
Source-only quote records follow the existing merge mechanism; prior 84 products preserved. Before reintroducing membership/priced checkout, migrate both entries and matching media into Strapi while preserving source attribution, then use approved verified real price, stock, variants and CMS IDs. No price, stock, print-time, shipping or hardware promise; actual production must use the original fulfillment links and sample validation. No new paid license or commercial charge.

### Original independent render SHA-256 checksums
- f2ba6d59750ace371d4c9695e55318b006bc539698f034a980a1e29d69cfe5ab  public/catalog-media/makerworld/check-engine-keychain-v1-detail-original.png
- a5d0e04ad93601ad01639e219c9b4abe12829c4203845530ff00e41febeadc4a  public/catalog-media/makerworld/check-engine-keychain-v1-original.png
- c5a55ab0e95606ee5623e17d4be2e49102d17b1e80c03e7cce0d9dd81ca314b1  public/catalog-media/makerworld/book-page-holder-v1-detail-original.png
- a1b5f20fe86b76e2134532a01244b77afe4bf37b895dadf52c6af93b419501e0  public/catalog-media/makerworld/book-page-holder-v1-original.png

### Book-holder gallery refinement (v2)
The unchanged original preview mesh is re-rendered with stronger visible FDM surface characteristics: illustrative 0.28 mm deposited-layer rhythm, top-surface paths, contrast and directional lighting. No manufactured sample is claimed. The v1 URLs remain available but the gallery uses v2 files to avoid cached media. The Check Engine product and imagery remain unchanged.

- 6848aa6145d42714a02eb22baf531edca9eaed59a2d3683cfe2a18be6d1da7a9  public/catalog-media/makerworld/book-page-holder-v2-detail-original.png
- e12b21149cfecfe2ea7e1dd2a154ecdd5c9aa46845e9847cb68fbf2288093605  public/catalog-media/makerworld/book-page-holder-v2-original.png

## Quote minimum based on a full P1S plate — 25 Dec 2026
Tardu requested the minimum order to be the largest verified way to arrange the product on the stock Bambu Lab P1S 256 × 256 mm plate. The two local records previously used placeholder min 12. Public GLB projected triangle unions (no production file download) were scaled to millimetres. Internal holes were filled for packing clearance only; true product geometry and rendering remain unchanged. 0.03 mm conservative outline buffer plus at most 0.025 mm polygon simplification, 3 mm edge margin and 3 mm minimum part separation, 3 mm buffer around left-front stock exclusion (18 × 28 mm) and 3.5 mm around stock start prime path (x18→240 y1, right turnaround y11, x239.5→18 y1.5). Flat same-layer print, no AMS, no brim or individual per-part skirt assumed. The installed P1S 0.4 nozzle profile and start G-code were inspected, and stock profile reference: https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/machine/Bambu%20Lab%20P1S%200.4%20nozzle.json .

| Model / source plate | True preview footprint (mm) | Verified feasible pieces | Closest buffered separation (mm) | Row pitch (mm) / columns |
|---|---|---:|---:|---|
| 680898 plate 2 (small, dedicated eyelet) | 37.63 × 26.84 × 2.50 | 49 | 3.046 | 29.95/22.30 alternating, columns 40.75, stagger 13.58 |
| 3470075 plate 1 (small thumb opening) | 97.91 × 33.87 × 10.00 | 20 | 3.038 | 22.40, columns 101.00, stagger 50.50 |
| 3470075 plate 2 (large thumb opening) | 97.92 × 33.86 × 10.00 | 20 | 3.078 | 23.15, columns 101.05, stagger 58.95 |

Search used row/lattice candidates in multiple orientations and alternating rotations, stagger/spacing/registration, exact polygon containment and pairwise 3 mm clearance for every selected instance. 49/20/20 is a verified feasible maximum found under the tested conventions, not a proof of global optimum or a physical/slicer print run. For production load the original licensed production design at source and inspect the actual slicer footprint/prime path, actual material/profile, bed adhesion, and sample verification; the analytical map does not distribute model files or direct G-code. See [plate map](p1s-moq-2026-12-25.png) and [placement lower-left reference coordinates](p1s-moq-2026-12-25-positions.csv). No prices or delivery times were changed. Shared exact min rules also clamp stale saved anonymous cart rows for these two source IDs only.

## Authorized supplementary designer photos
Tardu confirmed that both designers explicitly allow their original photos to be used (25 Dec 2026, 11:54 TRT). The established independent studio covers and prior renders remain as before. The original photo bytes are preserved for explicit zoom; standard display is WebP (up to 1280px) and card/thumbnail WebP (up to 500px) with resize and EXIF orientation only. Photo descriptions/alt/captions distinguish creator photos from digital model renders and do not claim Toptan3Dcim physical samples or exact color availability. No rejected generated lifestyle images are included.
- OrangeSs source comparison photo: https://makerworld.bblmw.com/makerworld/model/USe1c5524708a9c6/design/2024-10-04_6164033b0a2cb8.jpg ; exact small eyelet SKU is lower-left; the other two are comparison variants. The original larger ringless hand/vehicle image is omitted to avoid misrepresentation.
- Tinker Link source use photo: https://makerworld.bblmw.com/makerworld/model/US79f42b59cbe31e/design/b81fe7ea41ba3fa8.png ; thumb through centre and wings touch opposing open book pages.
- Tinker Link source batch photo: https://makerworld.bblmw.com/makerworld/model/US79f42b59cbe31e/design/b2e9b9cbb44a9aef.jpeg ; original examples of colors/variants, not confirmed stock.

Original photo SHA-256 hashes:
- 0361cafae454d680968603fe6566011e1e16469f92cd89a3dbf9ac8932d8add8  public/catalog-media/makerworld/check-engine-keychain-source-comparison-original.jpg
- 589dad695d9387d7fc19ab7b6b7731faf85de188830a70542beb9bed517ce938  public/catalog-media/makerworld/book-page-holder-source-use-original.png
- 44357732b360725b01b76215a5d4e6f8829a80eb4255f8b70dec015a5eacff96  public/catalog-media/makerworld/book-page-holder-source-batch-original.jpg
