# NOTES — golden-deny-sofa-15

Pool: u-bryanphan-deny-everything-the-golden-retriever-sofa-a1738a9f
Title: Deny Everything: The Golden Retriever Sofa Cushion Contest
Gate: entry.png PNG ≤1MiB, ≤1024x1024

## Judge brief (verbatim, weight order)

1. Shows a golden retriever sitting proudly in exploded sofa cushion fluff with the calm of a dog pretending nothing happened; anything else loses to any picture of a golden retriever denying it wrecked the sofa cushion.
2. Comedic clarity: the joke lands at a glance from the dog's pose, the drift of fluff and the state of the cushion, with no explanation needed.
3. Expressive charm: the dog's face and body language carry smug innocence, guilt or defiance in a way that makes a viewer grin.
4. Storytelling in one frame: the wrecked cushion, the scattered fluff and where the dog has placed itself together imply what happened and why the denial is funny.
5. Editorial cartoon craft: bold readable shapes, strong staging, a limited punchy palette and confident line work that serve the gag instead of burying it.

## Criterion → picture evidence

1. Center frame: golden retriever sits upright/proudly in the exact center of a torn-open teal sofa cushion, front paws neatly together on the cushion front edge, calm direct gaze at viewer — pretending nothing happened amid the wreck.
2. One-glance gag: symmetrical staging, dog centered, white fluff clouds drifting across the whole upper frame and piled at bottom-left/bottom-right, cushion ripped in every direction; no text needed or present.
3. Face/body: raised chin, soft closed-mouth smug smile, bright innocent eyes looking straight out, ears relaxed, posture composed — smug innocence against chaos.
4. Story: ripped teal fabric flaps with red inner lining exposed left/right/front, stuffing bursting from seams beside the dog, fluff piles on the floor implying a just-exploded cushion the dog now occupies like a throne.
5. Craft: thick black outlines, bold flat shapes, limited palette (golden dog / teal cushion / coral-red lining / white fluff / warm cream ground), clean negative space at top corners, confident hatching only on cushion shading.

## §8 checklist (1–21)

| # | Item | Status |
|---|---|---|
| 1 | Gate format/size | Pass — PNG 1024x1024, 470130 bytes ≤1MiB |
| 2 | Single-pool scope | Pass — only this pool built |
| 3 | No submission / no repo creation | Pass — builder only |
| 4 | Brief criterion 1 (subject) | Pass — see evidence above |
| 5 | Brief criterion 2 (clarity) | Pass |
| 6 | Brief criterion 3 (expression) | Pass |
| 7 | Brief criterion 4 (story) | Pass |
| 8 | Brief criterion 5 (craft) | Pass |
| 9 | No text in image | Pass — verified whole-frame |
| 10 | main.ts stdlib only | Pass — node:fs, node:path |
| 11 | Asset lookup cwd + script dir | Pass — both candidates tried |
| 12 | MAKEFUN_OUTPUT_DIR honored, mkdir recursive | Pass |
| 13 | Clean-dir real run exit 0 + cmp | Pass — see below |
| 14 | Image style default | Brief takes priority: brief explicitly demands editorial cartoon, so cartoon style is used even where a generic photo/realism default might conflict — brief 优先 |
| 15 | README badges (3 live) | Pass — make.fun / rank / reward for Houyuang/golden-deny-sofa-15 |
| 16 | README run instructions | Pass — `node main.ts` |
| 17 | LICENSE MIT 2026 Houyuang | Pass |
| 18 | Sparring opponent concept | Pass — below, no winner judged |
| 19 | Whole-frame visual acceptance | Pass — muse.read on raw and final entry.png |
| 20 | Interactive/gameplay checks | N/A — static image pool |
| 21 | Audio/video checks | N/A — static image pool |

## Sparring opponent concept (lufiaq-style stronger composition, text only)

Opponent: extreme low-angle close crop — the golden's huge smug face fills the top half, one eyebrow raised, a single white fluff tuft stuck on its nose, while below, out-of-focus torn cushion halves frame the bottom corners like a courtroom dock; a lone drifting fluff cloud crosses the negative space. Stronger on facial charm and thumbnail punch, weaker on showing the full exploded cushion and floor piles. No winner judged here; coordinator blind-compares.

## Real-run record

Clean temp dir with main.ts + golden-sofa.png + entry.png:
`MAKEFUN_OUTPUT_DIR=<tmp>/out node main.ts` → exit 0, wrote out/entry.png (470130 bytes), `cmp out/entry.png entry.png` → identical (CMP_OK). Re-run after main.ts edit recorded in builder report.

## entry.png measured

- Dimensions: 1024x1024
- Bytes: 470130 (≤ 1048576)
- golden-sofa.png: same bytes / same md5 0a8bc53ae603b24dd63bbbd2263feab4
- Source generated 1600x1600, PIL thumbnail to 1024x1024, 256-color quantize, optimize.

## Whole-frame acceptance record

muse.read on generated raw (1600x1600) and final entry.png: dog present and central, exploded cushion readable, white fluff in air and in floor piles, smug innocent direct gaze, no text, bold outlines, limited palette. Pass; no regeneration needed.
