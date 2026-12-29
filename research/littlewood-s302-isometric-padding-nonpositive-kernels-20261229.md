# S302: tournament edit metrics do not automatically yield positive-definite ML kernels

Source: [March 24 S302](https://github.com/eliottcassidy2000/math/commit/1c4656dcbbeed2b910e679e85a9d289537a2f135), which proposes Gaussian kernels over tournament class distances. The physical edit distance on ordinary or converse-merged classes is a genuine metric and equals shortest wiggly distance by the [physical-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/f3f6a50f8cc5629b017a41b383b904d9aa4ab93e). Minimum pinned Hamming distance agrees within the [Hamilton-blocker radius](https://github.com/eliottcassidy2000/each-problem/commit/54d653143738adc3cfa332b2871b7808f624e224) and at all pairs through order seven; no general equality is assumed here.

Even for the genuine metric, the common ML kernels exp(−t d²) and exp(−t d) need not be positive semidefinite. In fact Gaussian failure holds for every ordinary order n≥4 and every merged order n≥5; Laplace failure holds for both at every n≥5. The witnesses already occur in tiny exact chart distance tables and propagate by a metric-preserving padding lemma.

## Four and five class certificates

Use the pinned increasing spine, lexicographically ordered nonadjacent edges (i,j), and mask bit 1 meaning reverse. For ordinary order four the masks [1,4,0,2] form a metric diamond: the first pair is distance 2 and all five other distinct pairs have distance 1. For c=(1,1,−1,−1) and x=exp(−t)=9/10, the Gaussian kernel has

cᵀKc = 4+2x⁴−6x = −439/5000 <0.

This is an explicit negative quadratic form, not merely an appeal to a sufficient condition for positive definiteness.

The following masks form an isometrically embedded K_{2,3} graph metric, with first two masks on one shore and last three on the other. Distances are 1 across shores and 2 between distinct vertices on the same shore:

* n=5 ordinary: [0,5,1,4,32].
* n=5 converse-merged: [2,12,4,8,13].
* n=6 converse-merged: [0,5,1,4,16].

All five classes are distinct. Their distance matrices are exactly

```
0 2 1 1 1
2 0 1 1 1
1 1 0 2 2
1 1 2 0 2
1 1 2 2 0
```

For Laplace kernel K=exp(−td), use c=(1/2,1/2,−1/3,−1/3,−1/3). Its quadratic form is 5/6+(7/6)x²−2x. At x=9/10 this is −13/600. Gaussian failure follows even on any two vertices from each shore: with c=(1,1,−1,−1), the quadratic form is 4+4x⁴−8x=−1439/2500 at x=9/10. Thus the counterexamples apply with strictly positive t=log(10/9).

## Isometric padding lemma

Append a universal source to each of two tournaments T,U. Their physical class edit distance remains exactly unchanged. Aligning the two sources and using an optimal alignment on the old vertices shows an upper bound. For the converse inequality, consider an alignment that maps source x in T to some z other than the source y of U, and maps another vertex v to y. Swap these two images. This strictly improves the edit cost: x→v now agrees with y→z instead of disagreeing with z→y. For any third vertex w with T orientation bit a=1[v→w] and U bit b=1[z→image(w)], the original total cost of the contacts to x,v was (1−a)+(1−b), and after the swap it is |a−b|, which is no larger. All other pairs unchanged. Thus every optimum aligns the common sources, reducing to the old metric. Dually, adding a common universal sink is also isometric.

For ordinary classes extend the order-four diamond to every larger n by source padding; similarly extend the order-five K_{2,3} to every n≥5. For merged classes append a common source AND sink; taking converse interchanges these endpoints and preserves the extension pattern. Both distances entering the minimum (ordinary to U and ordinary to U^op) are unchanged, so the merged metric is invariant. Starting with the order-five and order-six merged witnesses gives every n≥5.

This holds for physical class distance and consequently wiggly shortest distance even where the existential pinned chart distance has not been proved equal to it. It does not claim Gaussian failure for every positive t; a single parameter is enough to invalidate the general kernel prescription. Metric-based clustering remains meaningful; use a separately certified PSD kernel when one is required.

## Exact replay

At n=4/5/6 enumerate all pinned chart masks, canonicalize by vertex permutation (and minimum with canonical converse in merged case), then take minimum XOR Hamming distance between each pair of canonical fibers. The four tables above have distances 1 or 2. Literal distance-1 witnesses give graph adjacency; distance-2 witnesses with no distance-1 representative imply graph distance exactly 2, independently of the global completeness conjecture. This is a simple graph-metric obstruction, not a failure of triangle inequality.

The archive's ranking application also needs a distinction: if the LLM labels have identity meaning, use physical Hamming with labels fixed. The class metric optimizes relabelings and is intentionally insensitive to changes that are mere renamings. The label-retention issue connects directly to the [fiber-profile distinction](https://github.com/eliottcassidy2000/each-problem/commit/6bb9169f728740a957a8d153bd116794ab514757) and the [positive shell memory defect](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76).

Independent verification of the masks, kernel quadratic forms and isometric padding completed.