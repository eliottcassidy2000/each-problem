# A local endpoint-collision budget for Erdős–Gallai #151

Call an edge free if it belongs to no triangle. A safe set contains no ambient maximal clique of size at least two. This is a restricted neighborhood theorem toward [Erdős #151](https://www.erdosproblems.com/151). It combines the [clean-shadow method](https://github.com/eliottcassidy2000/math/blob/5837acad64de977f59e1e7d0585547f3d8e87afc/research/hardy_erdos151_free_edge_budget_clean_shadows_20261214.md) with a local collision statistic, in a different regime from the [local exposure bound](https://github.com/eliottcassidy2000/math/blob/6f361b5155e6fc3333876e813d178c33aca74039/research/erdos151_local_free_exposure_neighborhood_theorem.md).

Assume **no free edge touches a maximum-degree vertex**. At a degree-d center v, let b_v be the number of exterior vertices with a free edge into N(v), and q_v the number of distinct endpoints in N(v) of these free edges. Put B=max b_v and η=max(0,max(b_v−q_v)). For any upper budgets B≥4 and η≥0 as defined, the following suffices for some degree-d open neighborhood to extend by one nonneighbor:
[
n\ge\lfloor d^2/2\rfloor,\qquad d\ge B+\eta+4.
]
Moreover if η=0, even d≥8 also works at the extra boundary B=d−3. There is no bound on the total free-edge count. For example at n=40,d=9, locally five distinct exposed outsiders are allowed when η=0, or four when η≤1. At even d=8, a matching of five free edges missing all maximum-degree vertices is allowed at n=32. The unrestricted matching result with threshold d−4 is [independent](https://github.com/eliottcassidy2000/math/blob/ad071031d947f1db4f9d9c0dc56e205ab3c62693/research/hardy_erdos151_matching_free_edges_degree_minus_four_20261214.md); the extra even case here keeps the endpoint restriction.

## Local counting

Assume no safe extension exists. Write S=N(v), U=V−(S∪{v}), F=G[S] for a degree-d center, and b=b_v. Every ordinary exterior vertex (not among the b exceptional ones) meets a link edge in F; otherwise it safely extends the neighborhood. All cliques in S extend by v. Since there is no free edge at v the link has no isolates. Let Δ be the sum of degree deficiencies in S, X=2|E(F)|−d, and E be the sum of k−2 at ordinary vertices of U and k at exceptional vertices, where k counts S-neighbors. With ε=d mod 2 and κ=2+ε, the exact cross-incidence count gives
[
\Delta+E+X\le\kappa+2b,\qquad X\ge\varepsilon,\qquad E\ge b,\qquad\Delta\ge q_v.
]
Every endpoint counted in q_v is submaximal, which is where the endpoint assumption is used. Hence at *every* degree-d center its link excess is at most K=κ+η. Also Δ+E≤2+2b and Δ≤b+2.

Call an ordinary exterior vertex clean when it has exactly two S-neighbors. At least |U|−E vertices are clean. At a degree-d site u∈S each clean visitor supplies a distinct distance-two vertex from v in the link at u, so there are at most X_u≤K such visitors (charge one edge beyond a neighbor of v, as in the clean-shadow proof). At a submaximal site the exterior degree is at most d−3, since it is adjacent to v and another link site. There are at most Δ submaximal sites. Provided d−3≥K, summing gives
[
2|U|\le dK+(d-3-K)\Delta+2E.
]
For d≥K+5, the last two terms are maximized subject to the local budget by Δ=b+2,E=b. Thus
[
2|U|\le d(K+B+2)-(K+1)B-2(K+3).
]
This contradicts 2|U|≥d²−2d−κ at d=B+η+4 and above. At the first allowed even d the difference is at least (η+1)B, and at the first allowed odd d it is at least (η+1)B−η−3; both are positive for B≥4. These two lower comparisons use the boundary polynomial on the respective parity, so if the boundary is of the other parity the first admissible value only increases the difference.

The parameter η can also be estimated globally when desired: if the f free edges have a matching of size μ, at most f−μ exterior witnesses at any center can require a nonmatching crossing edge, while all matched crossing endpoints are distinct. Thus η≤f−μ and B≤f, yielding d≥2f−μ+4 in this endpoint-restricted setting.

## The extra even degree when η=0

Set d=B+3 even with d≥8, so K=2. With b≤B the preceding upper bound is just **one** above the lower bound 2|U|≥d²−2d−2. In maximizing the right side, retaining X costs at least (d−5)X, and X is a nonnegative even integer. Thus under the no-extension assumption every degree-d link must be a matching.

Given an isolated link edge ac in N(v) with a of degree d, suppose a has two clean visitors. In the link at a, c is adjacent to v and to both visitors. Its excess cap 2 forces those three vertices to be leaves there. For these three leaves the number of exterior incidences minus the exterior incidences at c is at least 2d−2−Δ_a (their exterior degrees are d−2 minus deficiencies, and c's is at most d−4). This difference is at most E_a: an ordinary vertex seeing c can spend only its excess over two; one missing c must witness a link edge outside the three leaves; an exceptional vertex is charged for all its incidences. Hence 2d−2≤Δ_a+E_a≤2+2B, impossible at d=B+3. Thus every degree-d site sees at most one clean visitor, replacing K=2 by capacity one *in the matching-link census*.

There is at least one degree-d site in S because Δ≤B+2=d−1. If its matching mate is also full-degree, both sites lose at least one unit from the earlier capacity-two bound. If its mate is submaximal, that mate sees exactly the same clean visitors along their shared matching edge, so it contributes at most one instead of the budget of at least d−3 for a submaximal site. In either case the previous right-hand side drops by at least two, contradicting the one-unit slack. This proves the extra even boundary. It does not address the case where some free edge touches a maximum-degree site or remove the local hypothesis.
