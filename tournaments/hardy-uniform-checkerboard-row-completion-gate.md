# Uniform row-completion gate for the primitive checkerboard cycles

This answers the user's question following [the sharp marginal-invisible support census](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da). Use [Lagrange's directed-triangle gates](https://github.com/eliottcassidy2000/math/commit/662d7d8cec5e10011589722e242b5d01fe3e8ec4) as the first step. The second step has a uniform local formula, verified directly without any rank search.

## Local lemma
Suppose the integral primitive 3-cycle has, in a particular middle return fiber x→j (x on B, j on A), the ABAB difference
```
s (i x j k − i x j l),  s∈{+1,−1}.
```
Assume x→k→l is a directed path of the B triangle (reorder k,l and negate s if needed), and choose another retained A vertex i'≠i with i'→j. In the anti-aligned matching graph i'≠j, k,l≠x, and k,l are not the mate of any middle A other than j, so the word w=i' x j k l is allowed. All its regular faces are also allowed:
```
∂w = x j k l − i' j k l + i' x k l − i' x j l + i' x j k.
```
The first, second and third terms are BABB, AABB, ABBB. Its last two terms are the only ABAB faces. Consequently replacing z by z−s∂w adds the opposite row with exactly the same two column marks and no other ABAB terms. Its ABAB fiber is now the 2×2 checkerboard with rows i,i', columns k,l. Since w belongs to Ω4, this changes neither the integral class nor its primitive pairing. If the original fiber had no other ABAB coefficients, both marginals vanish on the new fiber; any number of independent such fibers may be repaired sequentially, because the other three faces are not ABAB and no BABA term is introduced.

## Apply uniformly to all five offsets
The first-stage triangle templates are the cited Lagrange table. In every nonempty difference the original i is an outneighbor of j, while at least one other in-neighbor i' remains because precisely one A vertex is deleted from a regular R5 of indegree2. In the B triangle, k is the successor of x and l is its predecessor. Thus the local lemma applies with no search beyond selecting any surviving in-neighbor of j. After deleting A0 and B_(5+j_offset):
- Offset0: subtract ∂49167 and ∂18296.
- Offset1: no alternating repair needed.
- Offset2: subtract ∂49168.
- Offset3: subtract ∂17395.
- Offset4: no alternating repair needed.

The resulting signed ABAB supports are 8,0,4,4,0. This exactly attains the previously proved sharp minimum under the simultaneous marginal-zero requirement, now by a uniform extension of the triangle construction. Total chain supports are 23,12,16,16,12. The explicit support in offset2 is smaller than the earlier 21-term witness, though we do not assert total support minimality.

## Exact direct output
The following records include all chain coefficients, added boundary words and ABAB sectors.
```json
[{"j":0,"corrections":[["49167",-1],["18296",-1]],"terms":23,"abterms":[["2917",-1],["2916",1],["4826",-1],["4829",1],["4917",1],["4916",-1],["1826",1],["1829",-1]],"chain":[["1267",1],["1279",1],["2479",1],["2496",1],["4179",1],["2417",1],["2416",-1],["2967",1],["2917",-1],["2916",1],["4126",1],["4129",-1],["4896",1],["4826",-1],["4829",1],["4167",1],["4967",-1],["4917",1],["4916",-1],["1296",1],["1896",-1],["1826",1],["1829",-1]]},{"j":1,"corrections":[],"terms":12,"abterms":[],"chain":[["1257",1],["1278",1],["2457",1],["2478",1],["2485",1],["4157",1],["4178",1],["4185",1],["2385",-1],["1385",1],["1235",1],["1238",-1]]},{"j":2,"corrections":[["49168",-1]],"terms":16,"abterms":[["3918",-1],["3916",1],["4918",1],["4916",-1]],"chain":[["1356",1],["1368",1],["1385",1],["3456",1],["3485",1],["4156",1],["4185",1],["3418",1],["3416",-1],["3968",1],["3918",-1],["3916",1],["4168",1],["4968",-1],["4918",1],["4916",-1]]},{"j":3,"corrections":[["17395",-1]],"terms":16,"abterms":[["4735",-1],["4739",1],["1735",1],["1739",-1]],"chain":[["1257",1],["1279",1],["1295",1],["2457",1],["2479",1],["2495",1],["4157",1],["4179",1],["4135",1],["4139",-1],["4795",1],["4735",-1],["4739",1],["1795",-1],["1735",1],["1739",-1]]},{"j":4,"corrections":[],"terms":12,"abterms":[],"chain":[["1257",1],["1278",1],["2457",1],["2478",1],["2485",1],["4157",1],["4178",1],["4185",1],["2385",-1],["1385",1],["1235",1],["1238",-1]]}]
```
Standalone verification: use the same 10-vertex anti-aligned board, generate regular boundary by signed deletion with adjacent equality discarded, confirm each chain path and added word/face is allowed and avoids the two deleted labels, sum boundary coefficients to zero, and sum ABAB coefficients by first-three and last-three vertices to obtain zero in every column and row. These direct integer checks all pass. The primitiveness follows algebraically from the original triangle templates (or the [one-cell direction-refined dual](https://github.com/eliottcassidy2000/each-problem/commit/795c870975cb492f2ee6d600df89ea1f9eeb1d16)), because we added actual Ω4 boundaries, not just raw symbolic boundaries in a supergraph.

Three archive roots: S48 inclusion rather than seesaw, S51 normalized cocycle, S306 literal perfect-matching receiver. This is a genuine local repair mechanism preserving the third homology class and killing both marginals. It does not generalize automatically to arbitrary returns or larger circular shores.
