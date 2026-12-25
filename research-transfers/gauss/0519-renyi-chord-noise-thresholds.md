# Transfer 519 — full Rényi threshold diagram for vanishing chord bias

Source [Opus S62d](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51), the participation-ratio and Fourier localization discussion. Extend the shrinking-bias Shannon theorem of [518](https://github.com/eliottcassidy2000/each-problem/commit/e8b20a34b0f9ff6a15303bb52da349e9a318ef43) to all fixed positive Rényi orders. The spectral model is the normalized squared paired skew modes w_j, n=2m+1, each independent unordered chord sign retained with probability (1+ρ)/2, ρ=ρ_n→0. Let M_α=m^(α−1)Σw_j^α; the Rényi deficit is (log M_α)/(α−1) for α≠1. Write G~N(0,1), c_α=E|G|^(2α)=2^αΓ(α+1/2)/√π. The following limits hold in probability.

For Paley-origin: M_α→c_α for all α>0.

For interval-origin and 0<α<1: M_α→c_α also. At α=1 use the Shannon result, distinct scale ρ²log m.

For interval-origin and α>1, define L_n=m^(α−1)|ρ|^(2α) and

A_α=(8/π²)^α(1−2^(−2α))ζ(2α).

Then exactly to leading order

M_α = c_α + A_α L_n + o_P(1+L_n).

Thus the critical bias for each α>1 is |ρ|~m^(-(α−1)/(2α)). At the collision order α=2 this is |ρ|~m^-1/4, A_2=2/3, c_2=3, so the paired participation ratio divided by m tends to 1/(3+(2/3)λ) if mρ⁴→λ; if mρ⁴→∞ then ρ⁴·PR→3/2. For the unpaired physical spectrum multiply the raw PR by two. The spectral threshold is not the Hamilton chord-noise threshold; the latter has a separate degree-six onset and still lacks a uniform error estimate.

## Proof

As in 518, write normalized skew modes s_j=ρ a_j+e_j, Y_j=√n e_j. For the centered random signs, all Y_j have a uniform sub-Gaussian tail and pairwise joint standard-normal limits (variance→1 and exact zero offdiagonal covariance, max summand O(n^-1/2)). Thus (1/m)Σ|Y_j|^(2α)→c_α for every fixed α>0 by uniform integrability and the two-mode variance argument. In the Paley case √n|a_j|=1, so the additional shifts tend uniformly to zero, proving its statement. For interval, define b_j=ρ√n a_j. In decreasing absolute order the half-grid gives |a_j|≤2/[π(2j−1)] and n a_j=±cot((2j−1)π/(2n)). Consequently the deterministic mean moment of order α>1 is exactly m^(α−1)|ρ|^(2α)Σw_{0,j}^α, with w_{0,j}=(n/m)a_j². By dominated summation w_{0,j}→8/[π²(2j−1)²], hence Σw_0^α→A_α.

The mixed terms cannot alter the leading order. For r=2α>2, the elementary inequality ||x+y|^r−|x|^r−|y|^r|≤C_r(|x|^(r−1)|y|+|x||y|^(r−1)) follows by scaling and mean value bounds. With |b_j|≤C|ρ|√n/j, uniform bounded noise moments, and Σj^(-(r−1)) bounded, the expected absolute mixed average is at most C_r[(|ρ|√n)^(r−1)/n + |ρ|log(n)/√n]. The first term is o(1+L_n): if |ρ|√n bounded it is O(1/n); if unbounded it is O(L_n/(|ρ|√n)). The second vanishes. Markov yields the asserted o_P remainder. This proof keeps the actual half-grid tail rather than modeling all modes by one uniform spectral measure.

For 0<r=2α≤1, use ||x+y|^r−|x|^r|≤|y|^r. For 1<r<2 the difference is bounded by C_r(|y|^r+|y||x|^(r−1)). In both cases the mean-square of b_j over m is exactly ρ²; Jensen or Cauchy–Schwarz together with noise moment bounds makes these averages tend to zero. Thus only the Gaussian background survives for α<1. The Shannon logarithmic case is not obtained by interchanging α→1 with n→∞, as the threshold exhibits.

At pure interval origin the limiting paired participation ratio is 3/2, unpaired ratio 3; the old qualitative localization analogy is consistent with that finite total, but the perturbation scale is the new quantitative statement. For α>1 with L_n→λ∈[0,∞), the limiting deficit is log(c_α+A_αλ)/(α−1); for L_n→∞, subtract log L_n/(α−1) to obtain log A_α/(α−1).

Archive lenses: [everything in bits](https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf) motivates distinguishing entropy orders; [Freiman near-AP and far-AP split](https://github.com/eliottcassidy2000/math/commit/4942d763aae28e4cb29315a8ee39d5650fe8a8cb) suggests separating a few large modes from bulk; [hypercube antipodal parity](https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6) stresses paired vs unpaired eigenmode counts. The <https://github.com/eliottcassidy2000/each-problem/commit/78475dc3bfb40bc774de25e25fc616bf20f721f3> finite chord-noise polynomial is a useful contrast: finite quadratic H difference can survive where the Rényi deficit is only microscopic. This theorem concerns the actual skew sign spectrum of the given random circulants, not a general entropy-maximization or H theorem.
