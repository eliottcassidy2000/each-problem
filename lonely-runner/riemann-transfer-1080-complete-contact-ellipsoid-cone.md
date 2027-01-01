# Transfer 1080 / S19 — exact complete-contact ellipsoid cone and extreme-pair test

**Proved:** for the projected cube on the hyperplane perpendicular to any positive vector of k≥3 speeds, there is an exact closed formula for the possible ellipsoid touching *every* pair facet. Its covariance is positive definite iff a single score-ratio inequality holds; it is the maximum-volume ellipsoid iff two extreme marked pair inequalities hold. The positive conductance support need not be the complete graph at equality. This is a convex-geometric theorem, not a common-time Lonely Runner witness.

## Source pass and notation

Read [S19 synthesis and its publication index](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session19_area_clocks_and_certificate_graphs_20261021), the complete [dominant-speed projected cube](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/projected_cube_ellipsoid_20261021/README.md), [one-pair triangle repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triangle_ellipsoid_repair_20261021/README.md), [electrical certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/electrical_ellipsoid_certificate_20261021/README.md) and [circle-port extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/circle_ports_polygon_palettes_20261021/README.md). S19 identifies all tree certificates (stars), one extra triangle, and a general effective resistance certificate. We now treat the opposite fully active regime.

Let v_i>0, r_i=1/v_i, s=Σv_i, q=Σv_i², c=k−2, and D=s²−cq. Sort v_1≤…≤v_k, counting ties as named separate coordinates. In grounded coordinates y_i=x_i/v_i−x_k/v_k, y_k=0, the body is |y_i−y_j|≤r_i+r_j. The underlying physical body is the projection P[-1,1]^k to v-perp. Put
$$
 W_{ij}=s(v_i+v_j)-q-(k-2)v_i v_j
       =2v_i v_j-\sum_{\ell\ne i,j}(v_\ell-v_i)(v_\ell-v_j).
$$

## 1. The all-tight shape and its existence

Write \Sigma for the grounded covariance. Equality of all pair support bounds determines it uniquely:
$$
 \Sigma_{ii}=(r_i+r_k)^2,\quad
 \Sigma_{ij}=r_k^2+r_k(r_i+r_j)-r_i r_j\quad (i\ne j<k).
$$
These entries are the grounded Gram matrix of the symmetric zero-diagonal squared-distance matrix with entries (r_i+r_j)^2 when i≠j. On the zero-sum space 1-perp its quadratic form is represented by
$$
 B=2\operatorname{diag}(r_i^2)-r r^T.
$$
Indeed for x with sum zero, −(1/2)Σ_(i,j) x_i x_j d_ij²=2Σr_i²x_i²−(Σr_i x_i)². The grounded covariance is the matrix of this form on the basis e_i−e_k.

Substitute z_i=r_i x_i so that v·z=0. Positivity is exactly 2||z||²>(Σz_i)² for nonzero z in v-perp. The maximum squared norm of the linear functional Σz_i on its unit sphere is the squared length of the projection of 1 onto v-perp, namely k−s²/q. Therefore the covariance is positive definite iff D>0. At D=0 it is semidefinite of one lower rank; at D<0 it is indefinite. In the latter two cases no full-dimensional all-tight ellipsoid exists. At D>0 it is a feasible centered ellipsoid since every defining inequality is tight.

## 2. Exact inverse Laplacian

Denote by L_0 the inverse on 1-perp of the compression of 2 diag(r_i²), extended by zero on 1. Direct multiplication on that subspace gives
$$
 L_0=\frac12\left[\operatorname{diag}(v_i^2)
   -\frac{(v_i^2)_i(v_i^2)_i^T}{q}\right],
 \quad L_0r=\frac12(v-s(v_i^2)_i/q).
$$
Here r^T L_0 r=(k−s²/q)/2, so the Sherman–Morrison denominator 1−r^T L_0r=D/(2q). The full zero-row-sum inverse of B compressed to 1-perp is
$$
 L=L_0+\frac{L_0r r^TL_0}{1-r^T L_0r}.
$$
Its off-diagonals simplify exactly to
$$
 -L_{ij}=\lambda_{ij}=\frac{v_i v_j W_{ij}}{2D}.
$$
Equivalently, deleting row and column k gives the ordinary inverse of \Sigma. One way to see that equivalence is to solve L u=b with b=e_i−e_k and use the coordinate differences u_j−u_k as the grounded solution. Thus λ_ij are the unique possible conductances for this fixed covariance (even if some are negative).

By the source's exact network certificate, this shape is the unique maximum ellipsoid iff all these edge conductances are nonnegative. Sufficiency follows from the trace/AM-GM proof with the all-tight distances; the graph of positive conductances is connected because its grounded Laplacian is positive definite. Necessity follows from the source's log-det first-order separation: the optimum inverse is a nonnegative combination of its pair contact matrices. In the full-row-sum form each off-diagonal uniquely identifies the corresponding weight. So if any W_ij<0 the all-tight feasible ellipsoid is strictly suboptimal, even though every pair width is attained. All pair tightness is not itself a certificate.

## 3. Only two marked extremes need testing

