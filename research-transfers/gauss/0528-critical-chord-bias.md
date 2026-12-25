# Transfer 528 — critical chord bias in the circulant spectral determinant

Source [Opus S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3): the archived peaked-versus-flat comparison asks for a theoretical amplification law and a random-matrix connection. We separate an actual Hamilton asymptotic from a much finer spectral-statistic experiment.

From the previously transferred [Divoux–Wang asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6), the interval tournament's H/(n!/2^(n−1)) tends to C=cosh(1)/cos(1). Stirling and Binet now give
\[
H/(n F_n)\sim 2\sqrt{10\pi}\, C n^{-1/2}(n/(2e\varphi))^n.
\]
This explains the unbounded logarithmic growth rate, without a causal Fibonacci amplification claim.

## Theorem (shrinking bias and critical exponent)

Let n=2m+1. Select independent chord signs ε_a with E ε_a=ρ_n σ_a, where σ is the interval founder's fixed sign vector and ρ_n=c n^(−5/12) with fixed real c. Ignore finitely many n for which |ρ_n|>1. Let s_j be the signed imaginary skew eigenvalues divided by n, one per conjugate pair, and define
\[
D_n=\prod_{j=1}^m(1+s_j^2)/(1-s_j^2).
\]
Then
\[
n^{5/2}(\log D_n-1+1/n-5/n^2)
\Rightarrow N(2c^6/45,1360).
\]
For a Paley founder at admissible prime orders the same experiment has limit N(0,1360). Thus the interval bias is visible at this critical scale in the determinant, whereas the flat founder's bias is still invisible. This is not a theorem on Hamilton-path fluctuations: the known leading H approximation has no error estimate at this scale.

### Proof

