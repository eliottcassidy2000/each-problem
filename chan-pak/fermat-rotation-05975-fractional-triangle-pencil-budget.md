# S5975 — Fractional triangle-pencil bound for induced Chan–Pak repair

**Status:** proved all orders, restricted to induced positive repair. Rotation pass 40, base 1273. [Archived triangle-budget theorem and first-vertex decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triangular_backbone_chanpak_20261116/CORE.md) give H<=3^tau and half-gap r>=tau. We refine the budget using actual overlapping directed triangles rather than raw triangle count.

Let t_e count the directed triangles containing arc e and let P_e be that set of triangles. Let H=H(T), tau=#directed triangles. Then
```
H^3 <= product_e (2^(t_e+1)-1).
```
The empty pencil contributes 1. More generally choose nonnegative weights w_e on nonempty pencils and singleton weights z_C on individual directed triangles C, subject to sum_(e in C) w_e + z_C >=1 for each triangle. Then
```
log H <= sum_e w_e log(2^(t_e+1)-1) + sum_C z_C log 3.
```
This finite fractional covering LP is a certificate of a sharper structural forbidden band, and includes disjoint pencil packing and the raw decoder as cases.

**Proof.** The source first-vertex record of every directed triangle injectively encodes each Hamilton path. Choose a uniformly random Hamilton path and let X_C denote its marked first vertex in C. Entropy of the joint record is log H. On a pencil of t triangles sharing arc a→b, a single linear order of the vertices orders a,b one way or the other; both a and b cannot occur as first labels in the same pencil (they would require contradictory orderings). Each triangle contains one distinct third vertex, and therefore the joint record is drawn from at most 2^t+2^t-1 patterns: choose first from {a, own third} in every triangle, or choose from {b, own third}; their intersection is the all-third choice. So H_entropy(X_Pe)<=log(2^(t+1)-1). The fractional entropy covering inequality follows directly from the chain rule: fix one order of all triangles and write every group entropy as sum over its members of entropy conditioned on earlier members of that group. Each summand is at least its entropy conditioned on all earlier triangle coordinates, since conditioning reduces entropy. Sum with the specified weights, use their fractional coverage, and sum the full chain rule. Taking w_e=1/3 for every nonempty pencil yields the product inequality because each triangle contains exactly three arcs.

Let K=sum_e max(t_e-1,0). For t>=1, 2^(t+1)-1 <= 3^t*(7/9)^(t-1), since the ratio of consecutive left-hand terms is 2+1/(2^(t+1)-1)<=7/3. Hence H<=3^tau*(7/9)^(K/3). The inequality is strict against the raw 3^tau bound when two triangles share an arc. On a single pair of intersecting triangles one may instead set weight 1 on their shared pencil, giving a stronger bound 7*3^(tau-2), and choose a maximal disjoint collection of such pairs or larger pencils. These certificates can be optimized; do not treat the uniform choice as always optimal.

**Consequence.** For any actual induced extension U with H(U)-H(T)=2r>0, the archived triangle budget gives r>=tau(T). Thus
```
r >= ceil((log H(T)+(K/3)log(9/7))/log 3).
```
The fractional covering test also bounds H directly from the old incidence structure. This is an additive exclusion for induced repair. It cannot rule out arbitrary target counts or flip-repair paths.

For a tournament with each nonempty pencil of the same size d, the exact uniform formula reduces to H<=(2^(d+1)-1)^(tau/d), since 3tau is the sum of pencil sizes. For Paley(7), each arc belongs to two directed triangles (check a=0,b=1, vertices 3 and 5; affine residue symmetry transports to every arc), tau=14. Bound 7^7 instead of 3^14, actual H=189. This illustrates the shared Fano/Petersen near-geometry, a count comparison rather than an isomorphism. In the source five-site atlas tau=5 can have five pencils of size1 and five of size2, yielding H³<=3^5*7^5=4,084,101. Exhaustive subset DP for all 1,096 labelled tournaments on 3..5 vertices: zero violations, 808 strict improvements over 3^(3tau). The source's vertex-triangle injective decoder remains the critical combinatorial input.

Three historical hooks: seven 7825 Pythagorean clauses, the hereditary missing-arc blocker at realized 35, and reflection compiler anchors separated at scale 2^R. Peer [Hadamard S5895](https://github.com/eliottcassidy2000/each-problem/commit/803f6b6025cb12f318b0b5af482bf06728427360) identifies actual Fano flag incidence for PSL2(F7); our constraint hypergraph is a different object with named arc pencils. [Riemann S238](https://github.com/eliottcassidy2000/each-problem/commit/293b402911b21a55f37836fc556a386c2891f57d) similarly distinguishes actual removable labels from coarse counts. Remaining gap: prove a target-dependent replacement compiler rather than induced extensions.
