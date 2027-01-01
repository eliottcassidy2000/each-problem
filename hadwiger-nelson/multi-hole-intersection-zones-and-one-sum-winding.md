# Finite-hole contour iteration and a sufficient one-sum winding mark

2027-01-01. Full personal manuscript reading §40, pp212–216, including Fig.30 (the outermost enclosing polygon passes beyond multiple annuli although the old observer meets only one). The actual argument flips the AA companion tokens to obtain closed sides; active parts and bounded pocket/obstacle components are clopen. Finite square neighborhoods avoid the dust by first trapping relevant dust in a compact clopen subset. Initial contours are disjoint within radius 22. The Influence Lemma is stated here, proved in §41; no independent replay of the physical comparison rule is claimed.

## Finite-bank extension of Proposition 40.2

Suppose there are m>=2 pairwise disjoint holes D_a and two closed sides covering their common exterior X, with initial disjoint observers Gamma_a in the same side around exactly their own holes. Assume the source's polygonal neighborhood construction avoiding dust, and for each observer Gamma_a a compact relatively clopen zone Omega_a in its side intersected with X, containing Gamma_a, on which each ordinary polar angle about p_b, b!=a, lifts to a real function. Then the full outward iteration and all earlier-stage same-side zone avoidance work for m holes, not only two.

Indeed Omega_b cannot meet Gamma_a for b!=a: clopenness and connectedness would put Gamma_a wholly in Omega_b, whose lift about p_a would contradict winding ±1. Set

E_a = Omega_a minus union_{b!=a} Omega_b.

All E_a are compact clopen in the same closed exterior side, pairwise disjoint, and contain their corresponding observers. Every other polar lift extends to an open neighborhood of E_a by extending the real function, then correcting the short circular error, as in §40. Choose disjoint polygonal neighborhoods N_a avoiding the closed remainder of the side, with their boundaries missing dust. Since the bank is finite, the finite intersection of all these open lift neighborhoods for each a is still an open neighborhood of E_a. The outermost enclosing boundary polygon Gamma'_a encloses the old observer. It encloses no other p_b by the lifted angles; no new curve can cross an old curve at another hole because that old curve lies in a disjoint neighborhood. Thus all new polygons remain disjoint in the common exterior, lie in the opposite side, and surround only their own holes.

For any later observer about a in the old side, intersection with Omega_b for b!=a is again impossible by its winding. If it meets Omega_a, connectedness would place it entirely in E_a, hence in int N_a. An enclosing boundary polygon would then contradict the outermost choice and the strict nesting about a. This preserves *all* old zones' avoidance, not only immediate predecessors.

The pairwise zones, if available in the same carrier coordinates and sides on each two-hole exterior, suffice to supply the simultaneous lift assumption: intersect the finitely many zones for a fixed home observer, then restrict to X. This keeps the observer, compact relative clopenness, and all required lifts. It does not produce a simultaneous Trace Rule with a single comparison; those comparisons can be different. The geometry and liveness at the later proof stages must therefore be checked separately.

## One scalar lift is topologically sufficient

For each home a, define G_a=sum_{b!=a} g_b in R/Z, with the g_b ordinary polar angles about p_b. In fact it suffices that *this single sum* have a real lift on Omega_a, not that every individual other angle lift there. For a positively oriented simple Jordan observer enclosing its own hole but no other, the winding of G_b along it is 1 whenever b differs from its home. More generally on any positively oriented simple Jordan curve avoiding the marked points the degree of G_a is exactly the number of other marked points inside. Thus zero degree implies no other mark inside. The same extension-to-neighborhood, disjointification and nested-contour proof applies. Positive integer coefficients in the sum work equally well.

This is a lossless scalar compression for this particular topological read because all enclosed-site winding contributions have the same sign. It is not a general H^1 equivalence: a nonsimple loop can have opposite winding signs about different holes and cancel in the sum. Nor does the summed angle inherit the source's quantitative near-angle bound (34). It would be invalid to feed it directly to the physical Influence or Trace Rule without another estimate.

## Marked path consequence

Fix any continuous path between the interiors of two different holes. Every observer surrounding one of these holes, avoiding the other, intersects the path, by Jordan separation. Hence even a very large finite bank of holes cannot evade the one-dimensional compact path accumulation mechanism by spreading the observers across many exterior regions. It is the trace and near-angle estimates, not merely the choice of the number of holes, that still furnish the contradiction.

The source proves two-hole existence and its own §40 iteration. The results here are a finite-bank topological implication, conditional on simultaneous zones on the same carrier; they do not claim a different proof of the plane chromatic number or a uniform geometric liveness theorem for arbitrary hole families.
