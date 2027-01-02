# Seed survival: convex-hull variance and a sharper marked window

Read the entire [Skeleton section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/skeleton.tex), blob 7c11c98d982a82ce24fe34f595f49dc0dce5c051. The two trunk operations, dual construction, barycentric retraction onto a pure system, diameter bound, edge-face comparison with opposite spoke exception, Shield Rule and Seed Survival are distinct steps. The following refinement concerns the final convex-hull geometry of Seed Survival, not independent verification of all the earlier geometric hypotheses.

## Lemma (marked witness mass)

Let C be any nonempty compact subset of Euclidean space of diameter at most D. Let x,p be physical points of distance 1, each within delta of conv(C). Choose x',p' in conv(C) with |x'-x|,|p'-p| <= delta, and let a finite probability measure on C have barycenter x' (such a measure exists by Caratheodory). Then

E |q-x|^2 = E |q-p'|^2 - |x'-p'|^2 + |x'-x|^2
          <= D^2 - (1-2delta)^2 + delta^2

provided delta <= 1/2. In particular some q in C satisfies that bound, and for any R>0 the measure of q with |q-x|<R is at least 1 - (D^2-(1-2delta)^2+delta^2)/R^2 (with a nonpositive right side understood as vacuous).

Proof: expand each squared norm about the barycenter x'; the linear terms vanish. Every q in C and p' in conv(C) have distance <=D by convexity of the norm. The triangle inequality gives |x'-p'|>=1-2delta. Markov's inequality proves the mass statement.

For the source D=1+5delta, this improves the squared witness bound from 14delta+36delta^2 to **14delta+22delta^2** and supplies a mass budget for every literal convex representation of x'. The original proof chose a support maximizer. We need only one near point, so the barycentric choice suffices. No assertion is made that the barycentric measure is physical arclength or sampling measure.

For delta<=1/100 the estimate is sharp for general compact C: take p=(0,0), x=(1,0), C={(delta,0), (1-delta,+y), (1-delta,-y)}, y^2=14delta+21delta^2. Distances from the first point to each other point equal D; the other pair has distance <=D, since 4y^2<=D^2 in this range. The midpoint of that pair is x', the first point p'. The minimum squared distance to x is delta^2+y^2; the first point is farther. This is a sharp finite-set example, not a sharpness assertion for loops surrounding a wheel. Checked these inequalities at 100 positive rational scales delta=i/10000.

## Application to actual source's two marked arcs

The proof establishes (conditional on its preceding network hypotheses) that a lost wheel gives a compact loop C disjoint from the center tile, diam C<=D, with A in conv(C) and the projected physical body within delta of A. Thus the lemma applies to each fixed physical regular arc test x and its unit circle center p separately. If the two test neighborhoods have a common radius r<=1/4, choose 0<delta<=r^2/16. Then delta<=1/100, and for either authenticator the distance to x is at most 2delta+sqrt(14delta+22delta^2)<r: the square root is <=sqrt(14+22/256)*r/4 and 2delta<=r/32. This gives a concrete common sample scale for the source's local palette contradiction (assuming its neighborhoods). One arc alone defeats the two-color-everywhere system loop; two differently labeled arcs defeat a single-color loop. These cannot be replaced by just an unmarked diameter estimate.

The structure is a convex variance transfer: in contrast with a rhombic or tetrahedral equal-length mark, a barycenter cancels linear displacement *before* the quadratic charge. It connects to the earlier marked convex-hull support and triangle overlap ledgers, without asserting an additional coloring theorem or checking the entire HN proof.