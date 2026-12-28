# Transfer 400 (KP S31): exact named parity law and coarse length statistics on strong interval chains

Source [S31](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6) reduces H=21 to components of the odd-cycle conflict graph. The old gap is now closed by the all-order bounded-count [strong core census](https://github.com/eliottcassidy2000/each-problem/commit/d96030e6e62ffff787c48927895119ef4142a136); it is not treated as still open. The genuine component-level question taken forward here is how much information is lost when counting a strong core by H alone. We keep named cycle supports and their length excess.

The inherited [Moon interval-cycle map and matching polynomial](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md) is the starting point. Let IC(p_1,...,p_k) have blocks p_i≥2, and m_i=p_i−1 interior vertices in block i. Set q_i=2^m_i, p_i*=q_i/(1+q_i). Its directed odd cycles are consecutive block intervals with every boundary endpoint and an arbitrary choice of interior sites satisfying the parity of the number of blocks. Different intervals in a pack are separated by at least one unselected block. The scalar Hamilton count is H=Π_i(1+q_i).

## 1. An exact physical sampler

Give each odd-cycle pack Γ the OCF weight 2^|Γ|/H. Let X_i indicate whether block i belongs to an interval in the pack. Then:

* X_1,...,X_k are independent Bernoulli(p_i*) variables.
* The selected intervals are exactly the maximal consecutive runs of ones in X. Write K=number of runs (the number of odd cycles).
* For each run R, with M_R=Σ_(i∈R)m_i interior sites and b_R=|R| blocks, choose a uniform subset of its M_R sites conditional on its cardinality J_R≡b_R mod2. Choices on distinct runs are independent.
* The total length deficit L=Σ_(C∈Γ)(|C|−1) is Σ_i X_i+Σ_R J_R.

Proof: a run of blocks R has 2^(M_R−1) allowed odd cycles, and their OCF weight 2 makes its total contribution 2^M_R. Multiplication over runs then gives Π_(i:X_i=1) q_i/H, exactly the product Bernoulli law. The physical interval bijection recovers all named vertices from the selected interior subsets. Each individual cycle length equals b_R+1+J_R, proving the deficit formula.

This is a complete positive sampler of actual packs, not just the prior signed matching representation. The distribution of K by itself is the run law of independent nonidentical Bernoulli bits. It does not imply that the physical cycles themselves are independent prior to conditioning on the runs.

## 2. The first exact breakdown of independent interior moments

Compare with an unconditioned model using the *same* selection X but choosing every interior site of every selected run as an independent fair bit. Let U be its counterpart of L. Put d=min_i m_i, and let p_0*=p_(k+1)*=0. Conditional on X, the actual generating factor for run R is

    t^b_R [(1+t)^M_R + (−1)^b_R(1−t)^M_R] / 2^M_R,

whereas for the comparison it is just t^b_R (1+t)^M_R/2^M_R. (At t=1 both equal 1.)

Consequently for every h<d, the h-th falling factorial moment of L equals that of U, even after multiplication by an arbitrary function of the selected-block vector X. At the first possible failure, the exact unconditional difference is

    E[(L)_d]−E[(U)_d]
    = (−1)^(d+1) d! 2^(−d) Σ_(i:m_i=d) p_i*(1−p_(i−1)*)(1−p_(i+1)*).

Indeed every parity correction vanishes at t=1 to order M_R≥d. At order exactly d only one corrected run can contribute (two runs would have order ≥2d), and that run must be a single block with m_i=d. Its sign is negative because b_R=1; the d-th derivative of (1−t)^d is (−1)^d d!. The probability of its isolation is the product appearing above. The sum is strictly positive. This proves the exact first distinguishing moment and identifies which named short blocks carry it. For d≥3 both the mean and variance of the length deficit are identical to those of the independent comparison, although the full physical law is parity-constrained.

In the fully named state (X, chosen interior subsets), the exact TV distance of actual and comparison laws is E[1−2^(-K)]=1−Z_T(1)/Z_T(2), and relative entropy in the actual-to-comparison direction is log(2) E[K]. For fixed X the comparison event of satisfying every run parity has probability 2^(-K); conditioning gives these identities, and averaging over common X gives the claimed result. This isolates the same highest-order parity mode as the peer’s [Frankl trace descent](https://app.slack.com/archives/C0CR5PHT4LR/p1798480558122709), without making any claim about Frankl's conjecture.

## 3. A different answer after forgetting all marks except total length

For fixed X with K≥1 and M=Σ_R M_R, compare instead to independent fair interior bits conditioned *only on the parity of their total*, chosen to make L even. The named discrepancy is large, but the total count is much closer. Expand the product of the K parity factors:

    2^(-M) Σ_(J⊆runs) (−1)^Σ_(R∈J)b_R
                  (1+t)^(M−M_J)(1−t)^M_J.

The empty and all-runs terms give precisely the global-parity comparison. All other terms are extra signed corrections. For a fixed set of S marked fair bits, the ℓ¹-norm of the coefficients of 2^(-M)(1+t)^(M−S)(1−t)^S is at most binom(M,S)^(-1/2). To see this, condition the parity character of those S bits on the total count. Its conditional expectation equals the average of all binom(M,S) such characters by exchangeability. Orthogonality of distinct characters gives the squared L² norm 1/binom(M,S); Cauchy–Schwarz then bounds its L¹ norm. Hence the conditional total-length TV is at most

    (1/2) Σ_(∅≠J⊊runs) binom(M,M_J)^(-1/2).

If every run has at least d≥3 interiors, binom(M,M_J)≥binom(K,|J|)^d (choose |J| representatives in each of d groups, then use monotonicity in selected and unselected counts). Thus this TV is ≤(1/2)Σ_(j=1)^(K−1) binom(K,j)^(1−d/2)=O(K^(-1/2)), uniformly. The last bound follows by separating j=1,2 and their reflections, and for 3≤j≤K−3 using binom(K,j)≥binom(K,3). Constants can be chosen uniformly for d≥3. 

Therefore as K→∞, the full *named* distance from the independent model tends to 1, yet the total deficit distribution is asymptotically explained by just **one global parity bit**. Relative to the unconditioned total-count law its TV tends to 1/2 (the parity correction), rather than 1. This is a quantitative separation between physical path-cover marks and aggregate moments.

## 4. Explicit joint central law for homogeneous strong chains

Take all m_i=m≥3 and k→∞. Put p=2^m/(1+2^m), a=p(1−p), μ=1+m/2. Let ℓ=L/2 be the half-excess. By the exact moment agreement, the leading means and covariance per block for (K,L) equal those for the 1-dependent comparison with run-start indicator X_i(1−X_(i−1)) and length increment X_i(1+Bin(m,1/2)):

    E K/k→a,        E L/k=p μ,
    Var K/k→a−3a²,
    Var L/k=p m/4 + a μ²,
    Cov(K,L)/k→a(1−2p) μ.

For the run count, only neighboring starts are dependent and their product is zero. For covariance with length, the current site contributes a(1−p)μ and the preceding site −apμ. The first-block boundary changes only O(1) terms. Divide the second coordinate by two to obtain the half-excess moments.

The ordinary bounded 1-dependent CLT applies to the comparison. The actual conditional total-length law above is asymptotically the comparison conditioned on even total. Conditioning on even total leaves the selection distribution unchanged up to the probability of the empty selection (which decays exponentially). Conditional on X, the comparison total of M fair bits conditioned on a parity can be exactly coupled to the unconditioned total by flipping one bit if needed, changing the length by at most one (flip a fixed chosen bit; this maps pairs of opposite parity uniformly onto the desired parity). Since K→∞ in probability by the run law and each run has at least m≥3 interiors, the stated TV bound applies with probability tending to one. Thus the **same joint Gaussian limit** applies to actual (K,L), with the displayed covariance, after centering and √k scaling. This is a fixed-m homogeneous strong-chain theorem, not an unrestricted distribution of tournament H.

## Exact replay and continuity

Direct integer convolution over all 780 block lists of lengths 1..4 with 1≤m_i≤5, covering 11,110 named selections, reproduces every moment up through d including the signed difference, with zero mismatches. The weighting uses actual parity-allowed subsets (each allowed run subset receives weight 2), and direct binomial counts for the comparison. No probabilistic approximation is needed in the finite formulas.

Three archive mechanisms: [the marked Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [explicit cycle interval normal form](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md), and [typed master polynomial Smith coimage](https://github.com/eliottcassidy2000/each-problem/commit/db41a5b645dd455ab68c19f04d0adc847dbfbbbb). The peer's [Delannoy–Bernoulli run law](https://github.com/eliottcassidy2000/each-problem/commit/078e05f43070dadca79f357d6e1267e5456c04e1) gives a different Hamilton Walsh energy ensemble; both require distinguishing actual component locations from a run-number distribution. The peer Frankl higher-order parity trace is the immediate motivation.

This is an exact answer to the strong-core weighted-observation extension of S31. Since interval chains and their hereditary family do not attain all odd Hamilton counts, these laws cannot be treated as an unrestricted Chan–Pak compiler or as a Collatz convergence argument.
