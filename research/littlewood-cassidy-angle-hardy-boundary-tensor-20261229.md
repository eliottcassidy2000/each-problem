# Cassidy angle calibration and exact Hardy boundary tensor

Requested Dec 29 in the conversation corpus thread. The exact archived tournament angular unit is recovered from the corpus, not fitted to the decimal. Let r_n be the archived normalized third binary residual (coprime triple parity plus Jacobi correction), and
```
ρ = 4 exp(−π) Σ_(n odd≥5) r_n π^(n−2)/(n−2)!,
ε_T = 1−ρ,
a_T = arccos(ρ)/ρ,
Θ_T = 2π/a_T.
```
Direct recomputation of the residual triples through n=81 gives ρ≈0.996939139550014, ε_T≈0.003060860449986, Θ_T≈80.038863589 units per complete turn. The published conversation approximation 80.03887 is not a number of degrees; it is the number of tournament angular units in one turn. The literal residual tape must not be conflated with the period-12 Jacobi surrogate: their first discrepancy at n=29 dominates the later factorial tail by the earlier decoder theorem. Neither transcendence of the literal ε_T nor Θ_T is established by the factorial decoder; a rational nonzero multiple of Θ_T would be transcendental iff Θ_T itself is. Do not infer this from decimal matching.

A natural certified transcendental normalization is the peer's ideal-80 Dottie defect
```
κ = 1−u,  u=cos(πu/40),  0<u<1.
```
Then κ≈0.0030638153997654, differing from ε_T by about 2.95495·10⁻⁶. The global contraction is π/40<1. For u algebraic irrational the algebraic relation z+1/z=2u with z=exp(iπu/40)=(-1)^(u/40) contradicts Gelfond–Schneider. If u rational, 2u is a rational algebraic integer because z is a root of unity; impossible for 1/2<u<1. Consequently κ transcendental. This is an ideal 80-unit normalization, not a rational multiple relation with the archived Θ_T. A naming choice must keep these two exact constants distinct. Below κ is used only as a positive small resolution parameter; the proof works for any fixed 0<κ<1, making clear what transcendence does and does not provide.

## Exact Euclidean/hyperbolic cross-domain reduction to a finite Ferrers discrepancy

