# Transfer 1334 — audited ordinary and merged transition orbit taxonomy
Source https://github.com/eliottcassidy2000/math/commit/0c3f64a209a1cd40f45155afd3176d3395c55b65 (S246 retains inconsistent counts: 16 versus 14 at n5 self-loop, formula conjectured beyond n6). Exact independent full labeled replay for n3..7 distinguishes directed self-line count L from undirected loop-orbits (L+R)/2, where R is the number of directed marked orbits fixed by endpoint reversal. These are different even for the transitive class.

Algorithm: enumerate all bitmask orbits under S_n, and separately under S_n×C2. For each representative T, list acting elements g with gT=T to generate a disjoint-set union on named arc coordinates e, since oriented transition orbits above that class are arc-orbits under its stabilizer. For each representative arc orbit compute class of T^e; count D (all directed transition orbits), L (source=target class), and number of distinct nonloop pairs E. Determine R by marking every e for which an acting element sends T→T^e while fixing the unordered coordinate e; count marked stabilizer arc-orbits. This is the fixed point condition of endpoint reversal. Then undirected edge-orbits U=(D+R)/2, undirected self-loop orbits=(L+R)/2, and parallel excess U−loops−E. Every calculation is integer.

```json
[
 {
  "n": 3,
  "merged": false,
  "V": 2,
  "E": 1,
  "D": 4,
  "L": 2,
  "R": 2,
  "U": 3,
  "loops": 2,
  "excess": 0
 },
 {
  "n": 3,
  "merged": true,
  "V": 2,
  "E": 1,
  "D": 3,
  "L": 1,
  "R": 1,
  "U": 2,
  "loops": 1,
  "excess": 0
 },
 {
  "n": 4,
  "merged": false,
  "V": 4,
  "E": 5,
  "D": 16,
  "L": 6,
  "R": 4,
  "U": 10,
  "loops": 5,
  "excess": 0
 },
 {
  "n": 4,
  "merged": true,
  "V": 3,
  "E": 3,
  "D": 10,
  "L": 4,
  "R": 4,
  "U": 7,
  "loops": 4,
  "excess": 0
 },
 {
  "n": 5,
  "merged": false,
  "V": 12,
  "E": 30,
  "D": 88,
  "L": 16,
  "R": 12,
  "U": 50,
  "loops": 14,
  "excess": 6
 },
 {
  "n": 5,
  "merged": true,
  "V": 10,
  "E": 21,
  "D": 52,
  "L": 8,
  "R": 6,
  "U": 29,
  "loops": 7,
  "excess": 1
 },
 {
  "n": 6,
  "merged": false,
  "V": 56,
  "E": 290,
  "D": 704,
  "L": 58,
  "R": 48,
  "U": 376,
  "loops": 53,
  "excess": 33
 },
 {
  "n": 6,
  "merged": true,
  "V": 34,
  "E": 143,
  "D": 368,
  "L": 42,
  "R": 40,
  "U": 204,
  "loops": 41,
  "excess": 20
 },
 {
  "n": 7,
  "merged": false,
  "V": 456,
  "E": 4086,
  "D": 8912,
  "L": 324,
  "R": 296,
  "U": 4604,
  "loops": 310,
  "excess": 208
 },
 {
  "n": 7,
  "merged": true,
  "V": 272,
  "E": 2123,
  "D": 4584,
  "L": 162,
  "R": 148,
  "U": 2366,
  "loops": 155,
  "excess": 88
 }
]
```
At ordinary n5 L=16 directed but loops14, excess6, exactly explaining the archived contradiction. At n7 ordinary U4604, loops310, excess208, gap518 (not490). At n7 merged U2366, loops155, excess88. These are separate from ordinary vs merged counts of distinct simple E. The ongoing finite n9 edge value is source-provenance only, not independently replayed here. On the uniformly pinned physical chart old within-type tends to one and strict BLUE tends to zero (1313), not 3/4. This completes the finite audit distinctions without repeating the source's incompatible assumptions.

The stabilizer-based approach is the analogue of Parmenides's adjacent-block kernel: an orbit's types and duplicates are retained before taking scalar totals.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/293bb93a04368a43254c85313df7e45bf325fa74 — oracle-2026-05-15-S2: SC blowup universal score theorem + complete analysis
- https://github.com/eliottcassidy2000/math/commit/2c2c66f7f9bbf087990479cb2e0bd2748b916fe5 — mac-mini-2026-07-06-S6: session start
- https://github.com/eliottcassidy2000/math/commit/4e88a9401adb3d1960053263d9254e8582149053 — opus-2026-10-28-S68: close-out letter (THM-4839, HYP-9437 audited; MISTAKE-691, MISTAKE-693)
