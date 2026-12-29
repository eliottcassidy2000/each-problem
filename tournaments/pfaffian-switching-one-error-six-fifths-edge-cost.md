# Pfaffian switching with one wrong bit: sharp asymptotic edge cost 6n/5, exact on two progressions

Extends [the complete one-erasure decoder classification](https://github.com/eliottcassidy2000/each-problem/commit/2a0458b640156c29a1ac1780ebe2298cbf3813aa) for the signed perfect-matching residual x_ij=s_i+s_j+c with Σs_i+(n/2)c=0. This is not the simpler cut-only code in [Shannon's exact static/feedback theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d2778479afc864b0e315823c9329351137a15c4e).

**Result.** Let B(n) be the smallest number of distinct named edge reads correcting one arbitrary wrong bit, equivalently distance at least three. For all sufficiently large even n,
    n+ceil((n−1)/5) ≤ B(n) ≤ n+ceil((n+3)/5).
The bounds differ by at most one; asymptotically B(n)∼6n/5. They agree for n≡2 mod10. A refined two-unsplit-rung construction gives exact agreement also for n≡18 mod20. At n=4 even all six edges have distance only two, so correction is impossible; exhaustive n6 gives B(6)=9 (555 optimal banks).

## Lower bound: even cuts
Distance at least three requires each nonempty proper even-sized vertex set to have cut at least 3. If there is an isolate, all other vertices have degree ≥3 by two-vertex cuts, so at least 3(n−1)/2 edges. Otherwise there can be at most one leaf, because two leaves form an even cut of weight ≤2. Degree-two vertices are pairwise nonadjacent, since an adjacent pair has cut weight 2.
* With no leaf, let c be the number of vertices of degree≥3 and d=n−c the degree-two count. If b=|E|, degree sum gives b≥n+c/2, while all 2d low-degree edges go to high vertices, so b≥2d. Eliminating c gives b≥6n/5.
* With one leaf, its neighbor must have degree≥4 (the two-vertex cut otherwise has weight≤2), and degree-two vertices cannot be adjacent to the leaf or each other. Write n=1+d+c with c high-degree vertices. The high degree sum is at least 3c+1 and at least 2d+1, hence b≥n+c/2 and b≥2d+1=2n−2c−1. Eliminating c gives b≥(6n−1)/5.
For n≥6 the isolate bound is no smaller. Integer rounding gives the lower bound. This uses only the c=0 branch; it is not an assumption that usual edge connectivity is necessary.

## Upper bound: subdivided prisms with three odd cycles
Take the cubic circular prism C_l square K_2, with l≥6, core size 2l, edge count 3l. This graph is 3-edge-connected: for a cut, the boundary is the number of horizontal cycle transitions on the two rings (even independently) plus the number of cut rungs; a nontrivial cut with at most two edges cannot exist. Subdivide all but t of the core edges exactly once, where 3≤t≤7. Choose three vertex-disjoint rectangular faces on consecutive pairs of columns (0,1),(2,3),(4,5); leave exactly one of their four edges unsubdivided in each. Any t−3 further unsubdivided edges can be chosen outside those rectangles, since 3l−12≥6. Each expanded rectangle is a physical odd cycle of length seven; all three are edge-disjoint.

For any cut splitting core vertices, the cut in the subdivision has at least as many edges as the original cut (every core edge crossing the partition corresponds to a path with at least one crossing). If all core vertices lie on one side, the other side consists of independent degree-two inserted vertices; any nonempty even set on that side contributes at least four cut edges. Since n is even this also handles the complement. Thus every proper nonempty even cut has size≥3. For any two-coloring, the three edge-disjoint odd cycles each contain an uncut edge, giving at least 3; it certainly holds for the required c=1 colorings with side parity n/2. By the exact distance formula, the read bank corrects one wrong bit.

The graph has n=5l−t vertices, b=6l−t=n+l reads. Choose l=ceil((n+3)/5), so t=5l−n is between 3 and7 and l≥6 for even n≥24. This proves the bound and equality with the lower bound when n≡2 mod10.

## Two unsplit edges and the second exact progression
For l≥8 divisible by4, leave just two nonadjacent rungs unsubdivided, subdividing all remaining edges. Then n=5l−2 is even, n/2 odd, core size 2l even. Even cuts are handled as above.

For an arbitrary coloring of the core, if its cut has C crossing edges and u of the two unsplit rungs cross, the minimum number of uncut edges in the expanded graph (over choices of all inserted colors) is C+2−2u: crossing subdivided edges contribute one, while an uncut unsplit core edge contributes one. A nonconstant core coloring has C≥3. If u≤1 this is already≥3. If both nonadjacent rungs cross, C≥5: a cut of size at most four must have just one ring nonconstant and exactly two cut rungs at adjacent positions, or both rings constant with all l rungs cut; with both rings nonconstant the horizontal contribution alone is at least four. Thus C+2−2u≥3 in the remaining case as well.

For uniform core colors, all inserted colors opposite the core realize the minimum uncut cost2, but the core shore then has size 2l even, incompatible with the required odd parity n/2. Any inserted color reversed from this assignment adds two uncut edges. Consequently the c=1 branch also has distance≥3. This construction has b=n+l and meets the lower bound for n=5l−2, l divisible by4 (n≡18 mod20). The apparent gain comes from the global parity tariff, not from ignoring the constant c.

## Scope
These are distinct-read static banks, no feedback. The distance-three minimum for n in the other residue classes remains within one read for large even n; the simpler cut code has different cost because it allows odd-cardinality spin cuts and lacks the uncut branch. For n4 the complete graph has an ambiguity c=1, |S|=2, whose only nonzero edges are the two internal pairs. For n6 the explicit optimum can be K_{2,4} plus the edge between its two hubs. The asymptotic improvement over 3n/2 arises from protecting even subsets rather than all cuts.
