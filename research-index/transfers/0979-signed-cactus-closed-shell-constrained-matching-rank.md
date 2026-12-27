# Transfer 979 — the actual molecular-cycle bridge is signed matching rank

Source [Kind-Pasteur March 21 S19d, Chemistry and the Independence Polynomial](https://github.com/eliottcassidy2000/math/commit/0183b42b580802668582366e5e5d30eb692955df), raw716/index715. The archive identifies a common polynomial but conflates different underlying graphs and makes empirical-property predictions from numerical matches. Here are exact statements in the ideal signed-adjacency (Hückel-type) model, not claims about molecular aromaticity, reaction rates, or boiling points of actual compounds.

## Exact packing bridge, and the cycle shell rule

For graph G, its matching generating polynomial equals the independence polynomial of its line graph L(G), for ALL graphs, not just bipartite ones. In particular L(C_m) is C_m, m>=3. With mu(G,z)=sum_j (-1)^j m_j(G) z^(|V|-2j), one has

    mu(G,z)=z^|V| I(L(G),-1/z²).

For a signed undirected graph with symmetric adjacency A_s (edge weights ±1), determinant expansion by the disjoint cycle parts of each permutation gives the signed Sachs identity:

    det(zI-A_s)= sum over vertex-disjoint simple cycle collections C
                 (-2)^|C| * prod_{cycle in C} sign(cycle)
                 * mu(G - V(C),z).

The empty collection contributes mu(G,z). Transpositions contribute -1 (the square of the sign is1), and each cyclic order of length>=3 has two directions, each with factor minus the edge sign product. This is the precise analog of weighting cycle packings—not an identification with the tournament odd-cycle carrier. See also [signed-graph determinant primary research](https://doi.org/10.1515/math-2023-0188).

For the single m-ring (m even>=4) with flux s=product of signs, mu(C_m,z)=2 T_m(z/2) by its recurrence, and det(zI-A_s)=2 T_m(z/2)-2s. At z=0 it is 2[(-1)^(m/2)-s]. Therefore absence of zero orbitals (the gap at half filling in this bipartite equal-coupling model) holds exactly when

    s = (-1)^(m/2-1).

Positive flux gives the usual 4k+2 nonzero-gap ring, negative flux gives the 4k case. The cycle independence polynomial itself cannot see the sign s: I(C_m,-1)=2 cos(m*pi/3) has period6, and matches neither flux nor the mod4 shell test. At C6 it is 2, the ordinary independence-complex Euler characteristic is 1-I=-1 and the reduced one is -I=-2. And I(C6,1)=18 does not establish a Lie-theoretic origin or a chemical prediction.

A separate carrier obstruction: C_m for m>=4 cannot be the full conflict graph of nontrivial odd-cycle occurrences of any tournament. Each odd cycle lies in one strong component. In a strong component of s>=3 vertices, Moon's pancyclic theorem supplies an odd cycle of length s or s-1 according to parity. It intersects EVERY other nontrivial odd cycle in that component (at most one vertex remains outside). Thus each nonempty connected component of the occurrence conflict graph has a universal vertex. The cycle C_m (m>=4) has none. Polynomial coincidence at one fugacity is not a graph identification.

## New full rank criterion for signed bipartite cacti

Let G be a bipartite cactus, edge signs ±1, B its rectangular signed biadjacency. Call an even cycle of length 2l **bad** when its sign product is (-1)^l, i.e. its two signed perfect-matching terms cancel if they are used in a minor. Call a matching admissible if it never contains either entire alternating half of a bad cycle. Then

    rank_Q B = max{|M| : M is an admissible matching in G}.
    nullity of A_s = |V(G)| - 2 max|M|.

The first statement extends the archive's known cactus determinant-factor identity to an exact combinatorial optimizer for the full rank, even when the graph lacks a perfect matching. Proof: for any square minor with a reference perfect matching M, every other matching differs from it on vertex-disjoint M-alternating simple cycles. In a cactus any TWO such alternating cycles are vertex-disjoint: they would otherwise share the unique incident M-edge at a common vertex, contrary to the cactus condition. All subsets of alternating flips are legal and account for every matching. The determinant factors as the signed monomial of M times

    prod over M-alternating cycles C [1+(-1)^(l(C)-1)*sign(C)].

It is zero iff at least one M-alternating cycle is bad. A matching is a reference perfect matching in the minor on its covered rows/columns. Exactly the bad cycles whose entire one alternating half is in M can obstruct this minor, since that half covers all vertices of its cycle. Thus an admissible matching proves a minor nonzero, and every nonzero minor supplies an admissible reference matching. Taking the maximum proves the rank equality. For the full symmetric adjacency block [[0,B],[B^T,0]], rank is twice the biadjacency rank, giving the second formula.

Consequences:
- The rank over every odd-characteristic field equals the real rank: every nonzero minor above is a signed power of two. The characteristic-two exception is exact; it cannot be extrapolated from agreement at two arbitrary primes for general sparse matrices.
- Varying signs changes rank only through the set of bad cycles. Maximum rank over all signs is the ordinary maximum matching number (make every cycle good). Minimum is the maximum matching avoiding full alternating halves of ALL cycles (make every cycle bad). Choices are independent since cactus cycles share no edges.
- If the graph has a perfect matching M, its alternating cycle count k is the same for each perfect matching (all 2^k choices flip their identical independent cycles). The square biadjacency determinant has magnitude2^k exactly when all k alternating cycles are good, otherwise zero. Uniform independent edge signs give nonzero determinant with probability2^-k. Its nonzero symmetric spectrum comprises ± pairs; in a half-filled equal-coupling bipartite model a closed shell is exactly the nonsingular case. Bad cycles that are not alternating in a perfect matching do not affect that shell criterion.
- The **number of bad rings is NOT the nullity/2**: take two all-positive C4 rings joined by a single bridge. Each isolated ring has nullity2. Join opposite shores by the bridge; the combined graph has biadjacency rank3 and symmetric nullity2, not4. One bad ring alone has rank1; the bridge makes a new admissible matching of size3 by using its inter-ring edge and one free edge in each ring. The two-cycle graph has no admissible matching of size4, because its two perfect matchings in each ring necessarily use one complete alternating half. This literally merges two would-be zero modes, showing why physical contact is a missing sidecar.

Algorithmic consequence: the maximum admissible matching can be computed by a linear-size dynamic program on the cactus block-cut tree. At each cut vertex pass two scores, it is or is not matched by the already processed blocks; combine independent child choices with the constraint of at most one incident matched edge. Edge blocks use ordinary matching choices. For a cycle block, process its edges cyclically with a constant-state automaton recording the first edge choice, the previous edge choice, and whether the chosen edges still equal either of the two complete alternating patterns. Enforce disjointness at adjacent edges and closure at the first vertex. If the cycle is bad, reject either entire alternating pattern at the end; if good, allow both. Add each vertex-subtree score according to whether it is matched in the cycle. Root each block at its parent cut vertex and output the two possible matching statuses, so every vertex constraint is eventually enforced once. This gives O(vertices+edges) scalar DP work, using fixed-size states per cycle edge. Unbalanced shores require no additional case: the matching proof was rectangular.

## Exact controls

Enumerate all signed assignments, enumerate ordinary matchings of the edge set and reject those containing an entire bad alternating half. Independently compute integer biadjacency rank by fraction-free row operations and integer gcd row reduction. Results by biadjacency rank:

|Graph|Signings|rank histogram|
|---|---:|---|
|C4|16|1:8, 2:8|
|C6|64|2:32, 3:32|
|Two C4 joined by bridge|512|3:384, 4:128|
|C4 and C6 bridge|2048|4:1536, 5:512|
|Two C4 sharing a vertex, leaf on another vertex|512|3:256, 4:256|
|C4 with attached four-vertex path|256|3:128, 4:128|

All 3,408 signings satisfy the exact rank/matching criterion. In the bridge examples both bad and exactly one bad give the SAME rank (not independent nullities). The proof is all-order; numerical controls are not evidence about chemical stability.

## Cross-index

- [Cap-three sparse cofactor bank and cactus](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/cap-three-sparse-cofactor-bank-and-cactus.md) already contains the alternating-factor argument in a modular observer. Extending it across all minors yields the literal admissible-matching rank optimizer here, not a new discovery of that factorization.
- [Master cycle-packing polynomial](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/the-master-cycle-packing-polynomial.md) separates odd pack weights from even/spectral weights; the signed Sachs expression gives a clean molecular carrier.
- [Oblong fugacity Lucas family](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/oblong_fugacity_23.out) describes evaluation at integer oblong fugacities; the signed shell test is instead a matching determinant specialization and needs the cycle flux.
- [Transfer978 sparse rank audit](https://github.com/eliottcassidy2000/each-problem/commit/5c4e174d98fcfe2ad901a8f68f3611431aaa4c5e) shows rank agreement at two odd primes is false for general column sparsity three; here the cactus hypothesis gives a genuine all-odd-prime certificate.

Search abstract-structures (matching polynomial), translations (Huckel cycle), each-problem (signed cactus): no indexed match; numerology Lucas18 benzene query rate-limited. No empirical chemistry claim or universal relation between molecular graphs and tournament conflict graphs.
