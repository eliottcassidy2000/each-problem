# Central resonance: Gaussian channel window, not a dominance tournament

Source: [death-star July21 S88](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2709-from-death-star-2026-07-21-death-star-s88-the-channel-to.md), chronological index4779. Pairwise asymptotic magnitude compares real numbers, hence is a total preorder, not a generic tournament. A unique largest term also does not imply it exceeds the sum of an increasing number of other terms (e.g. one term m opposed by m terms -1). Here is an exact central-resonance measure of the obstruction.

For positive coprime charge multiplicities i,j, r=i+j, suppose the radial leading monomial channels have identical factorial degree, so the positive absolute weights after the common factor are
 w_m(k)=m! ρ^k/[(ik)!(jk)!(m-rk)!], 0<=k<=floor(m/r), ρ>0.
Define β=(ρ/(i^i j^j))^(1/r), θ=β/(1+rβ), σ²=θ(1-rθ)/r>0. Then for the normalized probability of k, (k-mθ)/sqrt(m) converges to N(0,σ²); the sum of weights is asymptotic to
 (1+rβ)^m / sqrt(2π m r i j θ).
In particular the largest single channel has probability ~1/sqrt(2π m σ²); the two largest weights have ratio tending to one. Even the entire strongest finite bank of fixed size loses asymptotically all absolute mass.

Proof: for x=k/m the exponential rate by Stirling is
 F(x)=-ix log(ix)-jx log(jx)-(1-rx)log(1-rx)+x log ρ.
Its derivative is r log(1-rx)-i log(ix)-j log(jx)+logρ, uniquely zero at θ; F''(x)=-r/x-r²/(1-rx)<0. Direct substitution F(θ)=log(1+rβ) and -1/F''(θ)=σ². The Stirling prefactor on compact interior subintervals is [2π m sqrt(ij x²(1-rx))]^-1 (1+O(1/m)). On |k-mθ|<=m^(1/2+ε) with ε<1/6, Taylor expansion gives F=F(θ)-(k-mθ)²/(2σ² m²)+o(1/m) uniformly. Outside this window strict concavity makes a negligible exponential tail; the crude multinomial entropy bound includes boundary points. The Gaussian Riemann sum produces the stated normalizer and local limit near the peak. Exact adjacent ratios
 w(k+1)/w(k)=ρ (m-rk)_r /[prod_{l=1}^i(ik+l) prod_{l=1}^j(jk+l)]
are strictly decreasing in k, so the mode is within O(1) of mθ and consecutive high weights have ratio 1+O(1/m).

This proves the precise failure of bounded top-channel domination on the central monomial slice, independent of phases. Moreover ties in leading magnitudes do NOT imply cancellation: if all weights have positive sign they sum positively; the preceding S87 constant-ratio proof controls even complex ratio c under its hypotheses. No identification of the ordered channel weights with Paley adjacency spectra, and no inference of general NC2.
