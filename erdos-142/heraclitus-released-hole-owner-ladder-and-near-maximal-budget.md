# Released-hole owners are ladders: exact capacity and near-maximum deletion budget

Extend [Parmenides' arbitrary conflict-graph realization](https://github.com/eliottcassidy2000/each-problem/commit/6b4fcbd17f8199a0e87200240d456e543145712a). Read its full construction and the separation between local realization and a release clique of an actual extremizer. We now bound the number of distinct physical witness vertices in a release clique, including a near-maximal variant. Neither signed mean in #142 is established.

Take a 3-AP-free set A in [N], delete x∈A, and let Y be s distinct holes individually legal in B=A\{x}. Mark a conflict edge yz when B∪{y,z} has a 3-AP. Since each is individually legal, the progression must contain both y,z and exactly one witness a∈B. Its possible values are 2y−z, (y+z)/2 if integral, 2z−y. Keep the actual witness, not just the existence of a conflict. A pair has at most two such witnesses in B: all three, if integral, themselves form a 3-AP.

## Exact owner capacity

For fixed a∈B write b=y−a for each hole. An edge witnessed by a joins two nonzero integer offsets b,c with c=−b, c=2b, or b=2c. Decompose offsets by the odd part of their absolute value. Each dyadic component is a finitely induced subgraph of the two-rail ladder: vertices (sign,valuation depth), rail edges between consecutive depths of equal sign, rungs between opposite signs of equal depth. Thus bipartite, max degree three. On m≥2 vertices a connected component with both signs has at most m−2 rail edges (each occupied sign contributes a disjoint union of paths) and at most floor(m/2) rungs, hence ≤floor(3m/2)−2; a one-sign component has at most m−1, no larger for m≥2. Singleton components contribute zero. Sum over components to get
 e_a(Y) ≤ floor(3s/2)−2  (s≥2).
It is attained for abstract witness relations by consecutive full rung pairs and one additional rail vertex if s is odd. This is not a construction of all such extremal owners in a maximum AP-free ambient set. If all holes lie on one side of a, its capacity improves to s−1.

For an actual maximum-cardinality A, every pair in Y conflicts, otherwise replacing x by two holes improves size. Therefore if K distinct retained owners witness that clique,
 K ≥ ceil[binom(s,2)/(floor(3s/2)−2)].
Every hole separately requires at least ceil((s−1)/3) distinct incident owners. At s=10, the global capacity requires at least ceil(45/13)=4 physical owners. In a maximum-sum maximum-cardinality set every released hole is below x by the peer argument, so every owner a≥x has improved one-rail capacity. If K_L and K_R count owners below and at/above x respectively,
 K_L(floor(3s/2)−2)+K_R(s−1) ≥ binom(s,2).
The same conclusion applies to owners in/outside the interval containing all holes, with the appropriate capacity.

## Near-maximum, arbitrary holes including internal progressions

Let |A|≥r₃(N)−δ, δ≥0 integral. Replacing x by δ+2 compatible holes would exceed r₃(N). The conflict graph union of K ladders has max degree≤3K. Greedily select holes with no pair conflict and no internal AP: after r chosen, at most (3K+1)r positions are unavailable due to equality or conflicts, plus at most 3 binom(r,2) third-point completions of APs with two previously chosen holes. If s>(3K+1)(δ+1)+3 binom(δ+1,2), the greedy procedure selects δ+2 holes. Their union with B is AP-free: progressions with zero selected holes were absent, with one forbidden by individual legality, with two by conflict edges, with three by the greedy condition. Contradiction. Thus
 K ≥ max(0,ceil((s−(δ+1)−3 binom(δ+1,2))/(3(δ+1)))).
No assumption that Y itself is AP-free. If it happens to be AP-free, the conflict graph has independence≤δ+1, and Turán gives e(G)≥(s²/(δ+1)−s)/2; divide by the owner capacity for that stronger necessary budget. For δ=0 the full clique bound above suffices.

This shows a large released clique necessarily has linearly many physical owners (or the displayed deficit-dependent cost near maximum). What remains for #142 is a global density or extremality argument that forces abundance of such large release families, plus controls overlap of owners across deletions. No signed-mean conclusion follows.

Three roots: [literal contacts](https://github.com/eliottcassidy2000/math/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886) preserves witness labels; [reflected band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) separates sign rails; [controlled residual split](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) motivates paying actual degree. These are analogies; the ladder capacity and near-maximum greedy bound are proved here.
