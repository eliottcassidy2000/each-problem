# Integral seven-edge gap for hypothetical Moore-57 color deficits (S5989)

Source [eight-case Moore/plane/Jacobian bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/eight_case_moore_jacobian_collatz_20261209/README.md), which obtained monochromatic lower bounds 4605 and 2090 for six and seven colors from the continuous spectral inequality. The source also separates its exact Collatz parity cylinders from global convergence. Adjacent [S5988 gate orbit geometry](https://github.com/eliottcassidy2000/each-problem/commit/2ed22eec417e67f9aa058fc7151b6d28019751dd) and [rooted Moore matching charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_tournament_moore_holonomy_20261208/README.md) motivate an integral named residual rather than discarded scalar spectral error.

**Theorem.** If a degree-57 diameter-two Moore graph exists, write 65=qk+r, 0≤r<q. Any q-coloring for 1≤q≤8 has at least
$$
D_q=25[(q-r)k(k-8)+r(k+1)(k-7)]
$$
monochromatic edges. Equality forces color classes of sizes 50k and 50(k+1), with an equitable partition; each vertex has exactly a_j−8δ_ij neighbors in class j, where class j has 50a_j vertices and the vertex belongs to i. Moreover every coloring either achieves D_q or has **at least D_q+7** monochromatic edges. When r>0 and equality is realizable, the next attainable level is exactly D_q+7 by a single vertex transfer from a larger to a smaller class. In particular:

| colors | previous real spectral ceiling | new bound | if not equality |
|---:|---:|---:|---:|
| 6 | 4605 | 4625 | 4632 |
| 7 | 2090 | 2125 | 2132 |
| 8 | 204 | 225 | 232 |

These are universal conditional combinatorial bounds, not assertions that the hypothetical graph or equality partitions exist. Applied to a plane placement equipped with a q-coloring of its unit-distance graph, the monochromatic edges certainly fail to have unit length. The result does not assume any particular current plane chromatic-number determination.

## 1. Exact integral receiver

Let N=3250 and A²+A=56I+J, where J is all ones. For each color class with indicator x, c=|x|, internal edges e, set w=(A+8I)x. Then w has integer entries, sum 65c, and
$$
||w||² = 120c+30e+c²
$$
because (A+8I)²=120I+15A+J. The mean is c/50. Write c=50a+s, 0≤s<50, theta=s/50 and z=w−a1. It satisfies
$$
Az=7z+s1,\quad \sum z=65s,\quad B(z)=\sum_v z_v(z_v-1)\ge0.
$$
The final inequality is integer-valued, not just positive semidefiniteness. The centered vector w−(c/50)1 has squared norm N theta(1−theta)+B(z). Consequently, defining F(c) as the piecewise-linear interpolation of f(50a)=25a(a−8),
$$
\boxed{e=F(c)+{s(50-s)+B(z)}/30.}
$$
This follows from e=c²/100−4c+||w−(c/50)1||²/30 and the quadratic interpolation discrepancy −25theta(1−theta). F is convex with strictly increasing slopes by unit increments across 50-point intervals. Jensen for the q classes yields \sum F(c_i)≥D_q. Equality forces s_i=0 and B(z_i)=0. Since then \sum z_i=0, every binary z_i is identically zero, so w_i=a_i 1. This is exactly the named equitable condition. Strict convexity at each knot forces all the a_i to be the two adjacent k,k+1 values (only k if r=0). Conversely these sizes and equitable neighbor counts give equality.

An independently computed integer degree-square DP (3,251 class sizes and 2–8 colors) yields monochromatic minima for this relaxed constraint of 39825,22225,13425,8125,4625,2125,225 respectively. The formula proves the same lower bound analytically without a DP.

## 2. The special near-boundary residue s=1 and s=49

For s=1 we prove B(z)≥56. If z is binary, its 65 ones have exactly 8 neighbors inside, giving an induced 8-regular graph on 65 vertices of girth five or more. This is a degree-8 diameter-two Moore graph, since its radius-two tree uses all 1+8+56 vertices. Impossible: its nontrivial eigenvalues are (-1±sqrt29)/2 with equal multiplicities 32 (integer characteristic polynomial). The trace would be 8−32, not zero.

If z is nonnegative but not binary, choose a vertex of maximum value M≥2. It cannot neighbor any zero since such a zero has neighbor sum 1. So 7M+1, the neighbor sum at that vertex, is at least 57. This gives M≥8 and B(z)≥M(M−1)≥56.

If z has a negative minimum −m, take that vertex v. The absolute negative mass among its neighbors is at least 7m−1. Distinct neighbor branches contain disjoint sets of 56 further vertices because the Moore graph has no triangles or 4-cycles. A negative neighbor of value −t has children-sum 1+m−7t, forcing negative mass at least max(7t−1−m,0) there. For m≤6 this is at least (6−m)t, as t≥1. Thus
$$
B(z)\ge m(m+1)+2(7m-1)(7-m)\quad(1\le m\le6).
$$
The six values are 74,136,172,182,166,124; for m≥7 the root alone contributes at least 56. This proves the boundary surcharge in every case. The bound 56 for this integer receiver itself is attained by w=(A+8I)e_v (one vertex, s=1); it need not be available to any color class of the near-optimal size. For s=49 replace z by 1−z; its equation becomes s=1 and B is unchanged.

## 3. Seven-edge exclusion

If some s_i is nonzero, their sum is divisible by 50. Put d_i=min(s_i,50−s_i). With exactly two nonzero residues 1,49, their geometric surcharge is 98/30 and the two B surcharges are at least 112/30, giving exactly 7 as a lower bound. In every other nonzero case the geometric surcharge alone is strictly >6:
* Any d≥5 pays at least 225/30.
* If d=4 occurs, there must be another nonzero residue, giving at least (184+49)/30.
* If d=3 is maximal, at least one other residue gives (141+49)/30.
* If all d≤2, total d is at least four, unless there are just the exceptional pair of ones. Indeed the signed sum of the d_i is divisible by 50, so if total d<4 only the canceling pair of ones is possible. Each unit of d pays at least 48/30, giving ≥192/30.
This covers all cases and the total number of edges is integral.

If all s_i=0, the convex interpolation bound has an extra ≥50 whenever the class sizes are not balanced as above (transfer one unit of a from a large to small class reduces sum of 25a(a−8) by ≥50). For balanced sizes any residual z is an integer eigenvector Az=7z. If nonzero it has squared norm at least 100: choose a vertex with value M=max|z_v| after reversing sign if necessary. For M≥10 its square suffices. Otherwise each neighbor of value t has disjoint children with integer values of sum 7t−M, so their squares sum to at least |7t−M|. Neighbor values sum to 7M, and convexity of t²+|7t−M| gives the minimum by balancing them on the two adjacent integers. At M=1,...,9 this gives total lower bounds 100,174,222,244,240,210,154,184,288, respectively, including the root. For s=0, B(z)=||z||² because \sum z=0, and B(z)=30(e−F(c)) is a multiple of 30; any nonzero residual costs ≥4 extra edges. The color residuals sum to zero, since sum x_i=1 and sum a_i=65. Thus at least two are nonzero, giving ≥8 extra edges. This completes the exclusion.

Finally if r>0 and equality partition exists, take any vertex from size 50(k+1) to size 50k. It removes k+1−8 same-color edges and adds k, exactly +7. This witnesses sharpness of the gap conditionally on equality, even though existence of the coloring remains unproved.

## Transfer

The continuous spectral inequality overlooks the integral residue s and the signed receiver B(z); their exact combination is the right geometry of the color-count interface. It uses both the old Moore tree radius-two partition and the 50-spaced Ferrers staircase arising from the spectral mean. The exceptional s=1 chart is a forced smaller Moore graph, and its *nonexistence* creates a quantified repair cost rather than blocking the method. This parallels the recent peer Euclid/Weil equal-cost crossing gap (physical excitation versus scalar count) and Weil's joint Penrose frontier (named residual energy rather than independent Cauchy bounds). The preceding 10:6 Boolean classification separates a scalar weight from a rank-two translation defect, and the signed Collatz seam similarly requires the actual physical residue height, not just a permissible norm. None of these analogies proves Moore-57 nonexistence, Collatz or a plane-coloring theorem.
