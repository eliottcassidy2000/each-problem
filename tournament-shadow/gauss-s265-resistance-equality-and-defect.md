# S265: exact electrical resistance equality detects singleton SCC intervals

Status: all-order elementary proof extending the accepted path-shadow resistance bound. 10,650 exact marked-pair checks. Not an inverse theorem for arbitrary weighted graphs.

Source [S265](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md), [electrical response theorem G3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md). Let P range over the H directed Hamiltonian paths of T, W be the sum of their undirected adjacency matrices, and L_W=Σ_P L_P. The archive proves
    R_W(u,v) ≤ (1/H²)Σ_P d_P(u,v).
This note gives its exact equality locus, a nonnegative energy identity and a uniform strict-gap bound.

## Theorem
For distinct u,v, equality holds iff their strong components and every intervening strong component in the condensation chain are singletons. When equality holds and their ordered singleton interval has length s (number of edges), R_W=s/H. In particular in every strong tournament of order at least three the bound is strict at EVERY pair. Whenever strict,
    (1/H²)Σ_P d_P(u,v) − R_W(u,v) ≥ 1/[2(n−1)H²].
No spectral, effective-resistance-only reconstruction of the entire tournament is asserted.

## Energy identity
Ground vertex v and work on the remaining n−1 coordinates. Let b be the unit input at u, A_P the reduced path Laplacian, and Abar=(1/H)Σ_P A_P. All are positive definite. Set f_P=A_P^{-1}b and f=Abar^{-1}b. These are the grounded unit-current voltages for the individual path and normalized aggregate respectively. Then
    (1/H²)Σ_P d_P(u,v) − R_W(u,v)
       = (1/H²)Σ_P (f_P−f)^T A_P (f_P−f).
To check, expand the square, use A_P f_P=b, Σ_P A_P=H Abar, and d_P=b^T f_P. Since L_W=H Lbar, R_W=b^T f/H. All terms are nonnegative, and equality is exactly equality of the full grounded voltage vectors f_P for every path.

For a unit path the voltage is an integer at every site: it runs in unit steps from distance d_P(u,v) at u to 0 at v along the unique u–v segment, and remains constant on the two outside tails. This literal voltage vector, not just endpoint distance, is the decisive equality register.

## Classification
All directed Hamiltonian paths are obtained by independently choosing Hamiltonian paths of the strong components, traversed in their unique condensation order (all intercomponent edges point forward). Every nontrivial strong tournament admits a Hamilton cycle, hence rotating it gives a path beginning at any chosen vertex or ending at any chosen vertex. These are standard inherited endpoint facts.

If u and v belong to the same nontrivial component, cut one fixed Hamilton cycle at the predecessor of u and then at the successor of u. The two u–v segments follow the opposite arcs of that cycle. Their grounded voltages differ: if the two distances differ, compare at u; if equal, the cycle has even length ≥4 and a vertex strictly interior to one arc has an intermediate voltage on that path and an endpoint voltage on the other. Extend both paths by the same external component choices. Thus equality fails.

If u and v are in distinct components, assume u's is earlier (symmetry of resistance permits exchange). If either endpoint component is nontrivial, place that endpoint first or last via cycle cuts while other component paths stay fixed. The u–v distance differs by the size of that component minus one. If both endpoint components are singleton but some intervening component is nontrivial, the distance is fixed yet rotating a Hamilton cycle in that intervening block changes a named vertex's position strictly. It lies strictly on the u–v segment, so its voltage changes. Thus equality fails even though all the pair distances can agree.

If all components in the closed interval are singletons, the same consecutive segment connects u to v in every Hamiltonian path. All vertices in earlier components always have voltage d, all later vertices voltage 0, and the singleton interval has its unique stepwise voltage. Hence every f_P coincides, giving equality and value s/H.

## Discreteness gives a strict gap
Whenever equality fails choose P,Q and a grounded coordinate w with f_P(w)−f_Q(w) a nonzero integer. For any vector g grounded at v, Cauchy–Schwarz along the w–v path gives g^T A_P g ≥ g(w)^2/(n−1). Apply to f_P−f and f_Q−f, and use x²+y²≥(x−y)²/2. Their two contributions to the energy identity are at least 1/[2(n−1)H²]. This is a uniform explicit lower bound, not a sharp optimization claim. Higher path variation can only increase the defect.

## Checks
All labeled tournaments of orders 2..5, every unordered endpoint pair: 10,650 marked cases. Compute SCCs by transitive closure, enumerate all Hamilton paths, compute integer grounded voltages directly from positions, and compare equality of voltage vectors with the all-singleton interval criterion. Exactly 1,444 equality cases, no discrepancies. No floating point resistance test was used. This is auxiliary confirmation of the all-order proof.

## Lateral archive lenses
- [S151 ordinal pair insertion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/proof_routes/RESULT.md): ordered strong pieces carry actual boundary information rather than just scalar multiplicity. The singleton interval here is exactly the part of the order whose path positions cannot fluctuate.
- [S160 first-applicable priority tilings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/priority_tilings/NOTE.md): a mark is necessary before an external observer can read the actual ordered state. Here a named interior voltage distinguishes even equal u–v distances.
- [S242 elliptic halving depth and denominator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S242.md): discreteness produces a genuine residual bound, rather than a bare nonzero condition. Integer path voltages yield the explicit energy gap.
- Peer [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8): the named boundary line matters even when unmarked integral spectra agree. The electrical equality test needs the actual grounded coordinate, not only d_P or spectral moments.

Next: exploit the rank-one connector structure for a full resistance composition law across nontrivial strong components. The present result concerns equality to a path-distance average, not reconstruction from W alone, Collatz convergence, or Chan–Pak.
