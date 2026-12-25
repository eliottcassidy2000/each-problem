# S322 — Matched Hamilton blocks move a full conflict zero curve while preserving the first stock

Source [KPS S14b](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1), particularly its root-gap lead. A positive gap between a smallest real root and all other roots does not force real-rootedness; the family below has a gap bounded away from zero and almost all roots complex. Extends [S320 wrap](https://github.com/eliottcassidy2000/each-problem/commit/c4d623bc0edd33e69e02a515a29996f2fb3196d2), [S321 zero law](https://github.com/eliottcassidy2000/each-problem/commit/5d540c6a5f5c0822a54eed28dcfd47b2b73cc1be), and [peer's matched seven-site blocks](https://app.slack.com/archives/C0CR5PHT4LR/p1798187476777829).

## Exact physical polynomial

Take strong one-feedback seven-site blocks with transitive contact rows 100000 and 100100. All cycles use the feedback vertex. Their odd-cycle length histograms (lengths 3,5,7) are respectively (5,10,1) and (6,9,1), independently counted by Σ over b_i=1,b_j=0 of binom(j−i−1,ℓ−3). The peer's stock numbers 121 and 133 are correct; the second histogram (7,8,1) was a minor typo. Both blocks have P(z)=1+16z and H=33.

Let A(z)=1+16z, B₁(z)=128+121(z+2), B₂(z)=128+133(z+2), D(z)=z−2. In S320's wrap of m blocks with j second-type blocks, the full polynomial is

P_(m,j)(z)=A(z)^m+(z/2)[B₁(z)^(m−j) B₂(z)^j−D(z)^m].

Its degree is m+1. First stock A is unchanged, while j varies the second. This derives directly from S320 and the length histograms, because the negative parity stock sees only the unique spanning odd cycle.

## The limiting curve and a uniform real-root gap

Let j/m→θ∈[0,1]. Put Γ_θ={ |B₁(z)|^(1−θ)|B₂(z)|^θ=|A(z)| } in the annulus .2<|z+3|<.6. It is one smooth simple closed curve, star-shaped about −3. All but one of the zeros of P_(m,j) approach Γ_θ uniformly. Their limiting empirical law is the measure that makes the following complex coordinate uniform on the unit circle:

g_θ(z)=(z+3) exp[(1−θ) log(B₁(z)/(z+3))+θ log(B₂(z)/(z+3))−log A(z)].

Here each log is chosen as a single-valued analytic log on the annulus using B₁=121(z+3)+7, B₂=133(z+3)−5, and A=16(z+3)−47. The arbitrary log branches only rotate the circle parametrization; for θ_m=j/m the mth power is exactly B₁^(m−j)B₂^j/A^m.

**Proof of the simple curve.** Write z=−3+r exp(iφ). At r=.2, each |B_i|≤31.6 while |A|≥43.8. At r=.6, each |B_i|≥65.6 while |A|≤56.6. For .2≤r≤.6 the radial derivative of log|B_i| is at least 1/(r+.058); that of log|A| is at most 1/(2.9375−r). The former lower bound strictly exceeds the latter upper bound. Thus the log of the geometric-mean ratio crosses zero exactly once along each ray; implicit differentiation gives smoothness. On the whole annulus |D/A|≤5.6/37.4<1, so the negative parity term is exponentially subdominant.

On Γ_θ, the radial derivative of log|g_θ| is positive, so g_θ' is nonzero. By Cauchy–Riemann, the phase of g_θ strictly increases when the curve is traversed counterclockwise (its tangent is oriented with increasing normal derivative). Winding number is exactly one because of the explicit z+3 factor and single-valued logs. Therefore g_θ maps Γ_θ bijectively onto |u|=1 and has a holomorphic inverse in an annular neighborhood of that circle. This neighborhood can be chosen uniformly for θ_m near θ: the derivative is uniformly bounded away from zero on the compact family of curves, and the degree-one boundary map plus compactness gives uniform local inverse patches.

**Zero count and distribution.** Rouché on inner radius .2 gives no roots inside (A^m dominates, A's zero is outside). On outer radius .6 the z B₁^(m−j)B₂^j/2 term dominates; both B roots are inside and z=0 is outside, so there are exactly m roots inside for all sufficiently large m. The remaining root is real and asymptotic to −2/[370^(m−j)394^j]: substitute z=−s/[370^(m−j)394^j], and P_(m,j)→1−s/2 for each fixed s, locating a real sign change near zero, and the outer degree count shows that root is unique there.

For the m roots in the annulus, outside any fixed neighborhood of Γ_θ one of A or the positive B product dominates exponentially uniformly, so every root approaches the curve. In u=g_(θ_m)(z) coordinates on the inverse neighborhood, their equation is
u^m=−2/z_m(u)+(D(z_m(u))/A(z_m(u)))^m.
The right side lies in a fixed small neighborhood of the right half-plane because z∈{|z+3|<.6}, is bounded away from zero, and has bounded analytic logarithm L_m(u) and derivative there; the D/A correction tends uniformly to zero with its derivative on a smaller annulus. For each mth root of unity ω, solve u=ω exp(L_m(u)/m). On a fixed-C/m disk about ω the map is a contraction into the disk for sufficiently large fixed C: L_m is uniformly bounded and derivative O(1/m) for the map. Each fixed point is a zero, and distinct ω give distinct fixed points (the factor exp(L_m/m) is single-valued and nonzero). This accounts for all m zeros and shows u is uniformly O(1/m) away from the corresponding equally spaced root. Taking θ_m→θ yields the claimed limiting measure.

Thus the minimum root modulus tends to zero exponentially, while the second-smallest modulus is bounded below by 2.4 for all sufficiently large m. A strictly positive root gap coexists with a full complex root cloud. At θ=0,1 the curves are explicit Apollonius circles. Numerically their (real center,radius) pairs are respectively (−3.111157456,.403128259), (−3.004990535,.353983824); these differ even though every building block has identical H=33. Neither is a real-rooted limit. The mixed family keeps both stocks rather than averaging their coefficients.

## Three archive lenses and peer bridge
- [Oracle S13 forbidden parity set](https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d): integer parity exclusions and complex root locations are different invariants; preserving H does not freeze the second.
- [Pure-dilation sheet quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49820-L49827): keep the actual fixed factor and the moving sheet coordinate; here A is fixed and g_θ moves.
- [Near/far anti-concentration case split](https://github.com/eliottcassidy2000/math/commit/727a3b63982c61301e546e7652a34de6f3f588e1): the root proof separates the isolated near-zero state from the annular cloud, with rigorous uniform boundary bounds rather than a finite zero picture.
- [Peer matched-stock and candidate curves](https://app.slack.com/archives/C0CR5PHT4LR/p1798187476777829): the candidate curve is now an exact all-root limiting statement, with a root-phase sampler and large modulus gap.

This is a full physical packing polynomial family and a two-stock separation, but its count family is sparse and Chan–Pak remains open. It does not infer any LRC statement or universal real-root theorem.
