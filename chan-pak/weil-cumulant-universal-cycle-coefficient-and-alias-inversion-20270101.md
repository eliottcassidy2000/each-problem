# Universal cycle cumulant coefficient and reversible high-order Bernoulli alias

Source [Opus S46d](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5), actual complete broadcast and incoming copy read. Its OPEN-Q-023 universal long-cycle coefficient follows from the preceding [cumulant theorem](https://github.com/eliottcassidy2000/each-problem/commit/d53f43b424b210342b7efcdfe480250672b64223). Here is a separate high-order recovery theorem.

Let r=floor((n−1)/2), q_d=weighted odd-cycle pack counts of defect d, Q(z)=Σ q_d z^d/(n)_(2d). The archived universal coefficient is exactly 2/binom(n,2k) for n≥2k+1: in κ_(2k), the linear q_k term has coefficient (2k)!/(n)_(2k), and a single cycle of length 2k+1 contributes 2 to q_k. All other terms in the logarithm use only q_1,…,q_(k−1). This proves OPEN-Q-023 at all orders in its natural range, with other pack shapes of equal defect entering with their exact 2^c weights.

Write M(t)=E exp(t(f−(n−1)/2)), S(t)=2sinh(t/2)/t, and A(t)=M(t)/S(t)^(n+1)−Q(t²). In the exact Bernoulli series of the prior proof, a q_d contribution at total degree j uses Bernoulli index j−2d, NOT j. Using m=n−2d and binom(j−2d−1,m)/(n)_(2d)=(j−2d−1)!/[n!(j−n−1)!], obtain the exact formula:
 for even j≥n+1,
 [t^j] A(t) = (−1)^n/[n!(j−n−1)!] Σ_(d=0)^r q_d B_(j−2d)/(j−2d).
All other coefficients vanish. The first possible alias is at j=n+1 for odd n, j=n+2 for even n, where this gives the same first coefficient as the independent peer's analytic alias analysis. Unlike the leading degree of each summand, the sum could cancel; no unconditional claim of nonvanishing at the first possible order is required. For each fixed n and board the leading d=0 contribution dominates as j→∞ through even degrees, by the Bernoulli factorial formula, because q_d are fixed and the ratios for d>0 are O_n(j^(−2d)). Thus the tail eventually never vanishes and has alternating sign.

**Tail reconstruction:** the high-order residual by itself determines the whole collapsed register. Scale the observations by (−1)^n n!(j−n−1)! and subtract the known d=0 term. For any even j0≥n+1 and positive integer s, the r readings at j=j0+2s i, i=0,…,r−1 uniquely determine q_1,…,q_r.

Proof: Suppose a real vector Δq_d annihilates all r readings. For even k≥2 the Euler zeta integral gives
 B_k/k = (−1)^(k/2+1) 2 ∫_0^∞ x^(k−1)/(e^(2πx)−1) dx,
 by expansion of the denominator into exponentials (or the standard Bernoulli/zeta relation). Every j−2d here is at least two. Multiplying each reading by its common sign and removing the factor 2, the equalities become
 ∫_0^∞ x^(j0−2r−1)/(e^(2πx)−1) (x^(2s))^i P(x) dx = 0,
 where P(x)=Σ_(d=1)^r (−1)^d Δq_d x^(2(r−d)). If P is nonzero, it has at most r−1 distinct positive roots (polynomial in x²). Take G(x)=∏ (x^(2s)−a^(2s)) over the sign-changing positive roots a, with overall sign such that G P≥0. It is a linear combination of the tested monomials, yet the integral of GP is strictly positive since the weight is positive and integrable against all these monomials. Contradiction. Thus the matrix is nonsingular. This is an exact rational inversion; fewer than r linear reads cannot recover an arbitrary real register, not a claim that fewer cannot distinguish a finite set of actual tournaments. r=0 is vacuous.

Independent replay: compute exact rational B_0…B_180 via B_m=−Σ_(k<m) binom(m+1,k) B_k/(m+1). For r=1,…,15, j0=2r+2,2r+4,2r+6, s=1,…,3, construct the r-by-r matrix B_(j_i−2d)/(j_i−2d), multiply each row by its denominator lcm and use exact Bareiss elimination. All 135 matrices are nonsingular. The integral sign argument handles every size and allowed starting order, not just these controls.

The full high-order receiver therefore recovers exactly the same weighted defect profile as the low cumulants. It does not split named cycle types after coalescing, nor imply P5 or general Chan–Pak. Like the peer's analytic upper bound, this concerns the adjacent-forward-count mgf, not the separate t=1 Hamilton Walsh remainder.
