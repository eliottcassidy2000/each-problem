# S116h: two short-cycle counts force the unique minimum-width strong tournament

**Transfer 573.** Full [S116h](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a) read. The original cycle finder stops at the first cycle on each vertex support, so its discrepancy is not from omitted lengths alone: it also merges distinct cyclic orders on the same support. OCF uses literal directed cycles modulo rotation only. Existing [natural OCF carrier theorem](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/05-knowledge/results/session137_overnight_proof_frontiers_20261102/cycle_carriers/THEORY.md) already gives sharp minimum width floor((n−1)^2/4) and minimum packing cost f(k)=floor((3k−1)^2/4) for connected carriers, using Moon's classical cycle minima. Here we classify the equality source and obtain the entire packing polynomial on every minimum-triangle source.

**Theorem.** For every n≥6 a strong tournament with c3=n−2 and c5=n−4 is isomorphic to the consecutive-edge Moon extremal M_n (our orientation uses its converse). This is therefore the unique strong tournament attaining the sharp minimum total number of literal odd cycles. For every connected natural carrier with packing number k≥2 and the minimum f(k) cycle vertices, its strong source is uniquely M_(3k) up to isomorphism. No tournament isomorphism follows from an arbitrary scalar H.

## 1. All minimum-triangle sources are chain charts

Sort scores increasingly and orient the comparison chart by reverse-transitive orientation (every larger label beats every smaller one). For strong T every proper prefix of k vertices has at least one arc out, so the sum of its scores is at least binom(k,2)+1. The feasible extreme sorted vector (1,1,2,...,n−3,n−2,n−2) has precisely those prefixes and majorizes all the others. By strict convexity the score-square sum is maximized exactly at that vector. Since c3=binom(n,3)−sum_i binom(d_i,2), c3≥n−2, with equality iff that vector occurs. In the equality chart exactly one upward arc crosses each proper prefix cut. The upward arc intervals partition the n−1 cut positions, yielding precisely a port chain

    0=a_0 → a_1 → ... → a_s=n−1,

all other arcs decreasing. Conversely this construction is strong and has the stated prefixes. Put gap lengths ell_i=a_i−a_(i−1)≥1 and g_i=ell_i−1, so sum ell_i=n−1.

This argument parallels the [peer's one-critical-triangle optimum](https://github.com/eliottcassidy2000/each-problem/commit/ad57f2566236e6a6c5a86f6173a592f70dd0b98c), but makes no critical-TT requirement.

## 2. Exact cycle and packing chart

Every cycle begins at its least vertex, which must be a port since nonports have exclusively decreasing out-arcs. It ascends along successive ports through its maximal port a_j. No larger vertex can be reached by a descent, and descending to another port between a_i and a_j would repeat an already visited vertex. Thus after reaching the maximal port it descends through an arbitrary subset of nonports strictly between these ports, then closes at a_i. Conversely this is a valid directed cycle whenever the length is at least3: an empty descent is permitted except for adjacent ports. Hence with d=j−i and G=sum_{r=i+1}^j g_r,

    c_l = sum_{0<=i<j<=s} binom(G,l−d−1), l>=3.

The number of odd cycles on this port interval is w_ij=2^(G−1) if G>0; if G=0 it is one when d is positive even, otherwise zero. Different choices of nonports remain different supports; in this specific chart each permitted support has exactly one cycle. Two such cycles are disjoint iff their port intervals are disjoint, since nonport sites lie inside their own intervals.

Let F_j(x) denote the independence polynomial using only ports 0,..,j−1 (F_0=1). Then

    F_(j+1) = F_j + x sum_(i<j) w_ij F_i.

Proof: either the last eligible port j is vacant or the unique rightmost occupied interval ends there; the preceding selected intervals use only ports <i. This gives a quadratic number of polynomial operations for the full OCF register on any minimum-triangle source, without enumerating its exponentially many cycles. For M_n all g_i=0 this reduces to the inherited interval/tribonacci polynomial.

## 3. Classification from the pentagon count alone

Writing G for the total sum of g_i, the formula for l=5 reduces to

    c5 = Σ binom(g_i,3)
         + Σ binom(g_i+g_(i+1),2)
         + Σ (g_i+g_(i+1)+g_(i+2))
         + max(s−3,0).

The first three sums run over valid singletons, adjacent pairs and adjacent triples of gap positions. Since n−4=s+G−3, for s≥3 the difference c5−(n−4) is exactly the sum of the two nonnegative binomial sums plus Σ(t_i−1)g_i where t_i is the number of consecutive gap triples containing position i. For s≥4, t_i≥2 at every internal position, so equality forces all internal g_i=0. The pair binomial terms force g_1,g_s∈{0,1}. These conditions suffice. For s=3, equality forces pair sums ≤1; n≥6 requires G≥2, so the only case is (g_1,g_2,g_3)=(1,0,1), fitting the same end rule. For s=2, G≥3 and binom(G,2)>G−1=n−4; for s=1, G≥4 and binom(G,3)>G−2=n−4. Neither attains equality.

Thus exactly the four sorted chain charts have all interior gaps1 and each end gap1 or2. They are relabelings of M_n: starting with all gaps1, swapping the two least labels makes the first gap2, and swapping the two greatest labels makes the last gap2. The swaps are disjoint for n≥6. Consequently the strong isomorphism class is unique. Moon's c_l≥n−l+1 lower bound for all lengths (cited and proved sharp in the existing natural-carrier packet) implies equality in the sum of odd cycle counts forces c3 and c5 equality individually. Connected minimal packing source k≥2 needs n>=3k, and floor((n−1)^2/4) is strictly increasing from n≥3, so n=3k and the preceding classification applies.

## 4. Finite replay, scope and next step

Exact enumeration of all 65,534 compositions of n−1 across n=3..17 confirms the four charts and no others at n≥6. Independently for all 254 chain charts n≤9, enumerate literal directed cycles by least-vertex-anchored subset endpoint DP, then recursively count packings by selecting a cycle containing the least free vertex or leaving that vertex vacant. Verified 1,192 coefficient and c5/width comparisons against the interval polynomial. Zero leading coefficients were discarded; no source multiplicities merged. The all-order proof does not rely on finite enumeration.

The exact carrier uniqueness strengthens the [minimum packing cost and recognition bound](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/05-knowledge/results/session137_overnight_proof_frontiers_20261102/cycle_carriers/THEORY.md), rather than claiming the previously known scalar lower bound anew. Two additional archival lenses are [few-cycle Hamilton ladder](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md) and [strong local balance](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/05-knowledge/results/strong_tournament_balance_golden_rigidity_20261014.md); these have different cycle and rank objectives. Next: classify the first positive excess in c5 both within the chain class and after allowing one extra cyclic triangle. This is not a proof of Chan–Pak completeness or a minimum-H extremal statement.
