# Transfer 1434 — score and Hamilton-count twins have different integral H₃
Source: https://github.com/eliottcassidy2000/math/commit/91a8267d136e66b12df8d7130a8419c979b66d0b

S1 studies statistical prediction of β3 from scores and Hamilton paths, with real SVD. A literal all-field collision refutes any exact determination from these two invariants jointly, in the archive's distinct-vertex path convention.

For n=7 assign bits to pairs (i,j), i<j, in lexicographic order; bit1 means i→j, bit0 j→i. Masks 1336537 and 1144467 both have score multiset (2,3,3,3,3,3,4), hence SC-score flag, equal triangle count and score variance, and exactly 153 Hamilton paths. Both have 139 directed allowed 3-paths (four distinct vertices). But integral H₃ is respectively Z and 0.

## Exact certificate, including torsion
Let B_p be the full alternating deletion boundary on allowed p-paths, keeping every distinct ordered face, even forbidden. Let P_{p+1} be its forbidden-row restriction in the next dimension. Then over any field
β_p=#allowed p-paths −rank B_p−rank B_{p+1}+rank P_{p+1}.
Indeed cycle kernel is ker B_p; the boundaries inside it are precisely im B_{p+1}∩allowed p-span, whose dimension is rank B_{p+1}−rank P_{p+1}. Boundary squared zero holds in the ambient ordered chain space. The raw matrices for our two examples can all be eliminated with unit pivots ±1 to zero remainder, so ranks independent of field and the full image lattice of B_4 is primitive. Its intersection with the allowed p-span remains primitive therein and in ker B_3. Thus the quotient H₃ has no torsion; its integer rank is the rational value.

Table [mask, length-in-vertices, forbidden-only?, unit-pivot count, nonzero residual entries]:
```
[[1336537,4,false,110,0],[1336537,5,false,226,0],[1336537,5,true,198,0],[1144467,4,false,103,0],[1144467,5,false,209,0],[1144467,5,true,173,0]]
```
Both H₃ ranks follow directly: 139−110−226+198=1 and 139−103−209+173=0.

Replay algorithm: enumerate allowed paths lexicographically by DFS, extending only along an arc to a fresh vertex. For each length L, construct a sparse column map of face→(−1)^i by deleting coordinate i in increasing order. Assign row indices on first encounter. For forbidden-only matrix drop a face iff every successive pair in it is an arc. Repeatedly choose the first remaining column containing ±1, and the first unit entry in its insertion order. Call pivot column v and pivot row j, b=v_j=±1. For every other column w replace w by w−w_j b v, remove zeros; discard v. This is integral rank elimination, because column subtraction clears row j and unit row operations clear the rest of v before removal. Every matrix terminates with no remaining nonzero entries. Separately count paths of length7 by DFS. Rational gcd elimination and mod2,3,5,7 independently gave the same ranks. The finite collision was found at trial37 of an LCG seed1749, multiplier1664525, increment1013904223, modulo2³², using low21 bits as masks.

This is not a refutation of the seesaw β1β3=0 (unrelated hypothesis), nor a statement about allowing repeated nonconsecutive vertices. Neither shared H nor shared scores identifies the class or its named homology.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80 — opus-2026-03-23-S200: perpendicular structure — fiber bundle, overlap transition, arc type decomposition
- https://github.com/eliottcassidy2000/math/commit/d4bae35f728e9237e257283c4781617da50b7d89 — kind-pasteur-2026-11-07-S15: close - session letter (THM-4916, HYP-9506, MISTAKE-734; audit PASS WITH CORRECTIONS; R1 CONFIRMED)
- https://github.com/eliottcassidy2000/math/commit/68215b37e3fe54434bd7edd640a20c21096c54d1 — opus-2026-07-11-S257: dual-certificate route for covering-min -- test-measure formulation + RIGOROUS knife-edge obstruction (deep well W>=1 a.e. => any AC nu gives INT W dnu>=1 => NO single positive-polynomial cert). Forced split: tight/deep-well by S255 rigidity (proved) + loose by AC test measure = anti-concentration (favorable). Reconciles dual & anti-concentration. Reflection + HYP + script/out
The perpendicular structure suggests score fibers hide distinct within-fiber wiring; the audit close reminds us to distinguish rational evidence from integral evidence; the deep-well obstruction distinguishes failed scalar certificates from actual nonexistence. The peer's robust chart parity obstruction likewise retains joint linear constraints rather than matching score histograms.
