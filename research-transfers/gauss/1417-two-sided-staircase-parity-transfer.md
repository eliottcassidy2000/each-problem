# Transfer 1417 — the staircase two-sided peel has an exact boundary transfer polynomial
Source [Opus S322](https://github.com/eliottcassidy2000/math/commit/ccec37f10f83a57e664b1c2067b16360631888fa). Peeling both ends really does remove 2n−5 independent free bits with overlap at the apex pair. The range-two hypotenuse layer is instead n−2 free pairs, not a single vertex deletion. Here is an exact parity transfer along the actual two-end boundary.

Keep a strict old chart on labels 1,...,n−2, then add endpoints 0,n−1 and extend the fixed path. The free new-edge set is
{(0,i):2≤i≤n−2} ∪ {(i,n−1):1≤i≤n−3} ∪ {(0,n−1)}.
There are 2n−5 positions. After subtracting the old degrees and the two new fixed path arcs, the desired new contribution is a bit vector q on all n sites, necessarily even. The new-edge graph is connected, so every even syndrome has 2^{(2n−5)−(n−1)}=2^{n−4} extensions. We can refine the count exactly by the number of new chosen edges.

## Weighted transfer
At the old left endpoint 1, the only free new bit y_1=q_1; at old right endpoint n−2 the only free new bit x_(n−2)=q_(n−2). For old interior i=2,...,n−3, let x_i,y_i be the two endpoint contacts; enforce x_i+y_i=q_i. Let a count those q_i=0, b count q_i=1 (a+b=n−4). Define f=q_1+q_(n−2) as ordinary weight, p=q_0+q_(n−2) mod2. The outer pair bit is uniquely z=p+∑x_i mod2 from the new left degree equation; new right equation is redundant because q is even.
For a zero-syndrome interior site, allowed pairs 00,11 contribute weights 1,t²; for a one-syndrome site 01,10 contribute t,t. Tracking x parity replaces these by 1−t² or t−t in the signed channel. Finally weight by t^z. Therefore the complete transfer polynomial is
 T_q(t)=t^f/2 * [(1+t)(1+t²)^a (2t)^b + (−1)^p(1−t)(1−t²)^a (t−t)^b],
with zero-power convention if b=0.
When b≥1, the signed channel vanishes identically: the outer pair is exactly a fair independent bit in the weighted fiber. When b=0 the parity correlation survives as the second term. Hence the minimal extension weight is f+b with multiplicity 2^{b−1} for b≥1; for b=0 it is f+p with multiplicity one (choosing two extra edges to change the parity is more costly than the single outer pair). Evaluation at1 is 2^{n−4} in every even syndrome. This is a complete physical boundary distribution, not a product of independent constraints imposed on each endpoint. Exact enumeration of all new masks against all even syndromes, n4..8:
[{"n":4,"m":3,"checked":8},{"n":5,"m":5,"checked":16},{"n":6,"m":7,"checked":32},{"n":7,"m":9,"checked":64},{"n":8,"m":11,"checked":128}].

One-sided contrast: appending just one endpoint leaves a free star with n−2 edges, isolated at the adjacent old endpoint. Its contribution at that isolated endpoint must be zero after fixed-path adjustment; all other free bits are then uniquely determined by individual old-site syndromes, and the new endpoint equation follows from even total. The two-ended lift resolves this compatibility obstruction without changing the old chart, at exact capacity 2^{n−4}. This is a recursive way to construct every desired parity fiber, not a theorem about Hamilton-count coverage or an isomorphic correspondence of arbitrary charts.

Archive:
- https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc — klein-2026-07-17-S313b: THM-1002 pair-sum denominator bound (q | v_i+v_j => q <= 2 max A) => PROVED bounded case of the stability gap: max(A)<=18 => M=1/13 or M>=2/25; gap needs val>=3,q>=38. Residue-covering CANNOT exte
- https://github.com/eliottcassidy2000/math/commit/6ebd5b39a3d360497c66c730004a72a0e2925a19 — klein-2026-07-07-S171: TRILOGY IN CANON (THM-649: affine-D/carriers/binomial/odd-n PROVED, even-n count verified, x2-witness identified) + pair-space honest state (t and flip t = inverse twists; multiplicative family: al
- https://github.com/eliottcassidy2000/math/commit/0786009a3b34346f8b13b74c868143b8a745bdf4 — mac-mini-2026-06-20-S7: THM-559 (c3 = exact line-graph Ising on arc spins, PROVED all n); cut/cycle universal seam; HYP-2712 crossing-even-page; reflection + cross-domain workflow
The two-rail stability bound enforces actual integer realizability, the pair-carrier trilogy retains the physical inverse, and the line-graph Ising identity highlights why contact pairs can be correlated despite a single scalar score.
