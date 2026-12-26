# Transfer 1246 — Permutohedron score lattice strata and the exact dimensions of their cube fibers

Source: https://github.com/eliottcassidy2000/math/commit/04223af50cca998c5608fabf4973cda7cb2daef4 (Opus March22 S202). The score map sends the orientation cube affinely onto the permutohedron as a zonotope, but most lattice points are not vertices. Here is a face-by-face integer count and fiber-dimension law.

Let Z_n=Σ_{i<j}[e_i,e_j] ⊂ {Σx_i=M}. For t positive integer let L_n(t)=#(t Z_n∩Z^n). Then L_n(t)=Σ_{F forest on [n]} t^{|E(F)|}. The number I_n(t) of relative interior lattice points is (−1)^(n−1)L_n(−t) (Ehrhart reciprocity). For n=1 both equal1. We give a direct deletion-contraction proof of the first formula; reciprocity is the usual lattice-polytope theorem, not a statistical approximation.

For a multigraph G, translate edge segments to [0,e_i−e_j] in the natural zero-sum lattice on each connected component. Delete a nonloop edge e and project along its primitive direction to the contraction G/e. Fibers of t Z_{G−e} over integer projected points are intervals with integer endpoints (including points), because fixing contracted scores is an integral bounded flow problem on the contracted graph; each endpoint optimizes an integral linear objective in the original edge variables, and the contracted incidence constraint matrix is totally unimodular with integral capacities [0,t]. To justify integrality directly, an extreme fractional flow would have fractional edges supporting an undirected cycle (or a loop); traversal perturbation preserves balances and capacities, contradicting extremality. A fractional forest has a leaf whose integer balance forces its only fractional edge integral. Thus the endpoints are integral, and every projected lattice point has a lift. Adding t times the segment increases lattice count on each such line by exactly t. Therefore L_G=L_{G−e}+t L_{G/e}, loops ignored; this is exactly the forest polynomial recurrence (forests containing e correspond after contraction to forests avoiding loops), base edgeless graph one. The argument also covers disconnected graphs using component zero-sum lattices and the same projection.

## Explicit stratum formula
A face of Z_n corresponds to ordered partition B_1|...|B_r of [n], block sizes b_i; a linear weight exposing the face is constant inside blocks and strictly ordered between. Every cross-block edge is thereby forced toward one winner, and remaining free edge variables split into internal cubes. For a score point s in the relative interior of that face of t Z_n:
    dim(real score fiber over s) = Σ_i (b_i−1)(b_i−2)/2.
Proof: cross variables forced at endpoints 0 or t. Each internal block zonotope point in its relative interior has a preimage in the open internal cube: linear map sends relative interior onto relative interior (or choose convex mixture of a central open point with a point beyond s along its ray, still in the zonotope). Internal incidence rank b_i−1, free variables binom(b_i,2), giving the dimension. Even for t=1 this describes a real polytope, not the number of integral tournament preimages.

Relative interior lattice points per face are Π I_{b_i}(t), by product plus integer translation of forced score contributions. Hence exact generating distribution by fiber dimension is
    Σ_s z^{dim fiber(s)} = Σ_{ordered partitions B_1|...|B_r} Π_i [I_{b_i}(t) z^{(b_i−1)(b_i−2)/2}].
Equivalently exponential generating function across n is 1/[1−Σ_{b≥1} I_b(t) z^{(b−1)(b−2)/2} x^b/b!]. This is a face-stratified refinement of the total forest count; all individual dimensions are determined by the named tight cuts. For t=1 the lattice points are named tournament scores: incidence integrality gives at least one orientation for each lattice point, since capacities [0,1] are integral. A score lies in interior iff EVERY realizing tournament is strongly connected: a nonstrong condensation gives a nonempty proper forced directed cut, making the cut inequality tight; any tight cut forces all of its cross orientations uniformly in every realization. Boundary depth is thus a literal fiber-rank loss, not merely a score-moment signal.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/68d4086cb9d725e72f8efbfbe2b4eb88024a9902 — kind-pasteur-2026-07-02-S5: HYP-3962 module-0 merge repair (canonical RatIntervals = Norm engine + comb/density + compat shim; root dedupe; lake green) + shape-space study reflection (V-independence => finite shape space; THM-606 constant inflation; the free clip = no-invariant recursion)
- https://github.com/eliottcassidy2000/math/commit/2dab9881487757914dd9519c2648194f28a13e2d — klein-2026-07-08-S182: LEM-007 triple-overlap mass law (iid=L^j, {0,1,n}=L^2/n via THM-641) + covering variance structure (c_lead=Var(ov)/2=7.64e-4 exact, net c~5.85e-5 after 92% S_3+ cancellation) + honest brick-B c-correction (E[W]>=0.1393); HYP-5387
- https://github.com/eliottcassidy2000/math/commit/32395940a08175e93689c19157daabae4bc79028 — klein-2026-06-30-S48: HYP-3750 -- classify non-difference-closed tight sets. Diff-closed = dilated AP mod (n+1); non-diff-closed = duplication+drop mod (n+1), TWO sub-types: GW-type (v->2v) and CROSS-type ({1,3,4,5,9}, {1,4,5,6,7,11,13}, drop v dup unrelated) -- cross-type REFUTES 'all like GW'. But near-APs finite per n (census 0,1,0,2,0) => tight locus finite => fattening lemma holds with the broader classification

The recent periodic macro-clock block packing retains actual phases rather than a scalar count. Here the ordered blocks retain the entire equality stratum. This is an affine score-fiber law, not an isomorphism or Hamilton count reconstruction.

## Finite exact dimension census at t=1
Enumerate all orientation masks through n=6, deduplicate named score vectors. Sort the scores, cut after j whenever the prefix sum is binom(j,2); these tight cuts give the ordered blocks (cross-cut scores cannot tie). Compute dimension from block sizes. Results:
```
[1,1,{"0":1}]
[2,2,{"0":2}]
[3,7,{"0":6,"1":1}]
[4,38,{"0":24,"1":8,"3":6}]
[5,291,{"0":120,"1":60,"3":60,"6":51}]
[6,2932,{"0":720,"1":480,"2":20,"3":540,"6":612,"10":560}]
```