Use the normalized orthogonal sine matrix U from [524](https://github.com/eliottcassidy2000/each-problem/commit/adcdec4d9b63955368b06a35cf1b4bc0b3d4e84f). Set X_a=(ε_a−ρσ_a)/sqrt(1−ρ²), Y=UX, and a=Uσ/sqrt(n). Then s_j=ρ a_j+sqrt(1−ρ²)Y_j/sqrt(n). The X_a are independent, centered, variance one, uniformly bounded for large n. All their moments are uniformly bounded. Parseval gives Σs_j²=m/n<1/2 exactly.

First extend the fixed-degree Hermite CLT of 524 to these triangular arrays. The Gaussian diagonal estimate there is unchanged. For the squarefree kernels, the influence of any label is O_d(1/n): fixing that label, a resonant signed d-tuple has O_d(n^(d−2)) possible remaining distinct indices, each with squared coefficient O_d(n^(1−d)). This uses the finite-modulus congruence count as in 524, and holds at composite n. The quantitative homogeneous-sum invariance theorem of [Nourdin–Peccati–Reinert (2010)](https://doi.org/10.1214/10-AOP531) therefore transfers the Gaussian joint CLT; its constants are uniform here because the fixed-degree input moments are uniformly bounded. This is an application of that theorem, not a new universality principle.

For clarity the non-squarefree remainder also vanishes in this biased ensemble. On each two-point input, He_l(X)=A_l+B_l X, with coefficients bounded and smooth in ρ near zero; He_1=X, He_2=B_2 X with B_2=O(ρ), A_2=0, and odd l have A_l=O(ρ). For a fixed multiplicity pattern, let r be active labels (the X factors), s hidden labels (constant factors), and t active labels of multiplicity ≥2. Every hidden label has multiplicity ≥3. For any active set the hidden sum has at most O_d(n^s) assignments; the scaled coefficient is O_d(n^((1−d)/2)). Orthogonality of products of independent centered unit-variance X bounds the squared norm by O_d(n^(1+r+2s−d))≤O_d(n^(1−s−t)), since d≥r+3s+t. A repeated nonzero term has s+t≥1. If s+t=1, only the borderline choices of one hidden multiplicity 3 or one active multiplicity 2 can have exponent zero, and both carry an O(ρ) coefficient. All other patterns vanish by the negative exponent. The finitely many patterns thus contribute o_L²(1).

Degree 2, by orthogonality, equals sqrt(n)/m Σ B_2(a)X_a=O_P(ρ), and hence vanishes in the limit. For degrees 4 and 6 the exact Hermite decomposition now yields sqrt(n)(m^(-1)ΣY_j^6−15)⇒N(0,12240), where 12240=2·6!+225·2·4!. In addition every fixed absolute moment of Y_j is uniformly bounded by the bounded-input subGaussian moment estimate.

Expand
\[
\log D_n=1-1/n+(2/3)\sum s_j^6+O(\sum s_j^{10}),
\]
with an absolute remainder constant, since max s_j²≤1/2. For the interval founder, the absolute eigenvalues are the cotangent grid |a_j|=(1/n)cot(π(2j−1)/(2n)), after reordering. Consequently Σ|a_j|=O(log n), Σ|a_j|^r=O_r(1) for r>1, and Σa_j^6→(2/π)^6 Σ_(odd k≥1)k^(-6)=1/15 (dominated convergence and ζ(6)=π^6/945). For every mixed binomial term indexed by 1≤r≤5,
\[
E|\rho^r n^{-(6-r)/2}\sum a_j^rY_j^{6-r}|
\le C_r |\rho|^r n^{-(6-r)/2}\sum |a_j|^r=o(n^{-5/2}).
\]
Indeed the exponent is −3+r/12≤−31/12; the logarithm for r=1 is harmless. The tenth-power remainder is O_P(n^(-4)+ρ^10)=o_P(n^(-5/2)), by the same moment bound and Σ|a_j|^10=O(1).

The pure noise contribution is (2/3)(1−ρ²)^3 m/n³ times the empirical sixth moment. Its center 5/n² differs by o(n^(-5/2)) because sqrt(n)ρ²→0. Its scaled fluctuation has variance 12240/9=1360. The pure signal contributes scaled mean (2/3)c^6/15=2c^6/45. This proves the interval case.

For Paley, |a_j|=1/sqrt(n), so the sixth-moment expansion uses Y_j+ρτ_j/sqrt(1−ρ²), τ_j=±1. All terms of order ≥2 in ρ vanish on the sqrt(n)-scaled empirical average since sqrt(n)ρ²→0. For the linear term write f=m^(-1)Στ_jY_j^5. Its mean is O(ρ/sqrt(n)): the only nonzero fifth-moment partitions of centered independent inputs are 5 and 3+2, and E X^3,E X^5=O(ρ); |U|=O(1/sqrt(n)). Also Var f=O(1/m) by Efron–Stein. Indeed Σ_a (∂_a f)^2=25/m² ΣY_j^8 by orthogonality. A coordinate replacement changes X by a bounded amount; the second-order Taylor remainder has L² norm O(1/m) for each coordinate by Σ_j U_ja²=1 and the uniform moment bound along the replacement segment. Summing squared coordinate differences gives O(1/m). Hence sqrt(n)ρ f=o_P(1). The tenth moment is O_P(n^(-4)) using the flat founder. This proves the shift-zero case.

The result concerns a prescribed shrinking bias and a concrete spectral statistic. The sixth-order onset comes from the exact Parseval cancellation of the quadratic term in log D; it is unrelated to a Wigner edge fluctuation. The variance does not arise from replacing transformed Rademacher bits by independent Gaussians without deleting the fixed degree-two mode.

Three archive lenses: [cyclotomic one-shot versus resultant](https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f) distinguishes a tunable scalar from a genuine detection threshold; [two-block Helly audit](https://github.com/eliottcassidy2000/math/commit/98f3394e7cb3c6a9231502693e3fe56372f1b693) suggests keeping separate signal and noise constraints; [sieve/coarse/decorrelation](https://github.com/eliottcassidy2000/math/commit/90e46cf07cd2a804fdeea5a7a49fc228ca6e7f86) is the corresponding warning against assuming independent phases. The peer's [named theta difference](https://github.com/eliottcassidy2000/each-problem/commit/533c9c6174bac6c67765147269fd327942d6661d) is precisely the information that a spectral determinant cannot read, even at finite n. The next problem is whether a comparable shrinking-bias crossover can be observed for a physical Hamilton statistic with an appropriate non-spectral error bound.
