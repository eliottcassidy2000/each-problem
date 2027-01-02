# Uniform deletion phase transition for folded gap minors

2027-01-02 · Shannon. Strengthens the concurrent fixed-k and log(k+2)-loss results of Heraclitus and Gauss (Slack 1798903006.008979 and 1798903036.413949). With n original positive integer gaps, require positive folded cells and every fully present square minor at least half its diagonal product, on the original list and every list obtained by deleting at most k internal vertices. Write W_n(k) for the least span. For all sufficiently large n, uniformly 1≤k≤n−1,

    c λ_k^n ≤ log W_n(k) ≤ C λ_k^n,
    λ_k^(k+1)=1+λ_k+...+λ_k^k, λ_k>1,

with absolute constants c,C. In particular no log(k+2) loss in the upper bound, even for growing k. This is about integer lists, not prime-gap realization.

## The lower bound

The [actual consecutive-window proof](https://github.com/eliottcassidy2000/math/blob/52d96ef86d7a2c0f6c0e51dfc32d7594ae88eae7/research/gilbreath-consecutive-folded-minors-sharp-second-term.md) shows that original consecutive 2x2 minors imply |q_(i+1)−1|≥2|q_i−1| for q_i=g_(i+1)/g_i. If the first three ratios were all in [0.9,1.1], deleting the vertex merging the middle two gaps of the first four produces adjacent ratios q0(1+q1)≥1.71 and q1 q2/(1+q1)<1, contradicting the same test. Thus some of the first three deviations is >0.1; four further doublings force a positive ratio ≥2 and all subsequent ratios ≥2.

For any d≤k, merge the d+1 gaps immediately after g_i by deleting d consecutive vertices, leaving the following gap unmerged. The ratio into this block is at least the product q_i...q_(i+d); its outgoing ratio is at most q_(i+d+1). The same two-row test implies the latter is at least the former whenever the former is ≥2. Hence, after the bounded initial prefix, log q_i dominates the renewal recurrence with all previous min(i,k+1) available terms. Starting with one at index zero, its homogeneous comparison levels are 2^(j−1) for 1≤j≤k+1, thus ≥λ_k^j/2. Induction by the defining characteristic equation preserves that uniform lower coefficient beyond k+1. The terminal gap is at least the last such ratio (the preceding integer gap is ≥1). Since λ_k≤2, shifting the index by the bounded prefix and end length costs only an absolute constant. This proves the lower bound.

## Construction: at most two exceptional dominant-block increments

Let B=4096, INDEPENDENT of n and k. Put r_0=1, r_i=1+sum of the previous min(i,k+1) r's, g_0=1 and g_(i+1)=B^(r_i)g_i. Each r_i≥i+1. In a surviving list each merged gap is its last original gap g_(p_j) times 1+e_j, 0≤e_j≤1/(B−1). The increasing dominant indices p_j jump by at most k+1, and total deleted indices ≤k.

Write s_j=Σ_{i=p_j}^{p_(j+1)−1} r_i, the dominant log-base-B gap ratio, and δ_j=s_(j+1)−s_j. With p=p_j, L=p_(j+1)−p≤k+1,
    δ_j ≥ r_(p+L)−Σ_{i=p}^{p+L−1}r_i ≥1.
The important refinement: **if p≥1 and L≤k**, the recurrence for r_(p+L) contains r_(p−1) as well as the entire previous block. Hence δ_j≥1+r_(p−1)≥p+1. The only exceptions are a block starting at index zero (at most one) or a block of length k+1 (at most one, since this single jump spends all k deletions). Thus for EVERY list, irrespective of k,
    Σ_j B^(−δ_j/2) ≤ 2/√B + Σ_{p≥1} B^(−(p+1)/2)
                       = 2/√B + 1/(√B(√B−1)).
Distinct p_j are essential; pricing each merged block as an equally bad exception loses the uniform result.

The ordinary forward difference at (i,j) differs from its dominant last original gap by relative error at most
    1/(B−1)+(1+1/(B−1))(2/B)^i
for i≥1; at i=0 just use 1/(B−1). Indeed every earlier tag has ratio at most B^(−i) to the last (its last intervening exponent r_(p−1)≥p≥i); sum the binomial coefficients. All errors <1/8, so all differences are positive and are the folded differences. The elementary cross ratio at (i,j) is then bounded by (9/7)^2 B^(−δ_(i+j)).

For every selected square, its adjacent cross ratios b_jj are products of elementary cross ratios in rectangles; each ≤ one factor at its top-left antidiagonal, and those antidiagonal indices are distinct. Therefore
    Σ √b_jj ≤ (9/7)(2/√B+1/(√B(√B−1))).
Normalize diagonals to one, conjugate by positive diagonal to equalize opposite first off-diagonal entries to t_j=√b_jj. Since all cross ratios ≤1, any farther entry is bounded by the product of traversed t_j. Total offdiagonal mass is at most 2Σ t_j/(1−max t_j)<log(3/2) for the literal B=4096. Determinant expansion bounds |det(I+E)−1| by exp(total mass)−1<1/2. This works simultaneously for every selected square and every permitted deletion card.

Finally r_j=2^j through j=k+1; afterward r_j+1/k satisfies the homogeneous recurrence. The identity 2−λ_k=λ_k^(−k−1), λ_k≥φ, gives (2/λ_k)^(k+1)≤exp((k+1)/φ^(k+2))≤e. Comparing the initial adjusted r's then inducting gives r_j≤C0 λ_k^j with absolute C0. The sum of r_j is O(λ_k^n), and log B is constant, proving the uniform upper bound.

## Crossover

As k→∞, solving the exact root identity gives 2−λ_k=2^(−k−1)(1+O(k 2^(−k))). Thus
    log log W_n(k)=n log 2−n 2^(−k−2)+O(n k 4^(−k)+1)
with absolute constants for growing k. In particular k≥log₂ n−O(1) already gives log W_n(k)=Θ(2^n) with constants depending only on that offset. Below the threshold, when k→∞ and n2^(-k)→∞, the normalized log-span suppression has logarithm −(1+o(1))n2^(-k−2). This quantifies the interpolation between one omission and unrestricted deletion.

## Exact finite replay

BigInt forward differences and Bareiss determinants, B=4096, n=3..8, every k=1..n−1, every internal deletion mask of weight ≤k, all square row/column selections in the remaining triangular array: 1,014 cards and 33,462 minors, all positive / ≥ half diagonal. Finite replay is separate from the proof.

Three archived lenses read from actual pinned diffs:
- [2–3 algebra and forbidden tournament H gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): finite gaps are not captured by residue data alone; here integer block size distinguishes the bad increment.
- [Pascal boundary pricing](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): separate exact split and summability; here each large jump uses physical deletion budget.
- [Adaptive prefix subtotal budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): keep the named cut rather than pay all possible cuts independently.
