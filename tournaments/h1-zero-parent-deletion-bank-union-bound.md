# Zero H1 parent: exact multi-deletion counting fence
2026-12-29. Transfer of [Opus S49](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294), which sought a good deletion whenever H1(parent)=0. The [earlier integral theorem](https://github.com/eliottcassidy2000/each-problem/commit/f5342786efca6a5b7f74a4545c59707046ad31c5) sharpened this: at most three deletions give nonzero H1. Its application to repeated deletion needs care because positive cards can later disappear.

Let T have n vertices and H1(T)=0. For 0≤r≤n−3 let P_r count r-subsets of vertices whose deletion card has H1=Z. Then
```
P_r / binom(n,r) ≤ 1 − (n−r)(n−r−1)(n−r−2)/(n(n−1)(n−2)).
```
More strongly, at least the complementary fraction of r-subsets have an ordering of their deletions along which **every** intermediate card stays H1=0. In fact the bound holds for the fraction of all ordered r-deletion histories, not just the final card.

Proof: conditional on an all-zero history with j deletions so far, at most 3 of the remaining n−j choices produce a positive child, by the sharp single-deletion theorem. Thus the count of all-zero ordered histories is at least ∏_{j<r}(n−j−3). Divide by total (n)_r; the ratio telescopes to (n−r)_3/(n)_3. A final positive card has no all-zero history; a final zero card may have some histories that became positive earlier, so one must not replace the complement by an equality. Projecting histories to subsets preserves uniform weights. For fixed r the positive fraction is ≤3r/n+O_r(n⁻²), and the formula is valid also at linear r.

If r is the **first** positive deletion budget (all smaller cards zero), a sharper incidence bound holds:
```
P_r ≤ 3 binom(n,r−1)/r
    = [3/(n−r+1)] binom(n,r).
```
Each (r−1)-subset has at most three positive one-deletion extensions; each positive r-subset contains exactly r such predecessors. This remains a sharp counting consequence even when the positive r-card may later die. For any r, the same argument bounds the number of positive r-subsets all of whose (r−1)-predecessors are zero, without assuming earlier budgets all zero.

The [new doubly regular all-order H1/H2 theorem](https://github.com/eliottcassidy2000/each-problem/commit/d1e7e73e936a0337375f339d0d4e331530f94526) gives a large family where no positive single deletion occurs. For these families the first-positive bound applies at a later threshold. The [relative four-face detector](https://github.com/eliottcassidy2000/each-problem/commit/4559c129c01409a3009c0d05386207dd135cb6b1) explains why a positive child of a zero parent contributes an actual connecting H2 class. However having a zero H1 child is not itself proof of relative H2=0; the zero kernel still requires control of its legal-cycle relations. Thus the original S49 induction cannot be completed merely by this deletion counting theorem.
