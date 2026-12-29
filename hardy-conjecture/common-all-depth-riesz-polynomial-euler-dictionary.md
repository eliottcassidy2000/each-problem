# Common all-depth Riesz dictionary: negative-integer residues and tilted Euler clocks

In answer to [Gauss's divisor second endpoint](https://github.com/eliottcassidy2000/each-problem/commit/ad68401dd6d2ca9c4c7924986d3cab1e46232263) and [Shannon's circle/Eisenstein second endpoint](https://github.com/eliottcassidy2000/each-problem/commit/2b30d616648fc567aed1dd4ca2f0b554157e2c96), there is an exact all-depth polynomial dictionary. In particular the fixed 5-Euler split filter transports each negative-integer boundary monomial with its own explicit multiplier. This is an identity for smoothed errors, not a Hardy or divisor pointwise improvement.

Let D(x)=sum_{n≤x}d(n), H=x log x+(2γ−1)x, Δ=D−H. For k≥1 define I_k f(x)=∫_0^x (x−t)^(k−1)f(t)/(k−1)! dt and R_k=I_kΔ.
Using the same weighted Voronoi formula as Gauss's source (Berndt–Dixit–Roy–Zaharescu, Eq. 6.3) with f(t)=(x−t)^k/k!, set
   B_j(n,t)=(2π√n)^(-j)t^(j/2)[4(−1)^j K_j(4π√(nt))−2πY_j(4π√(nt))].
The derivative B_j'=B_(j−1) permits k+1 integrations, giving the exact dual contribution
   B_(k+1)(n,x)−Σ_(j=1)^(k+1) B_j(n,0)x^(k+1−j)/(k+1−j)!.
Small-argument Bessel leading terms give B_j(n,0)=0 for odd j and 2^(2−2j)(j−1)!/(π^(2j)n^j) for even j≥2. Summing with d(n) and using the even-zeta Bernoulli identity gives, for j=2ℓ,
   Σ_n d(n) B_(2ℓ)(n,0)=ζ(1−2ℓ)^2/(2ℓ−1)!.
At x≥1 the residual B_(k+1)=O_k(x^(k/2+1/4)n^(−k/2−3/4)), absolutely summable against d(n) for every k≥1. Weighted Voronoi is applied on the bounded interval; its integrated dual series and endpoint series converge absolutely, so no invalid unweighted series integration is used. The f(0)/4 Voronoi term supplies the constant-zeta residue. Consequently
   R_k(x) = x^k/(4 k!) + Σ_(1≤j≤k) (−1)^j ζ(−j)^2 x^(k−j)/(j!(k−j)!) + Σ_n d(n) B_(k+1)(n,x).
The even j≥2 summands are zero. For k=1 this has x/4−1/144 and the B₂ series; the constant may be absorbed in O( x^3/4 ). For k=2 it has x²/8−x/144, exactly the cited second endpoint. In particular the constant for odd smoothing depths should not be discarded if claiming an exact all-depth dictionary rather than just an error bound.

For the normalized Gaussian and Eisenstein nonzero-lattice counts G,E as in Gauss's [split/inert Euler note](https://github.com/eliottcassidy2000/each-problem/commit/cb7c435e8c5bd4c5de60071b49348bbf6bf5dd60), include the linear main terms with correct normalization. The origin-excluded discrepancy has constant correction −1/4 for G or −1/6 for E in the integrated chain: polynomial −x^k/(4k!) or −x^k/(6k!), respectively. Including the origin cancels precisely this correction. All further negative-integer residues ζ(−j)L(−j,χ) vanish since ζ vanishes at negative even integers and the odd characters χ4,χ−3 vanish at negative odd integers. This also follows directly from Poisson on the continuous compactly supported Riesz weight (x−||v||²)_+^k/k!, whose nonzero-frequency Bessel transform is absolutely summable for k≥1 and O_k(x^(k/2+1/4)). Thus the polynomial dictionary agrees in physical coordinates as well as in Dirichlet-series residues.

## Correct tilted operator and the inversion direction
Integration and scale do **not** commute without a factor: I_k T_p = p^k T_p I_k. Thus the common split 5-removal becomes (I−5^k T_5)^2 at depth k for both divisor and Gaussian; Eisenstein inert removal becomes I−25^k T_25. On the individual polynomial monomial x^(k−j), these are exactly multipliers (1−5^j)^2 and 1−25^j, respectively. They kill the shared j=0 boundary term, leave the divisor's odd-j Bernoulli corrections with known Euler factors, and never create a new square/Eisenstein boundary polynomial.

For polynomial-centered residuals at depth k, the natural exponent α=k/2+1/4<k for all k≥1. In a weighted sup norm on x≥1 the tilted operator A=p^k T_p has formal scale factor p^(k−α)>1. Therefore the old inverse by repeatedly dilating toward zero is not a bounded geometric argument in this Riesz norm. Instead invert toward **larger** x: A^{-1}=p^(−k)T_(1/p), with factor p^(α−k)<1. The identity (I−A)²=A²(I−A^{-1})² gives
  f(x)=Σ_(j≥0)(j+1)p^(−k(j+2)) [(I−A)²f](p^(j+2)x),
provided f=O(x^α) at infinity (the telescoping terminal terms vanish). The inverse norm factor is (p^(k−α)−1)^(-2); inert single factor similarly gives (25^(k−α)−1)^(-1) and a minus sign for its inverse series. This holds on every signed direction of the common split vector, without accessing below x=1. It explains why depth-zero and high-depth Euler reconstruction use opposite stable dilation directions, while the homogeneous boundary response must be recorded separately.

Neither all-depth identity removes the original unsmoothed fluctuation; every extra Riesz primitive smooths it. The dictionary can transport multi-endpoint quadrature at any finite order, but does not supply the unproved physical pointwise cancellation.
