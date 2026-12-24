# Exact minimum failure of vertex-deletion interlacing: order seven in both conflict graphs

Archive transfer 298, actual index34 (raw manifest ordinal35), [kind-pasteur S17](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917). The archive's reported 1324 successful tests do not extend to every board. Both the triangle-only and full odd-cycle packing polynomials have a common seven-site counterexample, while vertex deletion interlaces at every order ≤6.

## Literal witness

Take vertices 0,...,6 and outneighbor rows in bitmask convention:
  [4,1,18,7,75,31,47].
Equivalently:
* 0→2; 1→0; 2→1,4; 3→0,1,2; 4→0,1,3,6; 5→0,1,2,3,4; 6→0,1,2,3,5.

Delete vertex 3. Enumerating cycles from their smallest vertex, the five triangles are
  021,024,243,246,465.
The five pentagons are 02431,02461,02463,02465,24653; the sole heptagon is 0246531. The unique disjoint pair is 021 and 465, both surviving deletion. Thus the two parent and child polynomials are:
* triangle-only P=1+5x+x², Q=1+4x+x²;
* all odd cycles P=1+11x+x², Q=1+6x+x².
At both distinct negative roots r of Q, P(r)=(5−4)r<0 or (11−6)r<0 respectively. Both Q roots lie strictly *inside* the interval between P roots; they do not alternate. This falsifies even weak equal-degree interlacing, not merely a strict version. All four polynomials are individually real-rooted.

## Minimum order

At n≤5 the polynomials have degree ≤1, so interlacing is trivial. At n=6, when parent degree is two, deletion removes all cycles through one site, a clique in the conflict graph, and child degree at most one. Every disjoint pair in the parent has one cycle containing the deleted site (the pair occupies all six vertices) and one avoiding it. For P=1+cx+dx² and Q=1+ux, necessarily d≤u(c−u). Therefore P(−1/u)=(u²−cu+d)/u²≤0, proving interlacing. If u=0 then d=0, as two disjoint cycles cannot both contain the site. Cases with parent degree one are again trivial. This argument works for both graph versions and does not rely on computational classification.

## Exact seven- and eight-site census

At n≤8 every packing has at most two cycles. The compatibility graph is triangle-free, so its edge count d≤c²/4 by Mantel's inequality; hence all the quadratics have real roots. For P=1+cx+dx² and Q=1+ux+bx², d,b>0, set A=cb−du and B=b−d. The sign of P(r_1)P(r_2) on the two Q roots has the sign of
  A²−ABu+B²b.
It is ≤0 iff the roots weakly alternate. This follows by replacing P by its linear remainder over Q, and using Vieta; the denominators are positive. A quadratic parent and linear child are checked by u²−cu+d≤0.

Recursively enumerate all one-site extensions, with canonical mask obtained by sorting score blocks and taking the minimum pair mask over permutations inside tied blocks, as in [pass294](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b). Cycle counts by support are computed via paths rooted at the least vertex, then the packing DP recurs at the least available site. Exact integer resultant signs, not numerical roots, determine failure. Counts on representatives with all named vertices (not vertex-orbit quotients):
| n | classes | marked cards | triangle-only failures | full failures |
|---:|---:|---:|---:|---:|
| 3 | 2 | 6 | 0 | 0 |
| 4 | 4 | 16 | 0 | 0 |
| 5 | 12 | 60 | 0 | 0 |
| 6 | 56 | 336 | 0 | 0 |
| 7 | 456 | 3192 | 14 | 218 |
| 8 | 6880 | 55040 | 164 | 1176 |
All seven-site failures have equal quadratic degrees. The exact failure proportions differ drastically between full and triangle-only models. The smallest coefficient triangle witness above, canonical mask 528386, gives the same physical obstruction in both.

## Structural interpretation

Removing one tournament vertex deletes the entire clique of cycles through it, not one conflict-graph vertex. In the witness, deleting 3 preserves the unique disjoint pair while decreasing the number of singleton cycle choices. Changing the linear coefficient at fixed quadratic coefficient produces root nesting, not interlacing. This is exactly why a clique-removal interpretation alone does not provide the claimed induction. The [earlier archive real-roots refutation](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-025-real-roots-disproved.md) and [ordinary log-concavity failure](https://github.com/eliottcassidy2000/each-problem/commit/85f96046431d4efd6499c11ed5e629a6e17dde8d) are different, higher-order obstructions. This one occurs already when all roots are real.

Three archive lenses: [S17 deletion interlacing](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917), [hereditary seesaw via inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [three deletion moments](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5) similarly show that named deletion data can see an obstruction missed by parent scalar counts. No general real-rootedness claim.
