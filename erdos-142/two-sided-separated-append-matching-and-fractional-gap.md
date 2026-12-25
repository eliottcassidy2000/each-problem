# Two-sided separated appends: exact midpoint matching and a fractional gap

Extend the [one-sided separated append capacity](https://github.com/eliottcassidy2000/each-problem/commit/d0130b88cd963073d0db1a145fa9fab597cf0527). Let B=A\D be an AP-free subset of [0,N), using one fixed deletion set D. Take left and right bands L=[−2H,−H) and R=[N+H,N+2H), and let F_L,F_R be their individually released sites (no 3-AP with two points of B).

For two sites in the same band all completions lie outside [0,N), by the same endpoint separation as in the one-sided argument. For one site x in L and one y in R, only the midpoint (x+y)/2 can be in [0,N). Thus all two-new/one-old obstructions are the edges of the literal bipartite graph G on F_L,F_R with (x,y) an edge iff (x+y)/2 belongs to B. All-new APs also stay on one shore: for two points on one shore their possible third points cannot reach the opposite shore (their extreme outward completion lies in [−3H,−1] or [N,N+3H], on the same side of the old interval).

For any AP-free named candidates C_L⊆F_L and C_R⊆F_R, the exact number that can be added simultaneously is
    |C_L|+|C_R|−ν(G[C_L,C_R]),
where ν is maximum matching size. This is the bipartite cover identity; a cover discards precisely enough named sites to hit all cross-progressions. All claims concern retained candidates and the same D, not independently selected release covers.

## Two useful deterministic inequalities

Let s=|F_L|+|F_R| and e=|E(G)|. Put a=max(c_3(H)/H, r_3(H)/(2H−1)) with the same cyclic convention as the one-sided note. Then
    r_3(N+4H)−|A|+|D| ≥ max{a(s−ν(G)), a s−a²e}.
For the first bound, take a maximum independent set in G, then trim each band with a random translate of a cyclic maximizer, or a linear translated maximizer, giving each named site inclusion probability a. For the second, trim each shore first using independent translates from the same bank. Expected candidate count is a s and expected surviving edge count is a²e. Erase at most one point per edge; some pair of translates attains at least the displayed difference. Alternatively opposite parities on the two shores give an edge-free subcollection of size at least s/2, without needing a graph calculation.

## Why moving the old midpoint deletions breaks the matching formulation

On AP-free named shore candidates, if additional midpoint deletions are allowed, the exact price (discarded new sites plus additional deleted old sites) is instead the vertex-cover number of the tripartite hypergraph with edges (x,(x+y)/2,y). This relaxation can have an integral gap even on actual literal candidates. Take N=20,H=5, B={8,9}, C_L={−10,−8}, C_R={26,28}. Each of the four candidates is individually released. The only clauses are
    (−10,9,28), (−10,8,26), (−8,9,26).
The three edges have three distinct pairwise intersections (−10,9,26) and no common point. Thus the integral price is 2, while putting weight 1/2 on the three shared sites attains the fractional price 3/2. Summing the three constraints gives the matching fractional lower bound, since each site is in at most two clauses. Directly enumerate all triples on the six literal points to replay the obstruction. This is not an extremizer counterexample.

The [path-and-square blocker law](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) concerns fixed new vertices and two old owners; here a moving old midpoint is a third named variable. Local blocker integrality therefore does not pass automatically to coordinated release.

Three archive lenses: [the two-sheeted cover](https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b) is a reminder to keep the two shores labeled; [two distinct parity gauges](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15) separate physical parity from choosing an incidence gauge; [the determinant relaxation of Hamilton counts](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6) is an analogue for one erased condition making the computation tractable but no longer exact.

No lower bound on the prevalence of common cheap covers, signed square/cube cancellation, or fixed-length equivalent follows.
