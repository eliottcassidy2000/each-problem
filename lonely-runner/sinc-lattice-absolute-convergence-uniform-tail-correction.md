# The LRC sinc-lattice series is absolutely convergent at every fixed support size

Source [kind-pasteur June 14 S2, THM-504](https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b), which explicitly labels its three-support logarithmic-divergence argument heuristic. That proposed divergence is false: a dyadic shell of size T contributes O(1/T) up to logarithms, and the dyadic sum is convergent, not a harmonic sum over every integer T. In fact there is a stronger uniform-in-speed-bank proof from a discrete convolution norm, including quantitative coefficient truncation.

Fix r≥2 positive integer speeds v_1,…,v_r (not necessarily coprime or distinct), and let s(t)=sin(πt/7)/(πt) for t≠0. Define

  A_r(V)=Σ_{t_i≠0, Σ v_i t_i=0} ∏_i |s(t_i)|.

For each v define a nonnegative sequence f_v on Z by f_v(vt)=|s(t)| for t≠0 and zero otherwise. The embedding t↦vt is injective, so for every p>1,

  ||f_v||_p ≤ (2 ζ(p))^(1/p)/π,

independent of the speed v. The relation sum is exactly the value at 0 of the r-fold convolution of those sequences. The generalized discrete Young inequality gives an ℓ∞ bound whenever Σ_i 1/p_i=r−1. Taking p_i=r/(r−1) gives

  A_r(V) ≤ π^(−r) [2 ζ(r/(r−1))]^(r−1) <∞.

One can apply Young first to finitely supported nonnegative sequences, then pass to the nonnegative monotone limit; no prior convergence assumption is made. This proves absolute convergence for EVERY fixed support size, uniformly over the integer speeds, including the three-term and high-compressibility banks singled out in THM-504.

## Uniform coefficient-box tail

Let T≥e². To bound relations with at least one |t_i|>T, union over the r marked coordinates. In the ith factor choose p=log T≥2 and truncate the sequence. Its norm is at most

  (2/(p−1))^(1/p) T^(−1+1/p)/π ≤ C/T.

For the remaining r−1 factors take p'=(r−1)/(r−1−1/p), so 1/p+(r−1)/p'=r−1. The bound ζ(p')≤1+1/(p'−1)=p(r−1) yields

  ||f_v||_(p') ≤ [2p(r−1)]^(1/p')/π.

Apply Young again and sum the r coordinate bounds:

  Σ_{Σ v_i t_i=0, t_i≠0, max |t_i|>T} ∏|s(t_i)|
      ≤ C_r (log T)^(r−1)/T.

This is an all-height error estimate depending only on the fixed support size, not on the speed ratios or the shortest primitive relation. The log power is an upper bound, not claimed sharp. In fact for a fixed bank a direct dyadic argument also works: the largest physical term v_i t_i requires a comparably large second term, then their product weights pay two powers of scale while only one of those coordinates is free; summing the harmonic weights of the remaining small coordinates gives a convergent dyadic series. The convolution proof avoids dependence on the speed ratios.

## Consequences for the LRC singular-series expansion

For k=14 let g(t)=1_{||t||>1/14}. Its Fourier coefficients are g_hat(0)=6/7 and g_hat(j)=−s(j) for j≠0, ignoring the finitely many boundary values. For a fixed bank V, approximate each g by its Fejér means (bounded between zero and one, converging away from boundaries). The product along t↦(v_1t,…,v_mt) converges almost everywhere and is bounded, so integrating and expanding the finite Fourier sums gives the exact signed relation formula for the safe measure. The absolute bounds proved above dominate every support contribution, allowing passage to the full series. For fixed total m its entire coefficient cutoff error is

  O_m((log T)^(m−1)/T)

uniformly over all positive integer speeds, since there are finitely many support subsets and every size-one nonzero relation is impossible.

Thus the proposed distinction “almost-Sidon is the absolute-convergence boundary, but all support≥3 diverges” cannot be used as the obstruction. The genuine difficulty is that the ABSOLUTE BOUNDS may be too large compared with the leading positive constant (6/7)^m; neither absolute convergence nor uniform truncation yields a positive safe-measure lower bound. Within-level signs may still have strong correlations and cross-level cancellation can remain useful, but neither is required just to define the series.

For example with speeds (1,2,3) the three-term sum is over 2-dimensional physical relation fibers, but the complete absolute mass stays finite by the theorem. Truncation tests at T=13,20,27 showing an increase in absolute mass cannot distinguish eventual convergence from a logarithm.

The same argument works for arbitrary fixed rational clearance or any Fourier coefficients bounded C/(1+|t|) off zero; no use of prime-counting, a character-sum estimate, or the Lonely Runner conjecture itself. Structural links: [the exact conductor-boundary count](https://github.com/eliottcassidy2000/each-problem/commit/9ac54e38893081fabe77a25dc422f80d12157091), [fixed-fiber-ledger](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fixed-fiber-ledger), and [named residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision). This removes a false analytic obstruction but does not prove strict LRC14 or an unrestricted positive infimum.
