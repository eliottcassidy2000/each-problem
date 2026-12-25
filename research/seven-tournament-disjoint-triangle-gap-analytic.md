# Why a seven-vertex tournament cannot have exactly thirteen disjoint triangle pairs

This gives a census-free deletion-card proof of the top gap in the [seven-site triangle-packing census](https://github.com/eliottcassidy2000/each-problem/commit/56fbb5c738ffc5f67ee39878adc1b047b00c84d2). Let c be the number of directed triangles and d the number of unordered vertex-disjoint pairs. Then d≤14; equality holds only for the cyclic interval tournament (up to relabeling), and d≠13.

For every cyclic triangle C its four-vertex complement has at most two cyclic triangles. For a four-board Q, the number of its extreme vertices (sources or sinks) equals 2−c_3(Q): the transitive type has two, the triangle with an apex has one, and the strong type has zero. Hence the total number of marked extremes across cyclic deletion cards is exactly 2(c−d). The score count gives

    c = 14 − (1/2) Σ_v(outdeg(v)−3)².

If d=13, either the score multiset is (2,3,3,3,3,3,4) and all cyclic deletion cards have zero extremes, or the tournament is regular and the total extreme debt is two.

## Almost regular is impossible at zero debt

Let v be the degree-four vertex, with in-neighbors a,b and a→b. For any u∈N⁺(v), if {a,b,u} were cyclic then v would be a source in its complement. Therefore each out-neighbor of b in N⁺(v) is also beaten by a. The former set has size at least one since b beats v but loses to a and has degree at least two. The latter has size at most one since a beats b,v and is not degree four. Thus both sets equal {u₀}, and b is the unique degree-two vertex. The vertex u₀ loses to v,a,b and must beat all other three vertices, since its score is three. These three vertices beat both a and b, lose to v,u₀, and each has score three. They must therefore form a directed triangle. Its complement makes u₀ a sink, contradicting zero debt.

## Regular cannot have debt two

For a degree-three vertex, its extreme appearances in cyclic deletion cards are precisely the directed-triangle occurrences of its out- and in-neighborhoods: deleting its whole out-neighborhood makes a sink, and deleting its whole in-neighborhood makes a source. In a regular board the numbers of cyclic out- and cyclic in-neighborhoods are equal: the total number of sources among all four-subsets is equal to the sink total, by summing binom(outdeg(v),3) and binom(indeg(v),3); transitive four-subsets supply one of each, and the remaining contribution is exactly the two neighborhood counts. Thus debt two would mean exactly one cyclic out-neighborhood.

Suppose v has a cyclic out-neighborhood O and let I=N⁻(v). Each member of O loses to exactly one member of I, since it already loses to v and to one member of O. If I is cyclic, each member x of I beats exactly one y of O. Its successor x′ within I loses to y (the only member of I beating y is x). Hence v→y→x′→v occurs in the out-neighborhood of x. If I is transitive, use its middle vertex x: it beats v, the sink x′ of I, and exactly one y∈O. Again y beats x′, giving the same cyclic out-neighborhood. Either way at least one vertex other than v has a cyclic out-neighborhood. This rules out debt two.

## Equality and the exact count

If d=14, regularity is forced and the debt is zero. Pick v, with transitive out-neighborhood a→b→c and transitive in-neighborhood d→e→f, with the transitive shortcuts understood. The 3×3 incidence from I to O has row sums (0,1,2) and column sums (2,1,0), forced by the global scores. This determines it uniquely: e→a, f→a,b and no other I-to-O arcs. Thus v,a,b,c,d,e,f in this order is the cyclic interval board, where each site points to the next three. Conversely its in-/out-neighborhoods are all transitive, so it attains 14. A rotation moves the distinguished vertex transitively, and fixing that vertex fixes the internal order of both neighborhoods. The automorphism group has order seven. There are therefore exactly 7!/7=720 labeled maximizers, now without a 2^21-board search.

Three archive analogies: [alternating truncation's exact deficit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16740-L16747) motivates pricing each failing deletion card exactly; [divisor-subset quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47515-L47522) illustrates why a conditional decomposition needs its correction term; [named good-cut transport](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60366-L60373) gives the analogous separation between a gap at the boundary and a general large-order theorem. This result is for seven vertices, not a global extremality theorem.
