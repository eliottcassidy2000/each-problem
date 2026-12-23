# S137 transfer: near-minimal weighted Hamilton count forces proximity to pair-block locus

Cycle 2/396, chronological index 176, Session137 (2026-11-02). Source [weighted determinant stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md); [S138 H=1 classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/stability/H1_STABILITY.md) is a later exact result, not reclaimed here. Chan–Pak exact integer spectrum remains open.

## Quantitative structural stability

A weighted tournament A of order n has A_ij in [0,1], A_ij+A_ji=1 and zero diagonal. Let H be its weighted Hamilton path sum and epsilon=H(A)-1. Use unordered-edge L1 distance (the full matrix L1 doubles it). Let L denote the exact H=1 locus, consisting of ordinal sums of singleton and at-most-two-vertex weighted blocks.

**Theorem.** If epsilon<1/4, the majority orientation is transitive, and

    dist(A,L) <= 2 epsilon + sqrt(floor((n-1)/2) epsilon).

Moreover the order sqrt(n epsilon) is unavoidable as epsilon tends to zero. On n=3k the ordinal sum of k weighted three-vertex blocks described below has epsilon=(1+2t^2)^k-1 and exact distance kt, so the limiting ratio to sqrt(n epsilon) is 1/sqrt(6).

This is stability of the *structural* H=1 locus, not global sharp determinant-gap coefficient, and differs from S137 rounding to an arbitrary deterministic matrix.

## Proof

Independently round every pair using its given probability. Multiaffinity yields H(A)=E H(binary tournament). The inherited odd-cycle collection formula gives H>=1+2 (directed triangle count) for each binary completion. Write z_ijk for the probability that a named triple is cyclic. Thus sum z<=epsilon/2. Any cycle of the majority tournament would contribute z>=1/8 since all three majority arcs have probability >=1/2. The strict epsilon threshold excludes even a majority triangle involving any ties. Every majority selection is transitive; fix one order 1->2->...->n.

Write d_ij=A_ji in [0,1/2] for the minority flip probability, i<j. For a nonconsecutive pair i<j with j-i>=2, choose the triple (i,i+1,j). The cycle using the reverse long arc and both forward short arcs has probability at least d_ij/4. The selected triple uniquely identifies its long pair; the charge is injective. Therefore rounding every nonconsecutive pair forward costs at most 4 sum z <=2epsilon.

The only remaining fractional edges are along the consecutive spine with weights d_i=d_(i,i+1). Consecutive conflicting choices i,i+1 have a directed triangle using both minority arcs and the original forward long arc of probability at least d_i d_(i+1)/2. These triples are distinct. Hence E=sum_(i=1)^(n-2) d_i d_(i+1)<=2sum z<=epsilon (using the original, not modified, input). It suffices to retain a matching of spine edges, equivalently round a vertex cover of the path on n-1 edge positions, with weight d_i at vertex i.

For completeness the min weight cover cost tau equals max sum_i t_i over t_i>=0 with t_(i-1)+t_i<=d_i, absent t_0,t_(n-1)=0. This follows from the bipartite weighted-cover max-flow/min-cut construction: source to one bipartition with capacity d, other to sink with capacity d, internal infinite capacities. A finite mincut chooses a cover; its dual flow is the t_i. This applies to real weights by ordinary finite max-flow/min-cut.

For every feasible t, E>=sum_i (t_(i-1)+t_i)(t_i+t_(i+1))>=sum_i t_i²+2sum_i t_i t_(i+1), with boundary terms zero. Group the n-2 t variables into consecutive pairs and at most one singleton. Their number is ceil((n-2)/2)=floor((n-1)/2). Cauchy gives (sum t)^2 <= floor((n-1)/2) [sum t_i²+2sum adjacent t_it_(i+1)] <= floor((n-1)/2)epsilon. Hence tau obeys the claimed bound. Rounding the cover and keeping all unmatched consecutive pairs fractional produces exactly an ordinal sum of singleton and pair blocks. No nonlocal search is needed once the majority order is known.

## Lower family and scope

On each ordered triple 1,2,3, take two consecutive arcs with minority probability t in (0,1/2), and deterministic 1->3. Only the simultaneous reversal of the two consecutive arcs creates a directed triangle, so H=1+2t². Form the ordinal sum of k such triples; every spanning directed path visits the blocks in prescribed order, so H=(1+2t²)^k. Since H=1 matrices have fractional support a matching, every original triple must lose at least one of its two fractional arcs (cost >=t). Conversely rounding one such arc in each block gives pair blocks at cost kt. Hence exact distance kt. For fixed k and t->0, or kt²->0, epsilon~2kt², proving the stated scale.

## Archive and supporting translations

* [S137 signed root recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md) preserves only variance after rounding; the near-one theorem retains a transitive majority and its adjacent slots.
* [S138 exact pair-block locus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/stability/H1_STABILITY.md) supplies the exact target, but not the present quantitative bound away from it.
* [Square-sum prescribed forest interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_spectrum_overnight_20261031a/README.md) warns that local degree compatibility does not imply global gluing. Here the majority order explicitly reduces the residual collision graph to a literal bipartite path, so cover compatibility is sufficient.
* [Recent peer priced terminal-distance tree](https://github.com/eliottcassidy2000/each-problem/commit/2cfd5ab153feabbb18b95fdd464bb8d004df113f) handles a different priced constraint system. The shared exact principle is to retain named individual edge prices, solve the physical path packing, and only then estimate the total by a quadratic budget.

Next: improve the constant by allocating each triangle's contribution between the long-edge cost and consecutive conflict simultaneously; determine exact nearest-locus cost beyond the majority-transitive regime. The proof does not assume the global conjecture.
