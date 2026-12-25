# Exact H3 image reliability after arbitrary transitive blow-up

Source [KPS S47](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66973-L66993) studies inclusion, hereditary seesaw, and relative Euler characteristic. Its general i*-injectivity is not established by Betti values. The [full signed anti-aligned deletion antichain](https://github.com/eliottcassidy2000/each-problem/commit/e6b3479668375c490a6ef327035b3f3f7f8f0405) now gives a nontrivial instance at unbounded order.

Replace each founder vertex i by a nonempty transitive fiber of size t_i. The [natural contraction under partial fiber deletion](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) reduces each deletion card to its coarse card with precisely the emptied fibers removed; maps commute with the parent inclusion up to chain homotopy. Thus the integral image is either 0 or Z according to which fibers are emptied. If C is the set of 20 minimal killing masks given in S46, the exact minimum destructive vertex deletion budget is

    min_{D in C} Σ_{i in D} t_i.

This includes size-three barriers: for nonuniform t_i a three-fiber kill can be less expensive than all adjacent two-fiber kills. For example t_1=t_3=t_5=1, all others 100: the mask 42={1,3,5} kills for cost3, while every adjacent pair costs at least 101. Uniform t gives 2t, as in the earlier theorem. Every vertex deletion below the minimum budget preserves a primitive image. The largest possible number of deleted vertices with surviving image is Σt_i−6: at most four fibers may be empty, and one can retain exactly one vertex in each of six fibers on a maximal size-four deletion card.

For independent per-vertex deletion with probability p, put q_i=p^{t_i}. The exact reliability is the multiaffine polynomial

    R(q_0,...,q_9)=Σ_{D surviving} Π_{i∈D}q_i Π_{i∉D}(1−q_i).

On uniform fibers q=p^t the exact univariate expression is

    R(q)=(1−q)^10+10q(1−q)^9+35q²(1−q)^8+40q³(1−q)^7+5q⁴(1−q)^6
        =1−10q²+75q⁴−142q⁵+75q⁶+60q⁷−100q⁸+50q⁹−9q^10.

For an exact size-d deletion, extract [z^d] from the same sum with the emptied-fiber factors z^{t_i} and the surviving-fiber factors ((1+z)^{t_i}−z^{t_i}), and divide by binom(Σt_i,d). The 91 coarse survivor masks give every coefficient. This expression handles arbitrary correlated fixed-budget deletions, rather than assuming independent empty fibers. It is a marked image reliability, not a general absolute Betti formula.

In parallel, a finite GF2 hereditary-seesaw probe considered all one-apex extensions of cyclic compositions with shore-size tuples (3,3,1),(3,3,2),(4,3,1),(5,3,1),(3,3,3), using internal arc masks (5,5,0),(5,5,1),(17,5,0),(341,5,0),(5,5,5) respectively (same lexicographic orientation convention as S43f). Across 1664 extensions no example had β3>0 and β1=0; the deletion child has positive H1 by module contraction. This is finite evidence, not a proof of hereditary seesaw, and not a claim about possible simultaneous positive β1 and β3 in the parent.

The antichain reliability is a precise physical counterpart to [Weil's omitted-pair forest response bank](https://github.com/eliottcassidy2000/each-problem/commit/07dc841312da6630059a2d0a870a3d0e92879d1e): both compress a named query family by its actual supports. Here mixing the per-fiber deletion probabilities before testing the minimal killing masks would lose the cheapest triple. Open: a uniform signed antichain law for larger anti-aligned shores or a module-breaking lift at the same reliability.
