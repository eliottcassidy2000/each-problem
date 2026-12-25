# Multi-seam Walsh sign: an exact injective product and a 13-vertex witness

This extends the [one-seam named coupling](https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c). It physically realizes the distinction between pairwise checks and a joint sign read raised by the [shared-clock holonomy result](https://github.com/eliottcassidy2000/each-problem/commit/e202209cbcd83481094fe1ecdf6cfdf680312ae4); it does not encode those specific CRT clocks.

## Several erased cuts

Fix the output oriented path forest and the erased composition separators. In a resulting path, each erased separator is an even-numbered edge relative to its initial vertex; call its directed endpoints (u_i,a_i). Reverse the merges by cutting those edges and appending a distinct vertex v_i from the final isolated set I to the left block at each cut. Lengths of all resulting paths are even: the gap between consecutive erased edges is even, and appending a vertex restores the deleted end edge. Conversely all recorded cuts arise this way. Forward merges at these specified boundaries remove different original terminal vertices; no bridge is the end edge removed at another boundary.

Given the output ordered oriented paths, the cuts, and the isolated set, the ordered tuple (v_i) is uniform on injections into I. Indeed the uniform named permutation construction and its insertion choices are invariant under every permutation of names in I, which fixes the conditioning data and acts transitively on the injections. Let M[i,v]=A[u_i,v], r=|I|, and m be the number of cuts. The conditional old sign is the new sign times the bridge-sign product times
```
R(M) = (r)_m^(-1) sum_(distinct v_1,...,v_m) prod_i M[i,v_i].
```
The all-cuts collision correction is partition-lattice Möbius inversion. For B a nonempty set of rows put S_B=sum_(v in I) prod_(i in B) M[i,v]. The numerator is
```
sum_(set partitions pi of [m]) prod_(B in pi) [(-1)^(|B|-1) (|B|-1)! S_B].
```
The partition specifies forced equalities of column labels, and its Möbius coefficient removes coinciding labels. For two cuts the numerator is S_1 S_2−S_12. For three it is S_1 S_2 S_3−S_12 S_3−S_13 S_2−S_23 S_1+2 S_123.

## A physical three-way separator

Use a final path on 9 distinct vertices and four isolated vertices; mark its edges numbered 2,4,6 as erased separators. Label the four isolated vertices by (x,y) in {±1}². The three cross rows from the named tails to I are x,y,xy; any such row-of-arcs prescription extends to a tournament, since the tails are distinct and disjoint from I. Choose all displayed final path traversal signs positive; all other free arcs may be filled arbitrarily. Every singleton signed mean vanishes. Every two-cut conditional signed mean vanishes too, since all pair row products sum to zero. Yet all three cuts give signed mean 2·4/(4·3·2)=1/3. Negating the third row gives −1/3 with all lower signed reads still zero. This is a fixed physical support witness, not a claim about an unconditional random tournament or a signed high-degree tail bound. All 4,096 sign matrices on three rows and four columns were checked against the explicit ordered injection sum.

For reflection, there is a separate simple projection: if an involution rho has mismatch bit m_e given by A[rho(i),rho(j)]=−(-1)^m_e A[i,j], then on any even-path support F, sigma(rho F)=(-1)^sum_(e in F)m_e sigma(F). Reflection averaging kills the odd-syndrome supports exactly, but does not collapse the multi-cut residual within the even sector.

## Transfer records

- [S90cn finite dyadic telescope](https://github.com/eliottcassidy2000/math/commit/84cb6c678f046ca9b61ede6c3fc322cdfd2f7756): keep cross-level terms when expanding a square of block sums. A named off-diagonal term here is S_12; no Mertens growth conclusion from the archival heuristic is used.
- [S90co level-map taxonomy](https://github.com/eliottcassidy2000/math/commit/0fc0da3b79d9436bfd55938aac3b6de011848c4f): separate the map from its level sizes. Removing a separator and attaching a literal isolated vertex are different operations with different retained information.
- Index 565: [S90cp](https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b) is metadata-only. The substituted independent third lens is the [danger-cover nerve ledger](https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad): its inclusion-exclusion suggests retaining named overlaps, implemented here on the equality partition lattice. No unrestricted runner result is used.
