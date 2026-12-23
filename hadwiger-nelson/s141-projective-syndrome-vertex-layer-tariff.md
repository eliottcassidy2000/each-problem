# S141 — exact vertex tariff for compressing ternary unit-distance products

Status: elementary proof for an infinite explicit family of induced unit-distance graphs, not a global unit-distance extremal theorem.

Historical source [S141 unit-distance functional capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/unit_distance/PROOF.md) shows that the Hamming graph H_d=K3^{square d} is faithfully realizable as a plane unit-distance graph of chromatic number three, and needs exactly d functional layers. Its Hall criterion says that k layers are equivalent to e(W)<=k|W| for every vertex subset. Instead of deleting edges, delete whole sites, keeping all physical unit-distance edges among survivors.

## Theorem (sharp on an infinite family)
Let N=3^d, and let 1<=t<=d. Deleting sites to leave at most d-t functional layers requires at least ceil(tN/(d+t)) sites. Whenever d=t(3^m-1), m>=1, the exact optimum is 3^(d-m). The retained graph is 2(d-t)-regular.

The construction uses the ternary projective directions, each repeated 2t times. It connects the historical ternary Hamming/Sierpinski families, S125 rooted-tree named port elimination, and S134 positive deletion cores. The common feature with the recent exact #142 parity-lane matching is that the whole retained graph must satisfy a local capacity test, not just an overall scalar bound.

## Proof of necessity
Write R for the deleted set, r=|R|. H_d has degree 2d and dN edges, so e(V\R)=dN-2dr+e(R). Its full-set Hall inequality requires
dN-2dr+e(R)<=(d-t)(N-r),
equivalently
(d+t)r>=tN+e(R).
In particular r>=ceil(tN/(d+t)). If the unrounded lower bound is attained, R must be independent and the surviving full-set inequality is equality. This need not on its own certify every induced subset.

## Construction
Identify vertices with F_3^d. There are (3^m-1)/2 one-dimensional subspaces of F_3^m. Choose one nonzero vector from each and construct an m-by-d matrix A by repeating every chosen column 2t times, so d=t(3^m-1). A has rank m. Let R=ker A. Then |R|=3^(d-m)=tN/(d+t).

No Hamming edge lies inside R, because changing one coordinate by a nonzero element changes the syndrome by a nonzero column multiple. For x outside R, its nonzero syndrome s belongs to exactly one projective line. Each of the 2t columns on this line permits exactly one nonzero coordinate change that cancels s, and all these neighbors are distinct. No other column permits such a change. Thus x loses exactly 2t neighbors, and H_d[V\R] is 2(d-t)-regular.

Any finite graph of even degree 2k at all vertices has an orientation with outdegree k (orient Euler tours in each component). Assign the k outgoing edges at each site to distinct layers. Equivalently every induced W has e(W)<=k|W| by its maximum degree. This verifies the full criterion, not merely the global count. Deleting the corresponding point sites from S141's faithful plane realization gives an induced physical unit-distance graph; no accidental edges appear.

For d=2,t=1,m=1 the deleted set is three sites and the surviving six induce a cycle. For d=8,t=1,m=2 the tariff is 729 among 6561, leaving 5832 sites of degree 14. For d=16,t=2,m=2 it is 3^14, leaving degree 28. The two independent repeats per projective line are essential: a single repeat gives one removed neighbor, not the two required per lost layer.

## General alphabet extension
For prime power q, use H=K_q^{square d}, degree D=(q-1)d, N=q^d. To leave k layers where s=D-2k>0, deletion of r sites forces
(D+s)r>=sN+2e(R).
Whenever d=s(q^m-1)/(q-1) and k=(D-s)/2 is integral, repeat each projective direction in F_q^m exactly s times. The same syndrome argument gives an independent R of size N/q^m and a 2k-regular survivor, achieving the bound exactly. This is a Hamming-graph theorem for general q, not a planar realization claim for q>3.

## Further capacity observer
When the unrounded lower bound is achieved by any R, define S=V\R and b(v)=deg_S(v)-2k. Its sum is zero. The exact remaining Hall tests are
sum_(v in W) b(v) <= |delta_S(W)| for all W subset S.
This follows by summing degrees in W. Applying the tests to W and S\W gives an absolute value bound, so a full saturated deletion board is feasible iff the signed degree imbalance across each cut is paid by its actual crossing edges. The projective construction has b(v)=0 individually. The inequality is the natural next search for non-linear or non-regular optimizers at dimensions not on the projective ladder.
