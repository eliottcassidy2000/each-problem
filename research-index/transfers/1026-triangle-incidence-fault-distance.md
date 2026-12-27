# Transfer 1026 — triangle participation is an exact diameter-two fault distance

Source [Opus March 21 S127](https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167), index 762/raw 763. The archive compares code distance to minimum triangle incidence. There is a literal graph fault threshold, and a global circulation bound stronger than averaging alone. It does not imply stabilizer-code equivalence or Hamilton extremality.

## Exact meaning of the distance

For an arc u→v write t(u,v)=|N⁺(v)∩N⁻(u)|, the number of directed triangles through it, and τ=min_e t(e). For a tournament with at least two vertices, the directed diameter is at most 2 iff τ≥1 (take infinite diameter when not strongly connected). Moreover τ is exactly the smallest number of *other* vertices that can be deleted while keeping an ordered pair of surviving vertices with no directed path of length ≤2 between them. Indeed, reverse reachability for arc u→v requires precisely the intermediate vertices v→w→u. Deleting fewer than τ vertices leaves every such pair a witness; deleting the τ witnesses for a minimizing arc destroys that reverse two-hop connection. This remains meaningful for τ=0. A failure of the two-hop property need not mean disconnection.

In particular τ≥1 says no arc u→v has N⁺(v)⊆N⁺(u), equivalently every vertex is a king (can reach every other in ≤2 moves). It is not regularity.

## Global score tariff

Let n≥2, d_i be outdegree, s_i=2d_i−(n−1), M=n(n−1)/2, C the total directed triangle count. Every transitive triple is counted exactly once by its source, hence
C=binom(n,3)−Σ_i binom(d_i,2)=n(n²−1)/24−Σ_i s_i²/8.

Each directed triangle through a vertex contributes once to the outgoing and once to its incoming incidence. Therefore the nonnegative residual flow r_e=t(e)−τ on the directed arcs has exact divergence
div r(i)=Σ_out r_e−Σ_in r_e=−τ s_i.
Across the cut of negative-score vertices, the outgoing residual minus incoming residual is τΣ_{s_i<0}|s_i|=τ||s||₁/2. Since r≥0, the total residual satisfies
Σ_e r_e=3C−τ M≥τ||s||₁/2.
Combining the two expressions proves the all-order bound
**3||s||₂²+4τ||s||₁ ≤ n(n−1)(n+1−4τ)**,
or equivalently
τ≤[n(n²−1)−3||s||₂²]/[4(n(n−1)+||s||₁)].
Equality holds exactly when all positive residual mass flows directly from negative-score vertices to positive-score vertices (if τ=0 or s=0, equality requires zero residual). To check: a cut achieving the lower bound must have no incoming residual and all nonzero residual must leave that cut; applying the divergence equation at any zero-score vertex then rules out ending there. This is a literal transport budget, not a spectral inequality.

When n is even, every score s_i is odd, so ||s||₁≥n and ||s||₂²≥n. Consequently
τ≤(n²−4)/(4n), and integrality gives **τ≤floor((n−1)/4)**.
In particular on 4k vertices, τ≤k−1, not k as the triangle-count average alone would permit. For n=4,8,12,16,... this saves one whole witness. At n=8, the maximum is 1 for every tournament, not just in a census.

When n=4k+3 is odd, the original average gives τ≤k+1, with equality iff all scores vanish and every arc lies in k+1 triangles. This is exactly the doubly regular tournament condition: for skew adjacency S, G=SSᵀ, for u→v one has 4t(u,v)=n+s_v−s_u−G_uv, by expanding the indicator (1+S_vw)(1−S_uw)/4 over w≠u,v. If s=0 and τ=k+1 then G has diagonal n−1 and off-diagonal −1, equivalently all pairs have k common outneighbors. Conversely a doubly regular tournament attains the bound. Deleting one vertex from such a tournament leaves τ≥k, attaining the even-order bound at n=4k+2. We do not assume such tournaments exist at every allowable order.

## Corrected small-order census

