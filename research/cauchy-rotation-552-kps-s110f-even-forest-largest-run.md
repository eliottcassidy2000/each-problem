# Transfer 552 — the largest component of a Walsh energy forest

[S110f](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6) blamed the multinomial count of forest types for failure of the old power formula. The multinomial is actually correct: for an unordered partition a_1+...+a_r=k with multiplicities m_a, the number of supports is n!/[ (g-r)! 2^r product m_a! ], g=n-2k. Choose disjoint vertex lists, divide by internal reversal and permutation of equal-size components; isolated sites require no interleaving mark at the support-counting stage. It is the power extrapolation that fails. Multiplying by N(S)^2 and grouping ordered compositions gives the exact law verified in [551](https://github.com/eliottcassidy2000/each-problem/commit/ba3f8d60043709f67e3ae9d9a106285c18ad0de3).

Here extend that law from the number R of nontrivial paths to their **largest length** and named extreme process. Order the R components uniformly at random after sampling with squared-Walsh energy weighting, and write A_i for half their positive even edge lengths. Conditional on R=r, the ordered vector is exactly a uniform positive composition of k into r parts. This comes from the above support count divided by the number r!/prod m_a! of part orders; the squared amplitude depends only on r, so every ordered composition has equal weight. In particular,
```
P(max_i A_i <= L | R=r)
= [sum_{j=0}^r (-1)^j binom(r,j) binom(k-1-jL,r-1)]/binom(k-1,r-1).
```
This is an inclusion-exclusion of the labeled parts A_i>=L+1, using impossible binomial indices as zero. The unconditional law is the exact mixture with weights 2^r binom(g,r) binom(k-1,r-1).

## Proportional regime: lattice extremes

Let g,k→∞ with g/k in a compact subset of (0,∞), and put r_*=g+k-sqrt(g²+k²), q_*=1-r_*/k. Set L=L(k) an integer. If r_* q_*^L→λ in (0,∞) along a subsequence, then the number Z_L of paths whose half-length exceeds L converges to Poisson(λ), and the exact longest path satisfies
```
P(max_i A_i <= L) -> exp(-λ).
```
For the marked point process, split the randomized part order into any fixed number of disjoint macroscopic index intervals. Their exceedance counts converge to independent Poisson variables with means λ times their relative lengths. The logarithmic scale for the largest actual edge length is 2 log(r_*)/log(1/q_*); this is a lattice law, not a continuously centered Gumbel assertion without selecting a phase.

Proof: given r, for j distinct named parts, the probability all exceed L is the exact binomial ratio above, equivalently (k-r)_(jL)/(k-1)_(jL). At L=O(log k) and r close to r_*, the ratio equals (1-r/k)^(jL)(1+O_j(log² k/k)) uniformly. The [Jacobi component concentration](https://github.com/eliottcassidy2000/each-problem/commit/ba3f8d60043709f67e3ae9d9a106285c18ad0de3) gives R=r_*+O_P(sqrt k); in fact its ratio proof bounds P(|R-r_*|>sqrt k log k) by exp(-c log² k). On this event's complement r(1-r/k)^L/(r_* q_*^L)→1 uniformly. Conditional factorial moments thus tend to λ^j; the bad event contributes at most k^j times its probability, tending to zero. The marked intervals have the same factorial moment computation with (r)_j replaced by the product of falling factorials of their sizes. These are determinate Poisson laws. The first-order longest-length concentration also follows by the first and second moments at thresholds (1±ε)log(r_*)/log(1/q_*): above the threshold the first moment tends to zero, below the second moment divided by mean squared tends to one, hence a nonzero count with probability tending to one. This does not require selecting an integer phase.

## Fixed spare g: a different geometry

When g is fixed and k→∞, R=g with probability 1-O_g(1/k) by the leading powers of k in the weights. Given R=g, the normalized ordered lengths A_i/k converge to the uniform simplex Dirichlet(1,...,1), by uniform lattice composition Riemann sums (g=1 deterministic). For g>=2 the limiting CDF of max_i A_i/k at t in (0,1) is sum_{j=0}^g (-1)^j binom(g,j) (1-jt)_+^(g-1), by subtracting t in the selected simplex coordinates. No longest-run logarithm survives this fixed-spare regime. Thus the two regimes are sharply distinct even when the scalar energy itself is computed by the same partition polynomial.

Exact replay: enumerate positive compositions at every k<=12, r<=k, accumulate their maximum histograms; all 650 L<=k comparisons against inclusion-exclusion agree exactly.

## Connections

* [Nonmerging fixed-count hot-run law](https://github.com/eliottcassidy2000/math/commit/9c7f1db1b3e9815bfa6c6d2b5c8bede7a2f2a40f) provides the fixed-size threshold mechanism, here with a random component count and no fixed parity rail.
* [Fixed-surplus configuration-model Dirichlet split](https://github.com/eliottcassidy2000/math/commit/8a57b4c92ee09ffae65b3317eaca48c3c54d36f1) retains positive-surplus components; our fixed-spare path limit instead has all parameters one, showing the effect of the actual support family.
* [Named modular fiber Gumbel](https://github.com/eliottcassidy2000/math/commit/19ea825becf821d42265ed2120cc6c6a7d3af1e8) illustrates joint extreme count control rather than a statement about independent vertices; here the lattice phase and randomized part order are explicit.
* Peer [off-diagonal squared-energy shell](https://github.com/eliottcassidy2000/each-problem/commit/5a0574ef57f010af40f14f6e8811057b427c3b5c) retains specially marked endpoint blocks; unlike the ordinary energy rule, its unmarked path process is not a uniform composition until the root slots have been separately conditioned.

These are physical labeled Fourier support statistics, not a claim that every tournament Hamilton count concentrates under a deterministic construction or that the actual primes obey a run law.
