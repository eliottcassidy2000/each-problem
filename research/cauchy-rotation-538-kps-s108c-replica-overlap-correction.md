# Rotation 538 — S108c: pairwise Hamilton replica weights have a universal first triple-overlap error

Historical [S108c](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0) correctly normalizes two paths by their relative permutation; all shared or reversed successions are then determined by that relative order (not by averaging hidden positions). The old spectator formula is false; the [corrected exact recurrence](https://github.com/eliottcassidy2000/each-problem/commit/6868e5c2065ba8a36ed0057b1a62cd2e6fc8fa2d) resolves the pair case. Here we move from two to a fixed number r of replicas, and determine exactly the first-order error made by multiplying all pair weights.

Let independent uniform permutations pi_1,...,pi_r on n labels represent directed paths. For replica pair i,j, U_ij counts same directed successions and V_ij opposite successions. Let H be the Hamilton count of a uniform random tournament, h=E H=n!/2^(n-1), and define

    W=1_[all V=0] 2^(sum U_ij),   M_r=E[(H/h)^r].

Then for fixed r,

    E W - M_r = (4 binom(r,3)+o(1))/n.

In particular the pair-product read is asymptotically correct at leading order, but at order 1/n it misses **four units per replica triple**. The gap is nonnegative. This is not an independence assertion for the pair weights themselves at first order, nor a statement about growing r.

## Exact identity and Poisson limit

For each physical unordered edge e, let m_e be the number of replica paths containing it. If there is an opposite-direction pair, both weights are zero. Otherwise its pair-product exponent is binom(m_e,2), whereas the exponent in the actual normalized planted moment is max(0,m_e-1). This follows by imposing each distinct directed edge once in the uniform tournament. Thus graphically
    M_r=E[W 2^(-J)], J=sum_(e:m_e>=3) binom(m_e-1,2).
J counts the error of a replicated edge, not arbitrary overlapping vertices.

For fixed r all 2 binom(r,2) signed overlap counts converge jointly to independent Poisson(1). To prove this by mixed factorial moments, expand a prescribed finite list of overlap events into their named physical edges. If E distinct edges are specified, at most 2E distinct vertices can occur. Let m_e be the number of involved replica paths in each such factor. In any path the required edges either form disjoint linear runs or are infeasible; contraction bounds their probability by a constant times n^{-k}, where k counts its required distinct edges. Thus the aggregate contribution of each fixed identification pattern is O(n^{v-sum m_e}), v<=2E. Since each m_e>=2, this tends to zero unless all physical edges are disjoint and each is marked in just two paths. Fallen factorials exclude duplicate readings of the same edge in the same pair and opposite signs cannot coexist for that pair. In the leading pattern every event has two allowed orientations jointly, and disjoint edge contractions have exact denominator (n)_k per path. There are (n)_(2E)/2^E assignments of distinct disjoint unordered edges to the E distinguishable factors. Each signed constraint has probability asymptotic to 2/n², so the product tends to 1. This is precisely the independent Poisson mixed factorial moment sequence; tightness/moment determinacy follow from these bounds.

The same limit holds for residual overlaps excluding one prescribed physical edge e if three named paths are conditioned to contain e in one specified common orientation. Contract the forced edge in those paths. All leading assignments avoid its two endpoints, and the denominators in conditioned paths are (n-1)_k instead of (n)_k. Other patterns still vanish: any edge using a specified endpoint loses a free vertex, while each additional distinct adjacency costs a contraction. The conditioned named edge is omitted from all residual counts.

For exponential-weight convergence, let Q_ij=U_ij+V_ij. Given one path, k chosen edges in it occur as unordered adjacencies in the second with probability <=2^k/(n)_k by run contraction. Thus E binom(Q_ij,k)<=2^k/k!, and E exp(tQ_ij)<=exp(2(e^t-1)) for t>=0. The same bound holds for residual counts when either or both paths are conditioned to contain the specified oriented edge: contract the required edge first, and choose at most n-1 eligible adjacencies, excluding the forced e; (n-1)_k replaces (n)_k. Infeasible requirements are zero. Hölder over the finitely many replica pairs therefore gives bounded moments of every finite exponential order, also after the conditional contraction. This justifies uniform integrability of all the weights used below. The Poisson expectation of the residual pair-product is 1: each independent U,V contributes E[2^U 1_(V=0)]=exp(1)exp(-1)=1.

## First error coefficient

For a physical edge e and a triple of replica labels I, let A_(e,I) be the event that the three paths all contain e in the same direction. Its probability is 2/n³. On the event there is only this one triple edge and no other conflicting pair, J=1; the discrepancy is W/2. Conditional on A_(e,I), the three internal replica-pair weights at e contribute 8. Residual pair-product expectation tends to 1 by the conditioned Poisson limit. If a fourth path also contains e, or any other triple edge occurs, we account for that separately.

The probability of two distinct triple events (or of a physical edge in four replicas, irrespective of directions) is O(n^-2). For the same edge, at least four replica requirements occur, O(n² n^-4). For distinct edges, there are at most O(n^4) choices and at least six total required path edges, probability O(n^-6) by the exact contraction bound, including shared vertices. To bound the weighted contribution, apply Hölder with an exponent p>2 and the uniform exponential moments: O(n^-2) probability contributes O(n^(-2+2/p))=o(1/n). Summing duplicate event weights costs at most a fixed multiple of the number of triple events, bounded by a fixed polynomial in sum Q_ij, still with uniformly bounded exponential moments. The same argument controls the total weighted overcount on this exceptional set. Consequently
    E[W(1-2^-J)] = (1/2) sum_(e,I) E[W 1_(A_(e,I))]+o(1/n)
                  = (1/2) binom(n,2) binom(r,3) (2/n³)(8+o(1))+o(1/n)
                  = (4 binom(r,3)+o(1))/n.
Relabeling makes the conditional little-o uniform in e,I. This proves the theorem and indicates exactly why adjusting only the pair distribution cannot recover the higher moment with first-order accuracy.

## Exact replay

For r=3 and n=3..7 fix the first permutation to the identity and enumerate two compatible relative permutations. Using positive/negative edge masks, count U and the common directed triple edges J. For compatible triples the two integer weighted sums (2^sum U and 2^(sum U-J)) are respectively
n=3: (176,80); n=4: (3040,1152); n=5: (74000,28256); n=6: (2375088,968256); n=7: (101096192,45195424).
All 2,093,987 compatible relative triples were counted. The sums divided by (n!)² give the indicated weights' means, not unweighted probabilities. These small orders show strong finite corrections; the asymptotic proof uses the Poisson/rare-event argument, not a fit.

## Archive and peer lenses

* [Growing-core Poisson overlap](https://github.com/eliottcassidy2000/math/commit/9e26bd9878d7f0a7675eb21cfed13596643e9bc3) separates the forgotten interactions from the same marginal density; here the omitted triple register is the entire first error.
* [Full within-shore rechart / common matching](https://github.com/eliottcassidy2000/math/commit/a76ed1a93c7292ce705d40066f71b7e743ce95d9) uses disjoint edges as a leading Poisson chart; the replica factorial proof pays exactly for named collisions.
* [Three-port Fulkerson boundary](https://github.com/eliottcassidy2000/math/commit/33345b9ee09ca5dd99d5ec5e7502c6e2e8ca58e8) detects information lost by pairs; the triple replicated edge gives a scalar quantitative version without implying Fulkerson coverage.
* The [peer's switched-tree shared-leaf replica DP](https://github.com/eliottcassidy2000/each-problem/commit/64912e2e62217f40c5724908a0ab64a06da3f9dc) preserves the same physical leaf state across replicas. Here an edge shared by three replicas is exactly the term not recoverable by treating pair constraints independently.

Next: include the order n^-2 contribution of quadruple shared edges and intersecting triple events, separately from correlations among the pair weights. No conclusion about uniform maximal H, Chan–Pak, or Gilbreath is claimed.
