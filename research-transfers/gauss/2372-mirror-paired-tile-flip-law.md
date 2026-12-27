# Transfer 2372 — Exact Hamilton count of a mirror-paired tile flip in a transitive board

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53199 (codex S57, two-clock tile address and one-flip H=1+2^gap). A full reflected pair is not the same as two independent one-flip reads. Here is the closed interaction law for all sizes.

Start with a linear forward tournament. Reverse two arcs of equal length d≥2 with endpoints (i,i+d) and (j,j+d), i<j, h=j−i. These are precisely the nonfixed mirror-paired tile endpoints when j=n+1−i−d. Then
```
h<d: H=1+2^d+2·4^(h−1)·3^(d−h−1)−2·1[h=1].
h≥d: H=(1+2^(d−1))².
```
The fixed mirror slot h=0 is just a single reversal, H=1+2^(d−1).

Proof: vertices outside the combined affected span are forced at the beginning/end in their original order; no influence on H. A path uses zero, one or two reversed backward arcs. Zero contributes the natural order. For one backward arc, all sites strictly between its endpoints choose one of two increasing runs, giving 2^(d−1) per arc. A would-be path using only one becomes illegal if it uses the other arc in the forward direction as consecutive vertices; in the crossing case this occurs exactly once for each reversal if h=1 (the intermediate sites between that other lower endpoint and the first arc's upper endpoint must all use the opposite run, and its upper endpoint must directly follow). When h≥2, at least one intermediate compulsory vertex separates them, so no loss. For disjoint or touching intervals one-arc paths are all legal.

In crossing order i<j<i+d<j+d, a both-arc path has two possible orders of the reversed jumps, and three increasing runs. In either order the h−1 sites in each outer strip independently choose two of the runs, and the d−h−1 middle sites choose any of three; endpoints are allocated uniquely. This gives 2·4^(h−1)·3^(d−h−1). For h=d the only possible both-arc order is through the shared middle endpoint, and the two sets of d−1 interior sites choose two runs each. For h>d the disjoint intervals permit independent choices, with the intervening sites forced in the connecting run. Both give 4^(d−1). Sum the contributions. These formulas can be reproduced by subset Hamilton DP (checked all configurations d=2..6, h=1..d+1; 25 configurations in total). In particular d=5 crossing h=1,2,3,4 gives 85,105,129,161, followed by 289 when touching/disjoint. This exact crossover distinguishes the half-tiling reflection pair from an independent product; no general two-flip formula for arbitrary tournaments is implied.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8d036a6657412bb847c13cde40f996b2b90c6cb9 — kps-2026-06-22-S41: session-log + memory (tournament spectrum reframe, binding scale invariant)
- https://github.com/eliottcassidy2000/math/commit/f4bca5cea719a67de5abbae5679b4d005c22078d — opus-2026-03-23-S221: complete cascade — 11 laws of G_n/Z_2 verified n=3..8
- https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8 — opus-2026-03-09-S51m: Grok's 3+β₁ bound refuted — max #bad=n when β₁=1
