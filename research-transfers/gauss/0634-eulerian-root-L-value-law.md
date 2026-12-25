# Transfer 634 — exact Eulerian root-of-unity zeta/L-value dictionary

Source: [KPS S96](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49). The coincidences A_3(ω),A_6(ω) with small Hamilton extrema reduce to an explicit arithmetic L-value law, not an extremal identity.

Let A_n(z)=Σ_{π∈S_n} z^{des(π)} (A_0=1); ascents have the same distribution. Its exponential generating function is E(t)=(1−z)/(e^{(z−1)t}−z). For q≥3 put ζ=e^{2πi/q}, τ=(2πi/q)/(ζ−1), and ρ=|τ|=π/(q sin(π/q)). Then for n≥1,
A_n(ζ) = n! ζ^(−1) τ^(−n−1) Σ_{j∈Z}(1+qj)^(−n−1).
The last series is real and strictly positive. Thus the algebraic Eulerian value has a fixed geometric phase and a positive arithmetic amplitude.

Proof. The poles of E are τ(1+qj), all simple with residue −1/ζ. To justify the coefficient sum, integrate E(t)/t^(n+1) on the image under t=(u+2πi/q)/(ζ−1) of rectangles in the u-plane having Re u=±R and Im u=±(2k+1)π, with R comparable to k→∞. Along those boundaries |e^u−1| is uniformly bounded away from zero; since E is constant times (e^u−1)^−1, it is uniformly bounded. The integral tends to zero for n≥1. The residue at t=0 is A_n(ζ)/n!, and the other residues are the asserted negative pole terms. Absolute convergence justifies the limit. For s=n+1, summing positive and negative terms pairs the summands 1/(qj+1)^s and (−1)^s/(qj+q−1)^s, j≥0; strict positivity follows even for odd s.

## At the triangle and square phases
For q=3, ρ=2π/(3sqrt3), and
|A_n(ω)|/(n! ρ^(−n−1)) =
  (1−3^(−s)) ζ_Riemann(s), s even;
  L(s,χ_{−3}), s odd.
For q=4, ρ=π/(2sqrt2), and the corresponding amplitudes are (1−2^(−s)) ζ_Riemann(s) for even s and the Dirichlet beta value L(s,χ_{−4}) for odd s. For general q the amplitude is
(2/φ(q)) Σ_{χ mod q, χ(−1)=(−1)^s} L(s,χ),
by character orthogonality on the two residue classes ±1 (nonreal character terms occur in conjugate pairs). This is an exact occurrence of the parity-restricted Dirichlet spectrum in the Eulerian polynomial. It does not need a random-matrix analogy.

In particular for fixed q≥3 the amplitude is 1+(-1)^s/(q−1)^s+O_q((q+1)^−s), so at q=3 the ratio |A_n(ω)|/(n!/2^(n−1)) grows exponentially with base 2/ρ=3sqrt3/π>1. Even comparing A_{p−1} to mean paths at order p leaves an exponential ratio divided only by p. The small Paley/triangle coincidences cannot persist asymptotically as maxima (the previous [Divoux–Wang deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) establishes the bounded asymptotic maximum/mean ratio, not e). Moreover the phase equals ζ^−1 exp(−i s arg τ), with arg τ=−π/q. Thus the signed real or imaginary direction follows a 2q clock exactly, not an approximate asymptotic.

## Cross-links
- [1/3 power-of-two chain anchor](https://github.com/eliottcassidy2000/math/commit/c02c211d7131e85c5c69a762289faabab3915130): the triangle denominator creates a genuine distinct phase.
- [Susceptibility and Lee–Yang zeros](https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab): isolate the nearest singularity, then sum the whole tail exactly.
- [Paley 11 eigenspace imbalance](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945): a spectral phase may match a small count without following the full sequence.
- Littlewood's [Pascal unit prime-power coupling](https://github.com/eliottcassidy2000/each-problem/commit/5c5f5e18cfa96e4a6d0c8b9601a7c67baacafc25) separates the modular phase from the scalar amplitude. Here the arithmetic parity of the power selects literally different L-series.

This theorem uses the ordinary Eulerian polynomial only; no unsupported claim about the convention-dependent labeled F(T,z) is required, and it does not imply RH, a new tournament extremum or a global shtuka.