For each fixed v_i, the value W_ij is affine in v_j. On the sorted named other vertices its minimum is attained at the smallest or largest available other coordinate. Repeating this with the other coordinate shows the overall minimum is attained among W_12,W_1k,W_(k−1)k. But W_1k≥W_12 because the slope s−(k−2)v_1>0. Therefore only W_12 and W_(k−1)k are needed. This works in the presence of duplicate speed values; one must still choose distinct labels.

Moreover W_12≥0 already forces D>0, since
$$
 D-(s-cv_1)(s-cv_2)=c W_{12},\qquad
 s-cv_2\ge v_1+v_2>0.
$$
Consequently the complete-contact cone is EXACTLY
$$
 W_{12}\ge0,\qquad W_{k-1,k}\ge0.
$$
Both inequalities strict give every conductance positive. A zero is an exact boundary contact without positive dual weight, not the absence of the corresponding tight facet. The two extremes have different roles; one cannot check the smaller pair alone.

For two speed levels with p copies of a and l copies of b≥a, p+l=k, the three possible weights before the positive scaling factor are
$$
 W_{aa}=2a^2-l(b-a)^2,\quad
 W_{bb}=2b^2-p(b-a)^2,\quad W_{ab}=2ab.
$$
Omit a same-level inequality if there are fewer than two labels at that level. In particular with ten copies of 1 and two of 2, W_aa=0 while W_bb=−2 (and D=16). Even this positive-definite all-tight shape is not optimal. It is a genuine multi-contact obstruction, not a failure of the star condition. Taking b=199/100 instead has strictly positive W_aa but negative W_bb, so it is not confined to an equality wall. The separate large-large test matters.

## 4. Exact projected volume

The grounded covariance is the rank-one update
$$
 \Sigma=2[\operatorname{diag}(r_i^2)_{i<k}+r_k^2\mathbf1\mathbf1^T]
       -(r_i-r_k)_{i<k}(r_j-r_k)_{j<k}^T.
$$
The first determinant is 2^(k−1)q/Π v_i² by the determinant lemma. The second update multiplies it by D/(2q), by the same compression calculation (or the grounded rank-one determinant lemma). Hence
$$
 \det\Sigma=2^{k-2}D/\prod_i v_i^2.
$$
The squared Jacobian of y↦P diag(v)(y_1,…,y_(k−1),0) is Π v_i²/q, from the projected diagonal Gram determinant. The all-tight ellipsoid's squared volume divided by the squared unit-ball volume in k−1 dimensions thus equals
$$
 \Delta_{\rm all}=2^{k-2}\left(\frac{s^2}{q}-(k-2)\right).
$$
In the exact cone this is the optimum, including center zero and translated competitors. At equal speeds the value is 2^(k−1), the symmetric projected-cube value. For k=3 it reduces to the source's triangle expression 4Σ_(i<j)v_i v_j/q; the two extreme contact tests recover the triangle feasibility regime. Outside the cone, this expression (even if positive) is not a formula for the optimum.

This formula isolates a scalar score ratio for the all-tight body, while its validity needs the marked extreme pairs. Larger volume still does not imply common-time lattice intersection; projected arithmetic covolume and the actual orbit remain separate.

## 5. Exact replay

Enumerated all nondecreasing integer speed rows in {1,…,8} for k=3,…,7 using rational arithmetic. For every row, independently formed the grounded matrix and evaluated its determinant by Gaussian elimination. For positive D, independently multiplied it by the grounded candidate Laplacian, checking 160,374 exact inverse entries. Checked the two-end minimum (including the redundant mixed extreme). Counts by D≤0, D>0 but some negative weight, full-contact optimum:

| k | nonpositive D | positive D, negative weight | optimum |
|---:|---:|---:|---:|
|3|0|29|91|
|4|2|155|173|
|5|26|504|262|
|6|142|1,211|363|
|7|506|2,454|472|

6,390 rows total. The first nonpositive witness at k=4 is (1,1,1,7), and (1,1,1,3) has positive D but negative weight. These integer checks do not restrict the analytic theorem to integer or distinct speeds.

## Cross-archive context

The [star certificate](https://github.com/eliottcassidy2000/math/commit/dd40097e90435139210f1ac52a600ea8c952e9ef) keeps a marked fastest vertex and cannot use any nonstar tree. The [triangle repair](https://github.com/eliottcassidy2000/math/commit/e992d4902693884f291c04546f921f2e021fd4bd) introduces one correlation while retaining all other pair rows. The [circle-port theorem](https://github.com/eliottcassidy2000/math/commit/fce5b0efa5f0a318ab14adda47fdb2ed6e3c10bc) likewise distinguishes an actual named feasible witness from a scalar capacity count. Together with the actual [electrical dual](https://github.com/eliottcassidy2000/math/commit/47db5920a858b0c32e76cc80d19c6607ed75dd71) these make the two-pair cone a marked full-incidence extension, not an arbitrary dimension analogy. Euclid's recent [regular-tournament fixed-subset discrepancy identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798833231253859) also reads an exact matrix defect rather than merely the trace. Here a different, rank-one inverse gives the decisive individual edge signs. Next test: can the two-level families outside the complete-contact cone be solved by one symmetric conductance block disappearing, with all remaining contact weights explicit?