Let X=R² and write ψ(t)={t}−1/2 with the right-continuous convention, including ψ(integer)=−1/2. Define:
```
circle: N(R)=#{(m,n)∈Z² : m²+n² ≤ R²},
divisor: D(X)=Σ_{ab≤X,a,b≥1}1,
C(R)=N(R)−πR²,
Δ(X)=D(X)−X log X−(2γ−1)X.
```
The classical Hardy conjectures demand C(R)=O_ε(R^{1/2+ε}), equivalently C(√X)=O_ε(X^{1/4+ε}), and Δ(X)=O_ε(X^{1/4+ε}). See Li–Yang [An improvement on Gauss's circle problem and Dirichlet's divisor problem](https://arxiv.org/abs/2308.14859), who state these two quarter-exponent targets explicitly. The related negative-curvature orbit counting problem instead has a conjectural X^{1/2+ε} error on its exponential distance variable, not the same Euclidean exponent; select a specific hyperbolic lattice and spectral main term before claiming a transfer.

Both Euclidean circle and divisor hyperbola admit exact one-dimensional phase reductions:
```
C(R)=−8 Σ_(m=1)^floor(R/√2) ψ(√(R²−m²)) + O(1);
Δ(R²)=−2 Σ_(m=1)^floor(R) ψ(R²/m) + O(1).
```
These O(1) errors are uniform, even for integer boundary points.

Proof for circle (the physical 1/8 wedge): let L=floor(R/√2), f(t)=√(R²−t²). Count origin, axes, diagonals and strict upper octant:
N(R)=1+4floor R+4L+8Σ_(m=1)^L(floor f(m)−m).
Inserting ψ simplifies to 1+4floor R+8Σ f−4L−4L²−8Σψ. The trapezoidal formula Σ f=∫₀ᴸ f+(f(L)−R)/2+O(1) has bounded error because f' monotone and |f'|≤1 throughout this wedge, so the summed variation bound is O(1). At M=R/√2, G(t)=8∫₀ᵗ f−4t² has G(M)=πR² and G'(M)=0; on [L,M], G'' bounded. Hence G(L)=πR²+O(1), f(L)−L=O(1), giving the displayed formula. For small R constants absorb endpoints.

Divisor: let L=floor R, Dirichlet hyperbola D(X)=2Σ_(m=1)^L floor(X/m)−L². Inserting ψ gives 2X H_L−L−L²−2Σψ. The harmonic asymptotic H_L=log L+γ+1/(2L)+O(1/L²), and L=R−δ with 0≤δ<1, yield 2X H_L−L−L²=X log X+(2γ−1)X+O(1) by Taylor: the linear δR terms cancel. This is the matching hyperbolic-region boundary (not the hyperbolic-plane group counting problem).

## Third geometric channel: the triangular/hexagonal lattice

For the lattice with basis angle π/3 let N_hex(R)=#{(m,n)∈Z²:m²+mn+n²≤R²}, main term 2πR²/√3. It has a literal 1/12 wedge. With L=floor(R/√3) and f_h(t)=(√(4R²−3t²)−t)/2, the origin, six axis rays, six diagonal rays and twelve strict wedge copies give
N_hex(R)=1+6floor R+6L+12Σ_(m=1)^L(floor f_h(m)−m).
Therefore
```
N_hex(R)−2πR²/√3 = −12 Σ_(m=1)^floor(R/√3) ψ(f_h(m)) + O(1).
```
Proof: f_h' ranges from −1/2 to −1 on this wedge, giving the same O(1) trapezoid error. At M=R/√3, 12∫₀ᴹ f_h−6M²=2πR²/√3 and its derivative vanishes because f_h(M)=M. Floors change this smooth expression by O(1); all other boundary terms cancel up to O(1). Thus the Euclidean square, Euclidean hexagonal, and divisor hyperbola cases form three literal wedge curves with uniform errors, separate from negative-curvature hyperbolic orbital counting. This third choice respects the user's triangular/hexagonal/square tiling tradition; the peer's χ₃ hyperbola reduction is a complementary arithmetic observer.

## Exact finite tensor criterion at Cassidy resolution

For any of these three lists of phases f_m (square circle, hexagonal circle or divisor) define a rectangular comparison matrix with L rows and M columns
```
B_(m,j) = 1{ j/M ≤ {f_m} },   1≤j≤M.
A_M = Σ_(m,j) [B_(m,j)−(1−j/M)].
```
Every row is an actual Ferrers staircase. It can be read by rational/integer inequalities: for the circle compare squared values after extracting the integer part of f_m; for divisor compare the Euclidean remainder (X mod m) when X integral. No independence of row entries is assumed. The exact row identity is
```
Σ_j [B_(m,j)−(1−j/M)] = M ψ(f_m)+1/2−{M{f_m}}.
```
Therefore | A_M/M − Σ_m ψ(f_m) |≤L/(2M). The circle error is −8 A_M/M+O(R/M+1), the hexagonal error −12 A_M/M+O(R/M+1), and the divisor error −2 A_M/M+O(R/M+1).

For κ above, select j_R=min{j≥0:κ^(−j)≥√R}, and M_R=ceil(κ^(−j_R)). Then √R≤M_R≤√R/κ+1, quantization error O(√R). Consequently all three desired Hardy-scale estimates are each **equivalent** to the finite named tensor bound
```
|A_(M_R)| = O_ε(M_R R^(1/2+ε)).
```
This equivalence fixes the exact discrete/continuous resolution: rotating or smoothing at any fixed macroscopic scale alone cannot prove Hardy. The dyadic/κ-scale refinement must retain a bound uniform in R. We have not established this bound; its content is cancellation across actual staircase rows. A naïve independent-cell approximation is unjustified because each row is monotone and all cells in it share one fractional coordinate. The criterion gives an actual finite marked discrepancy, with quantified loss, combining the prior 1/8 wedge, Young/Ferrers diagram and arithmetic tensor theme.

Three archive roots: [marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md), [Ferrers reciprocity and decimal shtuka](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md), [radius vs all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The [exact factorial residual decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae8a3738f67f69587f04e498c99775600cb6dece) supplies the independent distinction between exact real encoding and a finite-resolution observer. The square-root estimate for the Ferrers aggregate remains the actual analytic obstacle, not a consequence of choosing a transcendental unit.

## Direct geometric near-jump certificate and finite Fourier reduction
The same resolution has a rigorous near-jump interpretation for all three geometric phase lists. Let η=κ R^(−1/2), and let φ be a smooth even nonnegative unit-mass bump supported on [−1,1]; let ψ_η be periodic convolution of ψ with η^(−1)φ(t/η). Away from the η-neighborhood of an integer, ψ is affine of slope1 and the even kernel preserves it exactly. At remaining phases the absolute difference is ≤1.

Circle: if ||√(R²−m²)||≤η, choose integer l nearest the square root. Then |m²+l²−R²|≤(2R+η)η. The number of such m is at most the sum of circle representation counts over O(Rη+1) integer levels. The elementary formula r₂(u)=4Σ_{d|u}χ₄(d) implies r₂≤4d(u)=O_ε(R^{2ε}). Hexagonal: if ||f_h(m)||≤η, choose l nearest f_h(m). The derivative of m²+ml+l² with respect to l is bounded by O(R) on this wedge, hence the same width O(Rη); Eisenstein representation count ≤6d(u) follows from the analogous norm formula (or unique factorization). Divisor: if ||R²/m||≤η then |ml−R²|≤mη≤Rη, and each nearby product level produces at most d(u) pairs. All three near-jump banks therefore have O_ε((Rη+1)R^ε) members, adjusting ε. At the specified η this is O_ε(R^{1/2+ε}), exactly the allowable Hardy magnitude.

The Fourier series of ψ_η has coefficients −φ̂(ηh)/(2π i h), h nonzero, where φ̂ uses e^(−2π i xξ). For any fixed δ>0, truncate |h|≤H=ceil(R^(1/2+δ)). Smoothness gives |φ̂(t)|≪_A(1+|t|)^−A, so omitted harmonics cost ≪_A R(ηH)^−A, which is O(R^(1/2)) choosing A sufficiently large depending on δ. Hence each of the three Hardy-scale conjectures is equivalently the bound
```
| Σ_(0<|h|≤H) [φ̂(ηh)/h] Σ_(m≤L) exp(2π i h f_m) | = O_ε(R^(1/2+ε)).
```
The square-root wedge, Eisenstein wedge and reciprocal hyperbola each have their own literal f_m. This extends the peer's reciprocal-phase smoothing to the direct geometric representation shell, and derives the frequency bank without an independent phase model. The same constant κ controls the Ferrers mesh and the near-jump thickening, but the displayed coupled exponential sum remains the actual unsolved cancellation. A positive fixed ε alone cannot supply the limit for every analytic ε.
