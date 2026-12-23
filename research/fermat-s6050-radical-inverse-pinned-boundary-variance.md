# S6050 — pinned radical-inverse height residual: only two first-order bits survive

Historical source: [radical inverse height selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_radical_inverse_height_20261118/README.md). For the strong clone family the archive writes H(k,u)=(W_k−h_kρ(u))u+2h_k−5+h_k E(u) with E=uρ−s(u), 0<E≤r, r the bit length. Neményi independently derived the fair *unpinned* mean, variance rate and CLT in [S217](https://github.com/eliottcassidy2000/each-problem/commit/866327a1c2593507fb6e20321f508cc536df9f41). We target the physically used odd r-bit words, with *both* end bits fixed at 1, and give an exact finite variance and named-observer theorem plus joint phase independence.

For r≥4, b_0=b_(r−1)=1, interior bits independent fair, x_i=2b_i−1. Let a_1=−3/4 and a_d=2^(−d−1) for d≥2. The archive's binary identity gives
 E=(1/2)∑ b_i+∑_(i<j) a_(j−i)b_i b_j.
Then the exact centered decomposition is
 E − (r/8+1/4) = −(x_1+x_(r−2))/4 + (1/4)∑_(1≤i<j≤r−2) a_(j−i)x_i x_j.
In particular **all first-order interior coefficients vanish except the two immediately neighboring the pinned ends**. Every pair survives, including every long-range pair. Thus revealing any fixed subset of interior bits gives a constant conditional mean exactly when its size is 0 or 1 and it avoids those two named sites. This is a conditional-mean statement, not full distributional independence.

## Exact finite variance
For r≥4,
 Var(E)=7r/192+1/72+4^(−r)/9.
Proof: the sums of a_d and d a_d are −1/2 and 0. On unpinned fair bits the mean is r/8+2^(−r−2); conditioning the end signs to +1 adds the two end linear coefficients 1/8−2^(−r−2) and the end-pair coefficient 2^(−r−2). Each interior linear term is the sum of its original coefficient and the two end-pair coefficients. The partial sum ∑_(d≤i)a_d=−1/2−2^(−i−1) shows the interior cancellation, except at distance one from an end where a_1 has the extra −1. This proves the decomposition. Orthogonality yields Var(E)=1/8+(1/16)∑_(d=1)^(r−3)(r−2−d)a_d². Now ∑ a_d²=7/12 and ∑d a_d²=11/18; with m=r−2, the truncated weighted sum is 7m/12−11/18+4^(−m)/9. The stated exact variance follows. For r=3 the unique interior sign has coefficient −1/2, giving mean 5/8 and variance 1/4. r=1,2 are deterministic.

The sum of digits has covariance −1/4 with E at every r≥4. The other interior singleton reads individually have zero covariance, even though all pair coefficients are nonzero.

## Joint phase independence
Let A=u/2^r and B=ρ(u). Then
 (A,B,(E−r/8−1/4)/sqrt(r)) ⇒ (U,V,Z),
where U,V are independent Uniform[1/2,1] and Z is independent N(0,7/192). For fixed cutoff d≤D, the centered quadratic sum is a bounded stationary D-dependent sequence away from O(D) boundary positions. The finite-dependent CLT (or block splitting with gaps D and growing sublinear block lengths) applies with variance per bit (1/16)∑_(d≤D)a_d² by character orthogonality. The omitted tail has normalized squared norm at most (1/16)∑_(d>D)a_d², uniformly in r, tending to zero. The two end linear terms contribute o(1). For fixed ℓ, conditioning any first and last ℓ bits changes only terms involving those bits, with total absolute coefficient bounded O(ℓ) uniformly in r; hence the same CLT holds in every such phase cylinder. The top ℓ bits determine A and bottom ℓ determine B to 2^(−ℓ), with asymptotic independence, and letting ℓ→∞ proves the joint statement.

Consequently the logarithmic correction in the Hamilton-height model is typically h_k(r/8+1/4), with Gaussian fluctuations h_k sqrt(7r/192), independent in the limit of the leading real phase. This does not imply a sharper deterministic lattice-point discrepancy, and does not alter the upper bound on distinct attainable counts.

## Exact numerical replay
Every odd r-bit word for 3≤r≤19 was enumerated (262,142 words), computing F recursively and integer E numerator u·rev_r(u)−(u−F(u))·2^r. The displayed means agree at every r. Variances for r=4..19 agree with the exact formula (integer moments can be compared after clearing 192·9·4^r); e.g. r=4 variance 41/256, r=8 0.3055572509765625, r=19 0.7065972222299663. No stochastic sampling is needed for the identities.

## Cross-index
[S6040 real leading/trailing phase independence](https://github.com/eliottcassidy2000/each-problem/commit/0756364da4a7c37d8fae42c74d36fe3d45f2b9ae) did not track the logarithmic residual. [S6049 matching-only blind arc banks](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) is a distinct Boolean cube whose degree-two support is only wedges, whereas this one retains every pair after boundary pinning. [Littlewood S221 Ferrers diagonal clock](https://github.com/eliottcassidy2000/each-problem/commit/fd62a8133e2db7fe8e64799bffe7cb6e3e27ee24) separates Young area from parallel time; here endpoint conditioning similarly distinguishes named boundary from bulk variance. Neményi S217 unpinned CLT is the direct peer bridge, not claimed as new here.
