# Transfer 2730 — Two-sheet Fano cumulants have an exact boundary charge
Source [S74](https://github.com/eliottcassidy2000/math/commit/d1afdbb42dc0c618127c271757176741c3bbb013), HYP-3221/S74b. The archived negative test compared one Fano sheet to all other triples. The two distinct Singer sheets D+x and -D+x (D={0,1,3}) provide a different oriented comparison.
For any integer speed bank containing 0, reflect time t->1−t. On sectors 1..5 this swaps j with 6−j and preserves every joint empty-indicator law; reflected triples are on the opposite Fano sheet, since j->6−j is affine reflection. Therefore the difference of the two sheet sums of third cumulants, excluding sector0 (which is always occupied), comes entirely from triples involving sector6: all other terms cancel exactly. This is a pure boundary charge and not the octonion associator.
Exact physical example: E={0,...,7}, L=2940 midpoint cells. The table gives cumulant numerators over L³ and marks +,-,0 for the two sheets or neither:
```
1,2,3 539064576 0
1,2,4 546309968 +
1,2,5 422045992 0
1,2,6 -265514268 -
1,3,4 226836576 -
1,3,5 224513244 0
1,3,6 -98204076 0
1,4,5 422045992 0
1,4,6 -460556808 0
1,5,6 36132048 +
2,3,4 763445664 0
2,3,5 226836576 +
2,3,6 -222211944 0
2,4,5 546309968 -
2,4,6 106903248 0
2,5,6 420564132 0
3,4,5 539064576 0
3,4,6 174635136 +
3,5,6 235191924 -
4,5,6 511289592 0
```
Reproduce by computing p_i=N(X_i), p_ij=N(X_i X_j), p_ijk=N(X_i X_j X_k) on the midpoint grid; numerator p_ijk L²−(p_ij p_k+p_ik p_j+p_jk p_i)L+2p_i p_j p_k. Plus sum 983913728; minus sum 742824200; difference 241089528, nonzero. For the four sheet triples not involving 6, reflection pairs 124↔245 and 235↔134; equal numerators confirm the general cancellation. Thus the two-sheet gap is a real physical statistic in this example even though the old line/nonline average ratio was weak. No octonion identification, universal bound or LRC14 proof follows. This leverages T26.3's two Fano sheets and Euler's fixed-point pairing distinction.