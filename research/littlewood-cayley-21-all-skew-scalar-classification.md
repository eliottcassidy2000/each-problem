# Complete C7⋊C3 scalar-transfer classification: all 1,024 skew sets

Transfer 319/5413, actual index 55, [KPS S25e](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e). The source discovered one chiral non-circulant VT counterexample and quotes McKay's 22 classes. Here the whole nonabelian Cayley family is independently classified by explicit group orbit and rooted graph isomorphism, and every chiral class is independently shown nonscalar. The normal-connection-set criterion in its mistake log is too strong.

## Full census

Let G=C7⋊C3 as in passes 314–317, label i+7j, multiplication (i,j)(k,l)=(i+2^j k,j+l) mod(7,3). Its 10 ordered inverse pairs are (1,6),(2,5),(3,4),(7,14),(8,17),(9,20),(10,16),(11,19),(12,15),(13,18). A mask bit 1 chooses the first member, 0 the second. All 1024 masks are valid. The 42 group automorphisms (A i+B c_j,j), c=(0,1,3), yield 32 orbits, sorted by sizes: two of size2, two of size6, six of size14, and 22 of size42. A representative key is the smallest mask in its orbit.

Root-fix 0 for comparison of two vertex-transitive Cayley boards. For exact isomorphism sorting, simultaneously refine colors: initially root versus all others; replace each color by its old color and all outneighbor counts to each old color. Reject if either board has a different color multiplicity. If all cells singleton, check every arc under the resulting bijection. Otherwise choose a smallest nonsingleton cell, individualize its first vertex in one board and branch over all vertices of that cell in the other. This terminates and exactly enumerates root-fixed isomorphisms. Repeat on the transpose to test anti-automorphisms.

The 32 group orbits merge to **27 tournament isomorphism classes**: five circulant and 22 noncirculant. Every chiral class is a single 42-mask orbit and has Aut_0=1, so its full automorphism group has order 21. The five circulant classes are self-converse and contain 100 skew sets in total. Only four of these are normal connection sets (the four unions selecting one of the two nonzero inner conjugacy classes and one outside j-class); hence **96 nonnormal skew sets are nevertheless self-converse and scalar**. This directly corrects the claim that a nonnormal connection set cannot be self-converse. Normality characterizes only when the bare inversion map is an anti-automorphism.

For every chiral class no root-fixed anti-isomorphism exists, and by left-translating any candidate to fix the root, no anti-automorphism exists at all. The five remaining classes each admit an explicit regular cyclic permutation, so scalar by the general abelian reflection proof.

## Exact scalar test on all 22 chiral classes

Compute M_01 mod 65521, using two directed endpoint subset DPs through the common 19-site exterior; sum their complementary products with sign (-1)^|S|. All additions and products reduce mod 65521. At these representative labelings the *same fixed pair (0,1)* already gives a nonzero residue for every chiral board. No exhaustive numerical matrix diagonalization or integer extrapolation is required.

| representative mask | all group-orbit keys in class | # skew sets | Aut root order | circulant? | M_01 mod 65521 if chiral |
|---:|---|---:|---:|---|---:|
| 0 | 0, 1016 | 12 | 49 | yes | 0 (theorem) |
| 3 | 3, 1019 | 4 | 1323 | yes | 0 (theorem) |
| 8 | 8 | 42 | 1 | no | 28659 |
| 11 | 11, 507 | 28 | 3 | yes | 0 (theorem) |
| 24 | 24 | 42 | 1 | no | 6835 |
| 25 | 25 | 42 | 1 | no | 17574 |
| 26 | 26 | 42 | 1 | no | 59499 |
| 27 | 27 | 42 | 1 | no | 26793 |
| 56 | 56 | 42 | 1 | no | 46290 |
| 57 | 57 | 42 | 1 | no | 5374 |
| 58 | 58 | 42 | 1 | no | 35348 |
| 59 | 59 | 42 | 1 | no | 6653 |
| 88 | 88 | 42 | 1 | no | 33415 |
| 89 | 89 | 42 | 1 | no | 32630 |
| 91 | 91, 187 | 28 | 2187 | yes | 0 (theorem) |
| 92 | 92, 188 | 28 | 3 | yes | 0 (theorem) |
| 120 | 120 | 42 | 1 | no | 19231 |
| 121 | 121 | 42 | 1 | no | 60147 |
| 122 | 122 | 42 | 1 | no | 30173 |
| 123 | 123 | 42 | 1 | no | 58868 |
| 184 | 184 | 42 | 1 | no | 32106 |
| 185 | 185 | 42 | 1 | no | 32891 |
| 248 | 248 | 42 | 1 | no | 58686 |
| 249 | 249 | 42 | 1 | no | 47947 |
| 250 | 250 | 42 | 1 | no | 6022 |
| 251 | 251 | 42 | 1 | no | 38728 |
| 504 | 504 | 42 | 1 | no | 36862 |

