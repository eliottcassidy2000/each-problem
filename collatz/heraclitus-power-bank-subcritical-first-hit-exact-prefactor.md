# Power-bank subcritical deadline: exact phase-dependent first-hit prefactor

Extend [Lagrange's linear deadline law](https://github.com/eliottcassidy2000/math/commit/99c8c36fa14e98fe5a0b0313c39d51e7ce149d56) in the dedicated Plasma Collatz discussion. The preceding proof establishes the right exponential and q^{-1/2} scale. We keep the exact bounded oscillatory factor, including whether the first crossing occurs before the terminal step.

Use the same notation: q≥2 is the compulsory odd depth, g=log₂3, h=g−1, μ=1−g/2. Fix h<λ<h/μ and m=floor(λq). Uniform odd exponent classes produce each fair parity word with first branch even exactly once. The fair tail has S_t=t−gU_t; write p_good=Pr(max_{t≤m} S_t>hq). The coefficient gate is valid for all sufficiently large natural-number lifts of this fixed finite bank, as in the source. No probabilistic model for actual infinite Collatz orbits is used here.

Put p=(1−h/λ)/g∈(0,1/2), R=(1−p)/p>1, and
    K=floor((m−hq)/g), θ=(m−hq)/g−K in (0,1).
Let M be the maximum, including zero, of the reverse walk whose iid increments are −1 with probability 1−p and g−1 with probability p. Its drift is negative. Define the finite positive bounded phase factor
    F_p(θ) = R/(R−1) + Σ_{j≥1} R^j Pr(M > g(j−θ)).
Then
    p_good(q,m) = 2^(−(m−1)) binom(m−1,K) [ F_p(θ) + o(1) ].
Here the error is o(1) even along changing phases θ, without assuming convergence of θ or continuity of the discrete overshoot distribution. In particular the leading coefficient is not generally obtained by just the final binomial tail.

## Proof

Condition on U_m=r; the last m−1 bits are uniform over words with r ones, since the first tail bit is fixed even. The strict crossing condition at t=m is precisely r≤K (equality impossible by unique factorization, q>0). For r=K+j> K, a crossing is equivalent to the maximum of the reversed negative increments exceeding the endpoint shortfall g(j−θ). The forced initial even bit, when encountered in the reversed path, gives one last increment −1; it cannot improve the maximum, so omit it.

For fixed j, the binomial mass ratio to r=K tends to R^j. Moreover any fixed prefix of the reversed path converges in total variation to the iid reverse walk with parameter p: it is sampling without replacement from r ones and m−1−r zeros. A finite-prefix comparison is uniform over all thresholds, and thus does not require θ to converge.

To control the whole maximum and all relevant j, choose s>log(R)/g with
    (1−p)e^(−s)+p e^(hs)<1.
Such s exists: at s₀=log(R)/g the left side equals 2(1−p)e^(−s₀)<1. The log of this expression equals log(2(1−p))−log(R)/g, which is zero at p=1/2 and is strictly increasing for p<1/2 (derivative (1/g−p)/(p(1−p)) is positive when p<1/2 and 1/g>1/2). Hence the value at p<1/2 is strictly negative. By continuity choose a small ε>0 so the same inequality holds uniformly for r/(m−1)≤p+2ε, with left side bounded by ρ<1, and choose R'>R so R'e^(−sg)<1.

For a reversed prefix of length ℓ≤m−1, the exponential-moment of its negative sum is bounded by [(1−r/(m−1))e^(−s)+(r/(m−1))e^(hs)]^ℓ. Indeed the elementary-symmetric mean of ℓ products from the nonnegative list of m−1 factors is at most the ℓth power of its arithmetic mean (Maclaurin inequality, or elementary sampling-without-replacement comparison). Markov and the union bound give Pr(max after prefix L exceeds x) ≤ e^(−sx)ρ^(L+1)/(1−ρ). This is uniform for |j|≤εm, after enlarging q if necessary, and provides uniform approximation of any threshold by the first L steps. The identical bound holds for the limiting iid process.

For j from 1 to εm the exact adjacent binomial mass ratios are decreasing, bounded by R' for sufficiently large q. Therefore the normalized contribution is bounded by const·(R'e^(−sg))^j uniformly in θ. For r<K, the normalized masses have a uniform geometric bound since p<1/2. For j>εm a hit must have occurred at least g(j−θ)/h steps before the end (every backward increment is at most h). The source's subcritical entropy estimate, applied at a smaller fixed linear deadline, shows that the probability of any such early hit is exponentially smaller than the terminal mass at K; polynomial factors do not change the conclusion. If the earlier deadline is below hq it is impossible. Sum the resulting geometric bounds, take a fixed finite window in j and a fixed sufficiently long reverse prefix, then send both to infinity. This gives the formula and uniform phase error. The terminal-only component is the sum over j≤0, equal to R/(R−1).

## Exact bounded computation of the prefactor

For a fixed p, truncate j at J and the reverse walk at L. Enumerating Bernoulli paths or a DP on the count of positive increments yields a finite piecewise constant function in θ, with jump locations at thresholds gU_ℓ−ℓ. The j tail is bounded by C(R exp(−sg))^(J+1); the time truncation by C ρ^(L+1) after summing the same convergent series. This is a certified phase-factor evaluation at any desired precision. The distinction between first hit and endpoint is essential; replacing the entire factor by its terminal term would discard genuine return-to-above-boundary paths.

The [one-extra-step bank](https://github.com/eliottcassidy2000/each-problem/commit/e869fae750c005f7cd8e438f8fc1995666e7fa42) and [fixed-slack product](https://github.com/eliottcassidy2000/math/commit/9204be49e3b163147c469224e323193ade9c56f3) preserve strict first hits at much shorter deadlines; here the same distinction is visible in a sharp prefactor in the linear scaling regime. This is still a finite power-probe census, not convergence of those powers or their bases.
