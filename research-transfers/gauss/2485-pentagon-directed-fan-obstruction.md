# Transfer 2485 — pentagon XOR is not a directed-cycle decomposition; exact forced fan census

Source https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b (mac-mini S37 HYP-2880). The undirected GF(2) identity C5=123 XOR 134 XOR 145 is valid. The proposed identification with a forbidden H=7 triangle-conflict clique needs a direction-preserving lift, which fails already on the same five names. 

For a fan triangulation of any polygon of length at least four, orient each triangular face cyclically in one common tournament. Adjacent fan faces share a spoke, which forces opposite signs relative to the coherent orientation of the triangulated disk: their induced signs on the common spoke must agree with the one physical arc, whereas coherent oriented boundaries induce opposite signs. Every fan face touches the outer boundary, so making the outer cycle directed in the same coherent sense would force every face sign equal. Impossible. Thus the mod-2 XOR cancels internal spokes independently of sign, and cannot be read as the same directed outer cycle.

For the pentagon the exact forced completion law is especially small. Use labels 0..4 and cyclic triangles 012,023,034. Up to global converse, their forced arcs are 0→1→2→0, 0→3→2→0, 0→3→4→0. The remaining three free arcs are 1–3,1–4,2–4. Encode bits of those entries from low to high, bit1=smaller→larger. Exact census over the eight masks:
 mask:    0  1  2  3  4  5  6  7
 c3:      3  4  4  4  4  5  4  4
 c5:      1  2  1  1  2  2  1  1
 H:       9 13 11 11 13 15 11 11

Replay: enumerate all three free arcs; DP[1<<v,v]=1; append every unused out-neighbor to a path, adding its count into DP[newmask,w]. Sum final entries. Count directed triangles by triples and directed 5-cycles by permutations rooted at 0. The table uses literal directed cycles, no relabel quotient.

There is a short structural reason for the ≥9 floor. If 4→1, the forced arcs give the additional directed pentagon 0→3→4→1→2→0, though this is NOT the original outer polygon 0,1,2,3,4. If 1→4, they give the additional triangle 0→1→4→0. Thus the three fan triangles can never be the only odd directed cycles. In the actual order-five odd-cycle packing identity no two nontrivial disjoint odd cycles fit, so H=1+2(c3+c5)≥9. Mask0 attains 9. This pinpoints the missing directed support in the proposed correspondence. It neither disproves the undirected even-graph bijection nor identifies an E_7 metagraph odd hole with a literal polygon.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/c461e011d86c5315e9835fda6c4a39f87019219a — summand graph and recursive tournament counts: a sum of three cycles need not be a complete packing bank
- https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13 — lossy metagraph compression: direction information discarded cannot be inferred from a class read
- https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b — Eulerian polynomial formula: the real directed permutation count is the final check
