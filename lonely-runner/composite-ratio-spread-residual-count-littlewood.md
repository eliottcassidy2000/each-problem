# Exact occupancy count of the parity-matched composite affine residual

Source: [opus S559, HYP-2063](https://github.com/eliottcassidy2000/math/commit/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f). This sharpens the ratio-spread obstruction to a counting theorem; it does not dispose of these tuples by the off-grid test. Let q odd prime, n=2q, m=q−1. Required target sectors {1,...,2q−2}. Consider parity-matched residue vectors v_i≡i mod2, with independent w_i=v_i modq. At the apex i=q require w_q≠0; otherwise the unit-affine grid is automatically obstructed. For other i there are 2m positions and c_i=i modq nonzero.

For s,r units mod2q, all output coordinates even, so only forbidden sector is zero. In F_q write t=r'/s' in F_q^×. At each nonapex row the excluded t is -w_i/c_i, and apex never excludes. Each such ratio can independently take any of q letters, including zero which forbids no allowed t. Thus the grid fails exactly when every one of the m nonzero letters is present. The exact number of residual nonapex assignments is
\[
A_q=\sum_{j=0}^{m}(-1)^j\binom mj(q-j)^{2m}.
\]
If the normalized vector must have at least one zero coordinate, it must be one of the m even-index rows. Inclusion-exclusion subtracts those with zero forbidden in all m marked even rows:
\[
B_q=\sum_{j=0}^{m}(-1)^j\binom mj[(q-j)^{2m}-(q-j)^m(q-1-j)^m].
\]
Multiply by m if varying the nonzero apex residue. The probabilities among arbitrary and normalized nonapex assignments respectively are A_q/q^{2m} and B_q/(q^{2m}-(q(q-1))^m).

For example q=7 gives A=4,115,105,280 and B=2,099,093,760, proportions 0.2973065 and 0.2513206; q=13 gives proportions 0.1010288 and 0.0866019. This is the exact remaining size of the *unit-grid* branch, not the eventual properness status.

**Exponential rarity, including sharp asymptotic.** Let λ>0 be the unique solution λ/(1−e^(−λ))=2 (the mean of a positive-truncated Poisson distribution). Exactly
A_q=(2m)![z^{2m}]e^z(e^z−1)^m.
For m iid positive-truncated Poisson variables of parameter λ, plus one independent ordinary Poisson λ, the coefficient equals e^λ(e^λ−1)^m λ^(−2m) times the point probability that their sum is 2m. The former variables have mean 2, variance σ²=2(λ−1) and lattice span 1; the standard lattice local CLT gives point probability ~1/√(2πmσ²), also after adding the independent Poisson with finite moments (condition on bounded shifts, then control its tail by uniform local CLT). Stirling gives
\[
\frac{A_q}{q^{2m}}\sim \frac{e^{\lambda-2}}{\sqrt{\lambda-1}}
\left(\frac{4(e^\lambda-1)}{e^2\lambda^2}\right)^m.
\]
The base is strictly below 1: independently the missing-letter count X has mean m(1−1/q)^{2m}≥me^(−2). Changing one of 2m iid draws changes X by at most one, so McDiarmid gives P(X=0)≤exp(−me^(−4)). This explicit inequality also shows the exponential rarity without invoking asymptotics.

Archive connections: the parity-matched apex register fixes which CRT row survives; the earlier Hamilton marked occupancy count keeps repeated physical sites distinct; the HYP-2061 named shield separates the zero letter (no forbidden direction) from the m required nonzero directions. This is a literal coverage configuration, not an unrestricted LRC result.

Numerical saddlepoint check (not used): λ≈1.5936242600, exponential base≈0.8359057675 and prefactor≈0.8644849520. At q=19 exact unnormalized proportion≈0.03441915, asymptotic≈0.03432332.
