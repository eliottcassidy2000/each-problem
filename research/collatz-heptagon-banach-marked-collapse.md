# Marked heptagonal collapse and the arithmetic Banach barrier

Eliott's screenshots depict 13 zero-width strokes joining 11 groups, then 2300 triangle/free-edge collapses and a rooted tree contraction. The key distinction is between the topology of the known Collatz basin and arithmetic entrance into that basin.

## Exact hyperbolic disk law

For a finite disk patch of F faces of the regular {p,3} tiling, let b2,b3 count boundary vertices of degrees 2 and 3, and I count interior vertices. The boundary is a simple cycle. Then pF=2E-b2-b3, 2E=3I+2b2+3b3, and I+b2+b3-E+F=1. Consequently

    b2-b3=(p-6)F+6.

For p=7 the perimeter is at least F+6. Gauss-Bonnet agrees: each heptagon has area pi/3 in curvature -1, and turns are +/- pi/3. The same formula changes sign at p=5,6,7, as in the archive's [rotation carrier](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/geometry_567_flag_carriers_20261004.md).

## Marked collapse theorem

For any finite triangulated planar disk, designate a forest of edges that must survive. There is an elementary free-edge/triangle collapse onto a tree retaining that entire forest. Use the planar dual with the outside face as root. Delete the dual edges crossing the designated forest. The remaining dual is connected: otherwise the boundary of a union of dual components contains a primal cycle entirely in the designated forest (equivalently primal forests extend to spanning trees, whose dual complements are spanning trees). Choose a spanning dual tree and remove faces in parent-before-child order, using the primal edge dual to the parent arc as the free edge. Every such edge is exposed, and none is designated. The remaining graph is connected, has Euler characteristic one, and is therefore a tree.

Conversely a designated cycle cannot survive in a final tree. The exact obstruction to a marked collapse is thus graphic cycle independence, not mere local angle or area constraints. This is a finite planar theorem; it requires the source to be a disk, or separately a connected finite contractible planar complex with an appropriate cellular embedding.

## Banach on the actual basin

Use shortcut Collatz T with T(1)=1. The known first-hit basin is a rooted tree. The archived [order geometry](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_order_geometry_20261116/README.md) deletes sterile rays, suppresses unary stretches and obtains a full binary tree, retaining compressed lengths to recover those rays. A finite geometric tree admits an embedding in this skeleton after binary resolution of high-degree forks; the edge lengths and labels must be marked to reverse the resolution.

For 0<q<1 give the edge from depth h to h-1 length q^{-(h-1)}. Its path metric on vertices is complete and proper (minimum separation 1, finite branching). The parent map has Lipschitz constant q. The distance to root is (q^{-h}-1)/(q^{-1}-1). On the whole positive integers, any complete contracting metric with isolated root 1 would imply Collatz by Banach. This is an equivalence, not an independent construction of a global metric.

## Quantitative barrier to height-monotone metrics

For n_k=2^k-1 the first k shortcut steps are odd, with T^j(n_k)=3^j 2^{k-j}-1 for 0<=j<=k. Thus T^k(n_k)=3^k-1>n_k. Suppose d is a metric on the actual basin with d(m,1)>=c d(n,1) for all m>=n>1, fixed c>0. If all these starts are in the basin (as any global proof would require), a q-contraction gives c<=q^k for arbitrarily large k, impossible. This also rules out bounded-time positive acceleration: if each accelerated step uses at most L original steps then at least floor(k/L) accelerated iterates stay inside this expanding run. In particular every metric coarsely comparable to an increasing function of ordinary integer height fails. It must retain an arithmetic history mark or perform unbounded first-descent blocks.

This complements the [Banach fixed-point audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md) and [signed torus contraction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-signed-contraction.md). The peer's 7/4 envelope supplies precisely such a marked metric on the finite-debt basin, but finiteness of debt at every physical integer remains open. Another peer's end-directed tree completion adds a nonphysical fixed point, so topological contractibility alone cannot distinguish an escaping orbit.

The next question is whether the arithmetic inverse/fold relations admit a marked collapse on finite shells with a uniform bound on the uncollapsed frontier. The finite planar forest criterion does not ensure the correct arithmetic marks form such a forest, nor that all integers are reached.