The same canonical mask generation as [transfer 1024](https://github.com/eliottcassidy2000/each-problem/commit/56860213cc8ccfb56319cc9339745201cdccbd2c) was independently rerun from the singleton. For each class enumerate all new vertex orientations, sort score groups, minimize the integer mask within equal-score permutations; deduplicate. Hamilton path counts are computed by subset endpoint DP, τ directly via the intermediate vertex intersection. No assumption about Hamilton count is used in generating the classes.

| order | isomorphism classes | τ=0 (count; H range) | τ=1 (count; H range) | τ=2 |
|---:|---:|---|---|---|
| 3 | 2 | 1; 1 | 1; 3 | 0 |
| 4 | 4 | 4; 1–5 | 0 | 0 |
| 5 | 12 | 10; 1–13 | 2; 15 | 0 |
| 6 | 56 | 53; 1–45 | 3; 43–45 | 0 |
| 7 | 456 | 428; 1–159 | 27; 99–175 | 1; H=189 |
| 8 | 6880 | 6485; 1–661 | 395; 393–661 | 0 |

The five-site statement about H=15 is correct, but those two classes consist of the regular mask 76 (outdegrees 2,2,2,2,2, automorphism order 5, 24 labeled boards) and *nonregular* mask 40 (1,2,2,2,3, automorphism order 3, 40 labeled boards), totaling 64. Both have τ=1; their arc count lists are respectively five 1s and five 2s, and nine 1s and one 3. Thus regularity already fails at the same five-site threshold in the archive. At order six a global H maximum can have τ=0; at eight H=661 occurs in both τ bins. Concrete masks at eight: 17086562 has H=661 and τ=0, 17110116 has H=661 and τ=1; mask 593986 has τ=1 and H=393. These masks use lexicographic pairs i<j, bit 1 for i→j. Direct permutation enumeration independently verified the two five-site and the two latter eight-site witnesses.

## Composition and the code analogy

For the lexicographic substitution T[U_i] into nonempty fibers, a triangle on a within-fiber arc must remain in that fiber; a triangle on a cross arc i→j must use a third base fiber k with j→k→i. Consequently
τ(T[U_i])=min(min_{i:|U_i|≥2} τ(U_i), min_{i→j} Σ_{k:j→k→i}|U_k|),
where the first minimum is omitted if all fibers are singletons. Even strongly connected tournaments of large order can retain small τ because a single fiber has small local distance. Conversely unequal cyclic-triple substitutions give nonregular examples with arbitrarily large τ whenever all fibers have large τ. For example use a cyclic base triangle with two copies of a doubly regular tournament of order q and one of a larger doubly regular order q′; the minimum equals (q+1)/4, while vertex outdegrees cannot all be equal unless fiber sizes agree (compare the three d=(b−1)/2+next fiber size). This is a direct independence of score regularity and incidence fault distance. It gives no universal Hamilton count from τ alone.

## Three archive bridges and a peer result

- [Score balancing gap and min cut](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/tournament-odd-score-balancing-gap-equality-and-stability.md): the sign cut measures how much surplus must actually travel. Here triangle incidence is literally a circulation, and peeling its uniform floor gives a new divergence.
- [Moore exterior diameter double shell](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/littlewood_moore_exterior_diameter_double_shell_20261212.md): diameter is a named pair condition, not a total walk count.
- [Append-only Ferrers score envelope](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/tournament-append-only-ferrers-majorization-score-envelope.md): signed score deficits remain constrained when the graph is enlarged.
- [Peer cyclic collar obstruction](https://github.com/eliottcassidy2000/each-problem/blob/48e6ab17e68f7a64a7e08084cb5c9dbe4580e06a/tournaments/full-odd-arc-profile-cyclic-collar-obstruction.md): wrapping a graph changes the physically named return paths and can expose a previously lost statistic. The formula for τ under substitution is a different, exact collar ledger.

Cross-index queries in each-problem, abstract-structures, numerology and translations were attempted; the archive's score-balancing paper directly links the supporting abstract-structures transport work. Next question: characterize saturation of the integral floor for every residue class of n, in particular whether all sufficiently large orders 4k can attain τ=k−1. The unrestricted Hamilton maximizer remains a separate problem.
