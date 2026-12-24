# The unique strong minimum odd-cycle carrier and the all-order low-alpha census

Transfer 310/5413, actual index 46, [KPS S22](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d38d6a4f210935a0f). This source had already corrected the earlier alpha_1=3 error at order seven (3,360 labelled examples). [Pass 309](https://github.com/eliottcassidy2000/each-problem/commit/61f011216122c5ab2662e65ffc8bb72ccd8dda75) independently recovered it. Here is the all-order classification and a sharper strong-order fence.

## Exact strong minimum

Write c_k for the number of simple directed k-cycles and a=alpha_1=sum over odd k≥3 of c_k. Every strong tournament has c_k≥n−k+1. Indeed Moon's vertex-pancyclicity theorem (as cited by [Alspach 1967](https://doi.org/10.4153/CMB-1967-028-6)) gives a strong induced tournament of size n−1, namely any cycle of that length, and gives a k-cycle through the deleted vertex. Induct down to k. Thus a≥floor((n−1)^2/4), equality attained by the path tournament P_n: the only ascending arcs in the linear order are i→i+1. Its cycles are exactly contiguous intervals, geodesic ascending then one descending closing arc.

In fact P_n is the unique strong minimizer up to isomorphism for every n≥6. Here is a direct proof from the simultaneous equalities c3=n−2 and c5=n−4.

Sort outdegrees nondecreasingly. For each proper prefix of size j, its score sum is at least C(j,2)+1, because the strong tournament cannot have a sink cut. The sequence (1,1,2,3,...,n−3,n−2,n−2) saturates all these bounds. It majorizes every other admissible sorted score vector. Since c3=C(n,3)−sum C(d_i,2), strict convexity gives equality c3=n−2 only for that sequence. Therefore each prefix cut has exactly one ascending arc. Their half-open span intervals partition all n−1 cuts, so those arcs form a single increasing chain 0=i_0<i_1<...<i_r=n−1. All other arcs descend. Put b_j=i_j−i_(j−1)−1≥0, B=sum b_j=n−r−1.

A directed cycle from its least vertex to its greatest must use each upward crossing of each intervening cut exactly once (the ascending arc is unique), hence follows a consecutive subchain upward. The return arc sequence descends through any chosen subset of skipped sites in that span. A descending segment during the ascent would force a repeated upward arc; chain vertices cannot appear again on descent. This gives for k≥3:
c_k = sum_{ell=1}^{min(r,k−1)} sum_{j=1}^{r−ell+1} C(b_j+...+b_(j+ell−1), k−ell−1).
Here C(a,b)=0 when a<b. The formula retains physical skipped interval sites, not just their count over the entire board.

In particular c5 is sum_i C(b_i,3) + sum_i C(b_i+b_(i+1),2) + sum_i (b_i+b_(i+1)+b_(i+2)) + max(r−3,0).
For r≥3, compare with n−4=r−3+B. Each b_i appears at least once in the length-three windows; equality requires all adjacent pairs sum≤1 and every positive b_i occur in exactly one such window. For r≥4 only endpoints can be positive, each at most one. For r=3, n≥6 forces B≥2, so the only equality case is b_1=b_3=1, b_2=0. For r=2 and n≥6, B≥3 and C(B,2)>B−1=n−4. For r=1, B≥4 and C(B,3)>B−2=n−4. Hence only skipped endpoints remain. If b_1=1, swap the two equal-score first vertices: the long ascending arc becomes two consecutive ones. Similarly for the final endpoint. The result is exactly P_n. No finite-case extrapolation or Hamilton minimum assertion is needed. At n=5 there are two minimum classes, so n≥6 is sharp.

By the odd-cycle packing formula, H(P_n)=H(P_(n−1))+2 sum_{odd k≥3,k≤n} H(P_(n−k)), from the leftmost site either unused or in an interval of odd length k. Consequently its GF is (1−x²)/(1−x−x²−x³); counts start 1,1,1,3,5,9,17,31,57,105,193,355. The least alpha_1 and least Hamilton count are different criteria: at n=6 P6 has H=17 while strong H=15 exists.

## All-order alpha_1=3 and through 7

Strong components are totally ordered, and a is additive while H is multiplicative. Remove singleton components. The bound just proved excludes any strong component on ≥7 vertices for a≤7. In particular for a=3, the core is either C3→P4 (in either order, H=15), or an ordered sum of three C3s (H=27). Thus no n<7 examples, and the full labelled a=3 count is
n![(n−5)(n−6)/3 * 1_(n≥7) + C(n−6,3)/27 * 1_(n≥9)].
Reason: singleton placements among two distinct components number (n−5)(n−6), among three equal components C(n−6,3); automorphism denominators are 3 and 27. At n=7 this is 3360 exactly, recovering S22 census without sampling, and at n=8 it is 80640.

The entire joint (a,H) census through a=7 is a finite rational generating function. Write formal basis e_h with e_h e_k=e_(hk) and enumerate coefficients of z^n t^a e_h, weighted by number of labelled boards/n!. The component series, truncated at t^8, is
C(z,t)= z e_1 + z³ t e_3/3 + z⁴ t² e_5 + z⁵(2t⁴e_9+t⁵e_11+t⁶e_13+(8/15)t⁷e_15) + z⁶(t⁶e_17+2t⁷e_15).
The full series is (1−C)^−1 mod t^8: ordered components, multinomial label placement, no extra cross-arcs. This gives exact all-n joint counts. The strong labelled census giving these coefficients is:
- n=3: (1,3)=2
- n=4: (2,5)=24
- n=5: (4,9)=240; (5,11)=120; (7,15)=64; (6,13)=120
- n=6: (7,15)=1440; (6,17)=720
Replay all masks n≤6, reachability forward and reverse, count each odd cycle by recursively extending an increasing-rooted simple directed path (all other sites exceed its least site) and closing at root; endpoint subset DP computes H. Independent n=8 check on the complete 6,880 canonical boards gives one minimum a=12 class (mask 71573506, H=57). At n=6 the 720 labelled min-a instances are one rigid class, as the theorem predicts.

Archive lenses: [S18c dependency parity](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [literal no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The peer's [moving-root four-register grammar](https://github.com/eliottcassidy2000/each-problem/commit/cf3efa257e53e143b714a816e70db3f02f5f588d) gives a different Tribonacci-like mechanism; this one is exact as an interval tiling rather than a register-congruence argument.
