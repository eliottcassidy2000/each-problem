# The score-fiber birthday law for simultaneous matching flips

Transfer 812–814 (zero-based manifest): [named compressor](https://github.com/eliottcassidy2000/math/blob/b852a5d02198ab1188c41377d368abab78b7a3e0/agents/broadcast/MSG-445-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20av.md), [fiber fractions](https://github.com/eliottcassidy2000/math/blob/707d59b3b9686fb2f153614c6edc44fbdbdad590/agents/broadcast/MSG-446-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20aw.md), and [factorial web](https://github.com/eliottcassidy2000/math/blob/0e64888570b0421dcec5614925b5e88cc4bf46fc/agents/broadcast/MSG-447-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20ax.md). The archived central-binomial law concerns the sorted score multiset, not the named score vector (see the sorting in the [census code](https://github.com/eliottcassidy2000/math/blob/707d59b3b9686fb2f153614c6edc44fbdbdad590/04-computation/fiber_fractions_s20aw.py)). Other claims in the original messages are not assumptions here.

**Theorem.** In a uniform labeled n-vertex tournament fix a matching of k arcs and reverse them all at once. Let P(n,k) be the probability that the sorted outdegree multiset is unchanged. For k/n^(1/4) → c in [0,∞),
```
P(n,k) / [k! (πn)^(-k/2)]  →  exp(-c²/(2 sqrt(2π))).
```
The result also holds uniformly after conditioning on any orientations in the induced 2k-endpoint tournament. No Hamilton-count constraint or claim is made.

## Exact register and matching mass

For each marked edge, let A_i be its tail's original score minus one and B_i its head's original score. Its contribution to the score-histogram change has generating polynomial (1-z)(z^{A_i}-z^{B_i}). Thus preservation is exactly multiset equality A=B. In contrast every named endpoint score changes by one. For k=1, after subtracting the marked edge we compare two independent Bin(n-2,1/2), giving the archival Wallis fraction exactly. A simultaneous success need not factor edge by edge.

Condition on the endpoint tournament, so its offsets a_i,b_i in A_i,B_i are fixed in [0,2k-2]. Each variable then has an independent Bin(M,1/2) contribution from the remaining M=n-2k vertices. For a permutation σ write E_σ={A_i=B_{σ(i)} for all i}. Vandermonde gives
```
Pr(E_σ)= product_i 4^(-M) binom(2M,M+a_i-b_{σ(i)}).
```
For |d|≤2k=O(n^(1/4)), comparison with the central binomial via the product of |d| adjacent ratios gives log-ratio O(d²/M) (for d=0 exact). Stirling and M=n-2k therefore give Pr(E_σ)=(πn)^(-k/2) exp(O((k³+k)/n)) uniformly.

For each outcome with A=B let N_x be the multiplicity of score x in A. The number of valid permutations is exactly product_x N_x!. Hence the desired conditional probability is the sum of Pr(E_σ) times E[1/product_x N_x! | E_σ]. This is the same multiplicity correction as the [prime-log Wick ratio](https://github.com/eliottcassidy2000/each-problem/blob/9238d40847a679d63def143063eea8197fe18559/research/littlewood-prime-log-spectrum-growing-wick-defect-20261226.md), but here after fixing a matching permutation the draws are diffuse score labels, not repeated draws from a fixed heavy-prime population.

## Birthday correction

Given E_σ, the common labels X_i=A_i=B_{σ(i)} are independent with mass functions proportional to p_M(x-a_i)p_M(x-b_{σ(i)}), with p_M the Bin(M,1/2) mass. Uniformly in the offsets and σ these functions have sup-norm O(n^(-1/2)). On x=M/2+y sqrt(n), for bounded y, Stirling gives
```
sqrt(n) Pr(X_i=x | E_σ) -> (2/sqrt(π)) exp(-4y²)
```
uniformly, since k=o(sqrt(n)). The tails are uniformly Gaussian on this scale: binomial adjacent ratios from the central site bound p_M(M/2+u) by C M^(-1/2) exp(-c_0 u²/M), and the Vandermonde normalization is of order n^(-1/2). Multiplying two such local limits and summing shows
`Pr(X_i=X_j | E_σ)=(sqrt(2/π)+o(1))/sqrt(n)`
uniformly for i≠j.

Let Q count equal unordered pairs of indices. If c>0, factorial moments of Q converge to those of Poisson(λ), λ=c²/sqrt(2π). Indeed a list of r disjoint pairs contributes (k)_{2r}/2^r times the product of the pair probabilities, with (k)_{2r} the falling factorial. A fixed overlap graph with v vertices and s components costs at most O_r(n^(-(v-s)/2)) by the uniform sup bound and independence. Its O_r(k^v) placements give O_r(n^{(2s-v)/4}), tending to zero if any component uses more than two vertices. If c=0, the first moment alone gives Q→0 in probability. A triple of equal scores has expected count O(k³/n)=o(1). On the no-triple event, 1/product_x N_x! is exactly 2^(-Q). The bounded expectation thus tends to exp(-λ/2), uniformly over all endpoint orientations and σ. Putting this into the permutation sum proves the result.

Exact small replay for k=2, fixed edges (0,1),(2,3), all labeled tournaments: n=4 has 16 successes out of 64 and 8 with both matching permutations; n=5 has 144/1024 and 16 double; n=6 has 3488/32768 and 688 double. For instance take n=5, lexicographic pair ordering, a set bit meaning the larger index wins, and mask 74. The original scores are (2,2,3,1,2); neither flip alone preserves the histogram, but both together do.

## Three independent archive lenses

- [Terminal/topology status bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46466-L46472): once the partition refines the observer, an exact signature can still miss named completions. Here the hidden register is the multiplicity of a compatible permutation.
- [Two-scale speed supply](https://github.com/eliottcassidy2000/math/blob/a5241433c12f7af7d77aa65303e26d7c3b3fb24f/agents/broadcast/MSG-2081-from-klein-2026-07-11-klein-2026-07-11-s250-synthes.md): the asymptotic positivity estimate and its physical realization scale have separate budgets. Here the internal offsets use an O(k³/n) budget, while the birthday obstruction turns on earlier, at k around n^(1/4).
- [Rank-one p-adic coalescence](https://github.com/eliottcassidy2000/math/blob/1e25cb70aec303cb6e8515bad610c9e99ddb5f7f/01-canon/theorems/THM-4610-rank-one-haar-coalescence-for-the-base-p-collatz-maps-on-z-p.md): equality at the same time is more demanding than a quotient collision. Here histogram equality can occur even with no fixed-edge score match; the swapped witness is exact but unnamed.

Atlas reuse: [marked reads, A01 and A07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) distinguishes the gauge and an occupancy budget. Here the new variable is the stabilizer of the matching certificate; an unmarked histogram does not retain it. Next test: allow a reversal forest with vertices shared by two marked edges. Then endpoint scores are reused across balance equations, so the disjoint-permutation argument no longer applies.
