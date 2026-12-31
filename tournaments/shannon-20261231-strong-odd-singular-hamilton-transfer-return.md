# Strong odd-order singular Hamilton transfer via one return arc

We answer the open strong-odd extension of Weil's [six-site disproof](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a4d6aee768ba0bb22b366c3838e43534031ac2a). Let B be the exact 6-site board in that source, with M_B=3J-6 diag(0,0,0,1,1,1), kernel the vectors supported on its first triple with sum zero. Its cyclic automorphism simultaneously rotates the two triples (explicitly check the source adjacency; a suitable relabeling on the second triple is allowed). Use precisely the signed-position Hamilton transfer: every Hamilton path p contributes (-1)^j to M_(p_j,p_j) and to both entries of the adjacent pair p_j,p_(j+1), indexing positions from zero.

**Theorem.** For each k>=1 and l,r>=2, form the ordered sum of l transitive singleton sites, k copies of B, and r transitive singleton sites. Reverse ONLY the arc from the global first site x to the global last y, so y→x. The resulting tournament is strong and its Hamilton transfer has nullity at least 2k. In particular strong singular examples exist at every odd order >=11 and every even order >=10; increasing k gives arbitrarily large kernel dimension. This refutes strong-odd nonsingularity, not Chan–Pak.

Strongness follows because each ordered block is strongly connected (including singletons), all cross-block arcs point forward except y→x, and every vertex can reach y and be reached from x via forward paths (x,y can use an interior site instead of the now reversed edge).

Separate Hamilton paths using the return y→x from those not using it. Without it, each path is a concatenation of the ordered blocks. The transfer restricted to a B copy is then (-1)^(l+6i)45^(k-1) M_B for B copy i (index i starting at zero). With the return used, cut the path into two pieces at y→x. Each piece follows the original transitive order of blocks and contains one directed path on a subset of each B copy. The other l-1 left singleton sites and r-1 right singleton sites may independently be assigned to either piece, each within that piece in its original sorted order. This is a bijective description even when one B subset is empty. 

For a signed diagonal or adjacent-pair contribution inside a given B copy and in the *first* piece, toggle one fixed non-extreme singleton before all B blocks between the first and second piece. The path is still valid, the named internal contact still occurs, and its starting position changes parity because that singleton lies before it only in the first piece. This is a sign-reversing involution on the terms. For a contribution in the *second* piece, toggle one fixed non-extreme singleton after all B blocks. This changes the length of the first piece by one without changing the number of preceding second-piece vertices. This is again a sign-reversing involution. Consequently the entire internal B-B transfer contribution from paths using the return is zero. This local argument needs exactly one free spectator on each side (l,r>=2), not a probabilistic symmetry.

For each copy of B, its C3 automorphism acting on that copy only is still an automorphism of the whole new board. Hence each row outside the copy has a constant entry on its first triple. Every sum-zero vector supported on that triple annihilates all such rows, as well as the scaled internal M_B. The 2k vectors from distinct copies have independent supports. No claim of exact nullity in all sizes is necessary.

## Explicit strong odd witness
k=1,l=2,r=3, order11. In the order [two singletons, B, three singletons], all cross-block arcs point forward except site10→site0. Independent DFS enumeration yields H=3501: 3456 paths use the return, and the return paths' entire internal 6×6 signed transfer equals zero. Exact subset-DP gives the same full matrix:
```
45 45 0 0 0 0 0 0 0 -45 0
45 1683 279 279 279 222 222 222 90 0 45
0 279 3 3 3 3 3 3 -6 -114 0
0 279 3 3 3 3 3 3 -6 -114 0
0 279 3 3 3 3 3 3 -6 -114 0
0 222 3 3 3 -3 3 3 -9 -144 0
0 222 3 3 3 3 -3 3 -9 -144 0
0 222 3 3 3 3 3 -3 -9 -144 0
0 90 -6 -6 -6 -9 -9 -9 45 -819 0
-45 0 -114 -114 -114 -144 -144 -144 -819 1683 -45
0 45 0 0 0 0 0 0 0 -45 45
```
Exact fractional-free elimination gives rank9. The first-triple coordinates 2,3,4 have identical full rows, yielding the explicit two kernel directions.

## Smaller-order census
Enumerating one vertex extension from each unlabeled representative, canonicalizing by sorted scores and exact permutations within equal-score groups, gives [1,1,2,4,12,56,456] classes through n=7. All 353 strong seven-site types have rank7 by exact integer elimination, so no counterexample there. Also 3760 strong nine-site boards in the fixed free C3 action (three cyclic triple orbits) have nonsingular transfer via modular pivots checked against exact rank when necessary. This is only a restricted n=9 census, not a minimum-order proof for the odd strong counterexample. Adding a single apex to the source B also finds no strong singular order7 extension. The all-order result above is independent of these tests.

Connections: [literal forbidden boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [score-neutral path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The protected spectators induce a literal signed cancellation, whereas just joining B cyclically to two modules need not preserve the kernel.