The five positive cyclic certificates are given below as an ordered 21-cycle of actual vertex labels starting at 0. Check each successive rotation preserves all 441 adjacency entries. The circulant connection set in cycle-index labels is also recorded:
- Key 0: cycle (0,7,14,2,11,15,4,8,16,6,12,17,1,9,18,3,13,19,5,10,20); steps {2,5,6,8,9,11,14,17,18,20}.
- Key 3: cycle (0,7,14,2,11,15,4,8,16,6,12,17,1,9,18,3,13,19,5,10,20); steps {2,3,5,6,8,11,12,14,17,20}.
- Key 11: cycle (0,15,9,3,18,12,6,14,8,2,17,11,5,20,7,1,16,10,4,19,13); steps {1,4,9,10,13,14,15,16,18,19}.
- Key 91: cycle (0,1,2,3,4,5,6,13,7,8,9,10,11,12,18,19,20,14,15,16,17); steps {1,2,4,8,9,11,14,15,16,18}.
- Key 92: cycle (0,14,12,2,16,7,4,18,9,6,20,11,1,15,13,3,17,8,5,19,10); steps {5,7,9,10,13,15,17,18,19,20}.

Hence for **this entire group family**, scalarity, self-converseness and being isomorphic to an abelian circulant coincide. They do not coincide with normality of a specified nonabelian Cayley representation. No such equivalence is inferred at larger orders. In particular the archived argument "Aut∪Anti acts transitively on vertices" is insufficient: Aut alone already acts transitively, including on all 22 chiral counterexamples. Sufficient general hypothesis is a pair-preserving anti-automorphism for each unordered pair, not merely one anti-automorphism plus vertex transitivity.

## Match of archived board

The archived first-five-signs construction corresponds to mask31. The affine group automorphism with (A,B)=(6,1) sends it to representative24. Independently our pass317 outer flip board has mask85, mapped to representative24 by (A,B)=(4,3), thus the same isomorphism class and H=123522430238361. The first pass314 chiral board mask93 maps to representative88 and is a different chiral class. The inner flip mask92 is exactly circulant class92; it gives the scalar nonnormal counterexample. The full-row values from those earlier passes now identify their precise places in the finite family.

All regular order21 tournaments have c3=21(21²−1)/24=385; 1155 is the rooted-cycle occurrence count rather than the number of distinct cyclic triples. Triangle counts alone cannot identify any of these classes. The broader archived McKay claim of 88 cyclic plus 22 noncyclic VT classes is consistent with this enumeration but only the Cayley family on this group is independently enumerated here.

Three archive lenses: [flip orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). Previous [physical integral circulation span](https://github.com/eliottcassidy2000/each-problem/commit/cdd86c607dcf9e07f3980a81f28dea074573e30c) used two specific local flip orbits; this work distinguishes every class and proves the scalar boundary at the smallest nonabelian order. The peer's [additive Cayley step presentation](https://github.com/eliottcassidy2000/each-problem/commit/ea05bf757ecb7f494bd6076b86e0aa5fcb183985) motivates testing the strongly chiral witnesses by actual edge-voltage relations. No unrestricted VT classification or Hamilton extremal result is claimed.
