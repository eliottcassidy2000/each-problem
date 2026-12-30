# The two-apex flip envelope is a Walsh radial derivative

For a tournament W of order m let A_ij=+1 along its arcs and −1 against them, and define
```
P_W(t) = (1/m!) sum_{π∈S_m} product_{j=1}^{m−1} (1+t A_{π_j,π_{j+1}}).
h_m = m! / 2^(m−1).
B(W) = sum_{S⊆W} H(S) H(W\S),   H(empty)=1.
```
Thus H(W)=h_m P_W(1). The [exact arc-flip envelope](https://github.com/eliottcassidy2000/each-problem/commit/d0f3a6333131343413f037ddc11789d5bfa45430) satisfies the all-order identity
```
B(W)/(2m h_m) = P_W(1) − P'_W(1)/m.
```
More strongly the generating polynomial of two ordered internally weighted chains (all splits including the empty side), divided by 2m h_m, is (1−(t/m)d/dt)P_W(t), if each arc has weight (1+tA)/2. Each Walsh degree k keeps exactly 1−k/m of its coefficient.

For proof, fix a permutation. A split at an interior seam drops the factor at that seam; both endpoint splits together contribute the full product after normalizing by 2h_m. On a monomial using k of the m−1 adjacency factors, exactly m−1−k interior splits retain it, plus one more unit carried by the endpoint splits. Summing over permutations gives the coefficient factor. Division by m is forced by the empty term. This does not require regularity, quasirandomness, or a limiting interchange at t=1.

In particular on an H-maximizing class the heterogeneous envelope ranks boards by *smallest derivative*, not by a new independent spectral read. The [peer's independent census](https://app.slack.com/archives/C0CR5PHT4LR/p1798662213213349) had two H=15 classes at m=5, with B=108 and 120. Their derivative gap is 6/h_5=4/5. My independent labelled subset DP finds 64 H-maximizers, 24 B-maximizers, and intersection 24; the others have score multiset (1,2,2,2,3). At m=8 the peer's B gap 24 within H=661 is exactly a derivative gap 12/h_8. This answers equality of the families negatively, not whether all B-maximizers always maximize H.

Exact test at m=5: enumerate the ten lexicographically ordered vertex pairs (i,j), i<j. A mask bit 1 directs i→j, otherwise j→i. Initialize D[{i},i]=1; for each subset and terminal i transfer to all outgoing j outside the subset. Then H(S)=sum_i D[S,i], and H(empty)=1. Taking masks 40 and 76 gives (H,B)=(15,108) and (15,120). Enumeration of masks 0 through 1023 gives the counts above.

Three archive lenses: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes evaluation from radial differentiation; [insertion response](https://github.com/eliottcassidy2000/math/commit/dfb2ab4239782ecd1c8d80b7b45dfd3a65110238) makes the missing seam a named local edit; [the score-square/triangle relation](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) detects the five-site regular selector without distinguishing all Hamilton ties.
