# Terminal-orbit cube bounds survive disconnected masks at a logarithm-squared energy cost

2026-12-25. Actual next reading: [Plasma uniformity.tex L201–400](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/uniformity.tex#L201-L400), at pinned 356812b5. Theorem cube_given_date, strengthened complex grid cube_band_power, proof using shifts + multiplication by 3 + Fejér multiplier and upper/sharp lower square/3-cube rates; start real polynomial phase corollary. This extends our [earlier dyadic-cell multicut lemma](https://github.com/eliottcassidy2000/each-problem/commit/e8c995299d4951e572319b2ce1b4baa86f3d8d8a) in two ways: use the actual Fourier bands (no assumed Haar cell energy), and exploit total energy after restriction to improve log^4 to log^2 for the terminal observable.

Let f=g∘T^k on the finite grid order M=2^(k+r), |g|≤1, mean zero, g factors through 2^r. Let J be union of at most K disjoint intervals in the numerical grid order on the normalized circle. Let p_s=max(4,2^(s−1)). Under Plasma T2 and its proved/claimed cube lemmas,
   ||1_J f||_{U^s} ≤ C_s (1+ln K)^(2/p_s) k^(−1/(2p_s)), s≥2.
In particular all fixed-order cube norms go to zero if ln K=o(k^(1/4)). This is conditional on the pinned source pair theorem, not a statement about a mask representing individual first-hit membership; the team has established strong lower bounds on such representations. Restriction may destroy mean zero, but the band estimate includes the zero frequency.

Proof: Q_i,Q_j source orthogonal Fourier-band projections. The masked operator satisfies for all i,j
  ||Q_j 1_J Q_i||_{2→2} ≤ C min(1, √K 2^{−|i−j|/2}).
For i<j use the source shift t≈2^(−j) (1/M in final grid band) whose phase difference is bounded below on output band j. For v=Q_i u, Parseval yields ||v(·+t)−v||₂²≪2^{2(i−j)}||v||₂². The indicator difference is supported on ≤2K t measure (union of endpoint strips), and ||v||∞²≤O(2^i)||v||₂² by Cauchy on its Fourier coefficients. Thus the product shift has squared norm O((2^{2(i−j)}+K2^{i−j})||v||₂²), giving the claimed estimate. Contraction also always holds. For i>j use adjointness, since Q_i,Q_j and real indicator are self-adjoint; it is exactly the same operator norm as for interchanged i,j. This avoids needing a separate high-to-low cancellation argument. The i=j bound is immediate.

The kernel a_d=min(1,√K 2^{−|d|/2}) has ℓ1 norm O(1+ln K). Hence for F=1_J f,
 max_j ||Q_j F||₂ ≤C(1+ln K) max_i ||Q_i f||₂.
By the source cube_band_size, max_i ||Q_i f||₂² ≪ k^(−1/2) for the centered terminal mark. Also Σ_j||Q_j F||₂²=||F||₂²≤1. Therefore Σ_j||Q_jF||₂⁴≤C(1+ln K)² k^(−1/2), the log-square rather than fourth-power bound. Apply the source's complex cube_band_power to |F|≤1 and take the p_s-th root. Uniformity over positions means masks can depend on f; no additional probability independence. The constants are independent of M,r,K. For fixed K this reproduces the source rate k^(−η_s), η_s=1/max(8,2^s).

This does not give better rates for the unmasked terminal mark or control physical first-hit interval complexity. For general f with only a bound on Σ band-energy² (not max band energy), our prior log^4 theorem remains the appropriate conclusion. The improvement uses the actual terminal observable max-band law plus total-energy contraction. Next read source L401.
