# Eight-vertex high-symmetry self-converse census

Source [Klein S83](https://github.com/eliottcassidy2000/math/commit/27b5899cf40e0094a1fb79aad7208fbbdb8043c2). The archived conjecture predicts that the full physical tile-face rank excess counts self-converse classes with |Aut|>n. At n=8 the predicted number is exactly FOUR, all automorphism order9. This is a prediction input, not a proof of rank excess.

Completeness of targeted enumeration: every automorphism group of a tournament has odd order (an involution exchanges two vertices, impossible). If 7 divides its order, Cauchy gives a 7-cycle. If 9 divides its order a Sylow 3-subgroup of order 9 in S8 is conjugate to two independent 3-cycles, so it contains a double 3-cycle. In the remaining case |G|>8 divides 3*5, hence is15, necessarily cyclic, and contains a disjoint 5+3 permutation. (Groups of order15 are cyclic by both Sylow counts.) Thus the fixed boards under those three representative permutations cover all relevant unlabeled classes.

Enumerate orbits on unordered arcs, freely orient one representative and propagate along the action. For double3 (0 1 2)(3 4 5), 7-cycle (0…6), and 5+3 (0…4)(5…7), the numbers of boards are respectively 1024,16,16. Canonicalize every board by sorting vertices first by outdegree, then minimizing the upper-triangle bitmask over permutations within equal-score blocks. Count minimizers to obtain |Aut|. Compare the canonical mask of the converse. Exact histogram of retained classes:
- order9: 12 non-self-converse, 4 self-converse.
- order15: 2 non-self-converse.
- order21: 2 non-self-converse.
All 20 canonical masks and [aut order, self-converse] values (bit order lexicographic (i,j), i<j, 1 means i→j):
```json
[[67125248,[9,false]],[96748288,[9,false]],[10918144,[21,false]],[67109120,[9,false]],[67132417,[9,false]],[67109128,[9,false]],[10367302,[9,true]],[67108866,[9,true]],[8388864,[9,true]],[70787334,[9,false]],[96485898,[9,false]],[10232070,[9,false]],[600626,[21,false]],[8388610,[9,false]],[8388928,[9,true]],[12329222,[9,false]],[10485762,[9,false]],[524290,[9,false]],[19922946,[15,false]],[67109388,[15,false]]]
```
The four SC masks are 10367302,67108866,8388864,8388928. The high-symmetry census is exact; the correlation with flip-rank remains conjectural. It explicitly keeps the permutations that commute with Cayley U, rather than its eigenvalues.