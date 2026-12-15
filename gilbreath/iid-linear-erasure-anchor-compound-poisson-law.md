# Full compound-Poisson anchor law at a linear erasure budget (IID)

Extend [the adjacent-anchor obstruction](https://github.com/eliottcassidy2000/math/blob/a21f155aa591eb0339e7db6e2d6a80cfefa1bc5c/research/weil_gilbreath_linear_erasure_anchor_poisson_counterexample.md) and [Hardy's exact variance](https://github.com/eliottcassidy2000/math/blob/df4162a88674a04d777879f9d1cb575b7f3ffa20/research/gilbreath-iid-linear-erasures-nonpoisson-anchored-count.md). Let X be a two-sided IID Bernoulli(p) tape, 0<α<p<1, and let e=floor(αk). Put
- B_i: the k-window starting at i contains at most e ones;
- A_i: B_i and the immediately preceding bit is 1.

If N_k Pr(A_0) tends to μ∈(0,∞), the number of A-anchors among N_k consecutive starts converges to a compound Poisson variable with arrival rate

`Λ = μ (p−α)^2 / ((1−α)p²).`

To give the mark law, put u=α(1−p), v=(1−α)p, r=u/v, and let λ(z) be the smaller root of
`u λ² − [1−(1−α)(1−p)−αp z] λ + v z = 0`
for 0≤z≤1. The jump probability-generating function is

`F(z) = (1−r) λ(z) / (1−r λ(z)).`

Thus the limit has PGF exp(Λ(F(z)−1)). In particular **P(at least one anchor) → 1−exp(−Λ)**. At p=1/2 and α=1/4, Λ=μ/3, the jump mean is 3, the probabilities of sizes 1 and 2 are 2/5 and 26/125, and the variance/mean of the compound law is 6, agreeing with the separately derived overlap sum. The jump is not geometric. This is a synthetic tape result, not a distribution claim for prime gaps.

## 1. Uniform separation and the endpoint rate

Write b_k=P(B_0), so P(A_0)=p b_k. The binomial lower-tail ratio gives slack S_k=e−Σwindow X tending under B_0 to Geom(1−r) on {0,1,…}; also its exponential moment is bounded uniformly for any sufficiently small positive t. Conditionally on the window sum, d departing bits are sampled without replacement, so their exponential moment is bounded by (1−α+α exp(t))^d. The d entering bits are independent Bernoulli(p). Consequently
`P(B_d | B_0) ≤ C γ^d` for 1≤d≤k,
where γ=(1−α+α exp(t))(1−p+p exp(−t))<1 for t>0 sufficiently small. Negative lags have the same pair bound by stationarity. For d≥k, the unanchored windows are disjoint. Also b_k is exponentially small by Chernoff.

Let h_k=floor(sqrt(k)). Declare i a clump endpoint C_i if B_i holds and no B occurs at any of the next h_k starts. Conditional on B_0, any fixed number of departing bits from either end converge jointly to independent Bernoulli(α) bits independent of slack, by the conditional uniform-subset law; new bits on the two sides are independent Bernoulli(p). In forward time the slack walk has up probability u and down probability v. To avoid all future B visits it has to start at slack 0, step to −1, and never return to zero. These three factors are 1−r, v, and 1−r, the last by gambler's ruin for the embedded nonlazy walk. The geometric lag bound justifies replacing an arbitrary fixed number of inspected future steps by h_k and then letting that fixed length diverge. Thus
`P(C_0 | B_0) → θ = v(1−r)² = (p−α)²/v.`

## 2. Recover the original anchors

Mark an endpoint i by the number of A_j with i−h_k≤j≤i. Endpoints are more than h_k apart so the mark windows do not overlap. A B-visit at j without an endpoint in the following h_k steps guarantees another B-visit at some lag in (h_k,2h_k]: take the last B in [j,j+h_k] and use that it is not an endpoint. Over all N_k starts the probability of such an unmatched anchor is O(N_k b_k γ^h_k)=o(1), by the pair bound. Strip the O(h_k) endpoint positions at the two ends if necessary, with error O(h_k b_k). Hence summing the endpoint marks recovers the original anchored count with probability tending to one.

## 3. The conditional mark

Given a clump endpoint, its limiting slack is zero and the backward environment is independent of the forward escape after conditioning on that slack. For a fixed backward horizon this follows from the joint finite-boundary limit above; the probability of any further marked visit beyond a fixed lag m but within h_k, conditional on C_0, is O(γ^m) since P(C_0|B_0) is bounded away from zero. Thus the mark law is the following infinite backward-walk experiment. Start W_0=0, draw independent X'_t∼Bernoulli(α), Y_t∼Bernoulli(p), and put W_(t+1)=W_t+X'_(t+1)−Y_(t+1). Count Y_(t+1) whenever W_t≥0. The check of the preceding bit really is the **next** new bit in backward time. The count is finite by the negative drift and positive almost surely: the eventual first crossing below zero pays a marked down-step.

From x≥0 the generating function G_x of that count satisfies
`G_x = u G_(x+1) + [(1−α)(1−p)+αp z] G_x + v z G_(x−1).`
From −1, either the walk never returns to 0 or it returns before any further count, so G_(-1)=1−r+rG_0. For 0<z<1 the characteristic polynomial has one root in (0,1) and the other >1: the polynomial is positive at zero, negative at one (value p(z−1)), and has positive leading coefficient. Boundedness eliminates the larger root, giving G_x=G_0 λ^x. Substitution at x=0 yields G_0=λG_(-1), hence the stated F. Continuity gives the endpoints z=0,1.

## 4. Marked Poisson limit of endpoints

Split the N_k sites into retained blocks of length k² separated by gaps of length k+2h_k+3, discarding a possible final remainder. The expected number of B-visits at discarded positions tends to zero since their fraction is O(1/k) plus a polynomial-sized end segment and b_k decays exponentially. Complete endpoint-and-mark reports in different retained blocks use disjoint underlying bits, hence the blocks are independent. Across all blocks the expected number of pairs of endpoints in any one block is
`O(N_k b_k γ^h_k + N_k k² b_k²) = o(1)`:
pairs separated by at most h_k are impossible, use geometric overlap for h_k<d<k, and the independent B bound for d≥k.

Thus at most one marked endpoint per independent block is needed with probability tending to one. The expected endpoint count tends to Λ=(μ/p)θ, the maximum block occurrence probability is O(k²b_k)=o(1), and the conditional mark PGF tends to F by the backward-walk argument. Expanding the product of the independent block PGFs gives exp(Λ(F(z)−1)); the sum of quadratic errors is bounded by the maximum block probability times the bounded expected count. Section 2 transfers the limit to the original anchored window statistic.

## Three archive inputs

- [Tournament-cut renewal packing](https://github.com/eliottcassidy2000/math/blob/5fd2fce775e5e03430e094df617bd3ab910ef797/research/erdos_cut_history_renewal_cluster_lower_and_width13_20261213.md): mark the entire local cluster, not one chosen hit. Here the cluster mark is a backward path functional.
- [Cyclic reflection voltage](https://github.com/eliottcassidy2000/math/blob/82cbba7857355729633a1439b2285814eff64ea3/05-knowledge/results/hadamard_erdos19_triple_girth_cyclic_voltage_lift_20261212.md): a gap between hits does not preclude a return. Here gambler's ruin discounts a local exit by the explicit return probability r.
- [Bernstein capacity tangency](https://github.com/eliottcassidy2000/math/blob/8594b303a77d5370422db7252e380b1b5d267f36/01-canon/theorems/THM-3027-capacity-threshold-is-log-sqrt5-phi.md): an apparently complex optimization collapsed to a chosen algebraic root. Here boundedness, not an entropy tangency, picks the correct quadratic branch.
