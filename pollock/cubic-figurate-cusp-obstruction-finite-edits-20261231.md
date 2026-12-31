# A degree-2 to degree-3 modular cusp obstruction for figurate series

Transfer of [kind-pasteur June 14 S7](https://github.com/eliottcassidy2000/math/blob/d203d49efb4410fe3727f88a1aedbc33b8024a80/07-reflections/bsd-hodge-the-polygonal-ladder-and-what-merges-kps7.md): the distinction between quadratic polygonal and cubic Pollock sums can be made into a literal obstruction to a proposed generating-function bridge to modular forms.

Let q=e^{2πiz} and F_P(q)=Σ_{n≥0}q^{P(n)}. Take either the ordinary cube P(n)=n³, or any cubic P(n)=an³+bn²+cn+d, a>0, integer-valued and nonnegative on n≥0, whose depressed linear coefficient B=c−b²/(3a) is nonzero. For example the tetrahedral P=n(n+1)(n+2)/6 has B=−1/6, and octahedral P=(2n³+n)/3 has B=1/3.

**Theorem.** For any positive integer m, rational u and finite q-polynomials R_1,R_2 with complex coefficients, the function
\[
q^u(F_P(q)+R_1(q))^m+R_2(q)
\]
is not a holomorphic modular form of integral or half-integral weight on any congruence subgroup with a unitary multiplier and holomorphy at the cusps. In particular no fixed number of independent copies of the raw ordinary tetrahedral, octahedral or cube sums can acquire a scalar holomorphic modular transformation merely by finitely editing coefficients and shifting the q-exponent. This is a restriction on this direct construction, not on modular methods for cubic counting generally.

In contrast the triangular series becomes a unary theta series after completion: q^{1/8}Σ_{n≥0}q^{n(n+1)/2}=(1/2)Σ_{n∈Z}q^{(n+1/2)^2/2}, which is a weight-1/2 theta form with the usual theta multiplier on a suitable congruence subgroup.

## 1. The cubic fractional term

Write P(x)=a(x+h)^3+B(x+h)+D, h=b/(3a). For t>0 as t↓0,
\[
F_P(e^{-t})= A t^{-1/3}+C+K t^{1/3}+O(t^{2/3}),
\quad
A=\frac{\Gamma(1/3)}{3a^{1/3}},
\quad C=\frac12-h,
\quad K=-\frac{B\Gamma(2/3)}{3a^{2/3}}.
\]
Translate the integral ∫_0^∞e^{-tP(x)}dx via y=x+h and then v=t^{1/3}y. Extending the lower endpoint to 0 subtracts the signed integral from 0 to h, equal to h+O(t); the scaled integrand is exp(−av³)exp(−Bt^{2/3}v)exp(−tD). Taylor expansion of the second factor gives the stated gamma coefficients; the remainder is bounded by O(t^{4/3}) times an integrable polynomial times exp(−av³+|B|v), hence after multiplying by t^{-1/3} is O(t). The factor exp(−tD) alters the leading term by O(t^{2/3}).

Euler–Maclaurin through the third endpoint derivative contributes f(0)/2=1/2+O(t); f'(0),f'''(0)=O(t). Its remainder is O(∫_0^∞|f^(4)(x)|dx)=O(t), since the scaled derivatives are bounded by integrable polynomial multiples of a cubic exponential uniformly for small t. This proves the expansion also for h<0 (the finite lower segment is harmless).

After adding R_1, the constant is C+R_1(1) but K does not change. If the new constant is nonzero, the first relative correction is t^{1/3}; if it is zero, the first is t^{2/3} since B≠0. Both survive every positive power m, with coefficient multiplied by m after normalizing by A^m.

## 2. The pure cube needs a different obstruction

In the degenerate case of the ordinary cube B=0,h=0, apply Euler–Maclaurin to arbitrarily high order. For f(x)=exp(−tx³), its L-th derivative has integral norm O(t^{(L−1)/3}) by scaling. Endpoint derivatives are zero unless their order is a positive multiple of 3; using ζ(−j)=−B_{j+1}/(j+1) gives the all-order asymptotic expansion
\[
F_{n^3}(e^{-t})\sim A t^{-1/3}+\frac12+
 \sum_{k\ge1}\frac{(-1)^k\zeta(-3k)}{k!}t^k
\qquad(A=\Gamma(1/3)/3).
\]
This is an asymptotic series, not a convergent Taylor series. For odd k, the zeta functional equation at the negative odd integer gives
\[
|\zeta(-3k)|=\frac{2(3k)!\zeta(3k+1)}{(2\pi)^{3k+1}}.
\]
A finite q-polynomial R_1(e^{-t})=Σ_{j=0}^N c_j e^{-jt} has k-th Taylor coefficient bounded by (Σ|c_j|)max(1,N)^k/k!. The factorial in the zeta numerator eventually beats this bound along odd k. Thus no finite edit cancels every analytic correction. The first nonzero analytic correction, say c t^k including k=0, produces a nonzero relative t^{k+1/3} term. A positive integer power keeps it as the first nonintegral relative term.

## 3. Cusp obstruction

If a nonzero holomorphic modular form of weight w is holomorphic at the cusp 0, apply the scaling matrix z↦−1/z, including the multiplier. Its Fourier expansion at that cusp has nonnegative exponents and a positive width. Along z=it/(2π), either its constant term is zero and it decays exponentially up to t^-w, or it is a nonzero constant times t^-w with exponentially small relative error. The candidate above has leading term A^m t^{-m/3}, so w=m/3 and for integral or half-integral weight this implies 3|m. (No weight ambiguity is left by the leading nonzero constant.)

Multiplication by q^u=e^{-ut} is analytic at t=0 with constant one; it may add integer relative powers but preserves the first nonintegral relative coefficient. The second polynomial R_2(e^{-t}), after factoring the leading t^-m/3, contributes only integer powers because m/3 is an integer. Hence it cannot cancel the first nonintegral relative power. This contradicts the cusp expansion and proves the theorem.

This proof does not assert nonmodularity for indefinite signed multisums, nonholomorphic modular completions, higher-rank automorphic objects, arbitrary infinite corrections or arbitrary mixed products. The cusp hypothesis and finite-edit restriction are essential to the stated argument.

## 4. Archive and diagnostic

The genuine [THM-489 code-to-modular discriminant bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-489-eta-discriminant-bridge.md) sends the code discriminant to 16·Δ under its theta substitution. Its quadratic theta input enables exact modularity; one cannot simply substitute a cubic figurate series. The [cube-swap Collatz/Padé note](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/collatz_procgen_20260923_cube_theta.md) separately proves no linear rational-q-difference relation for the cubic positions and leaves its 2-adic irrationality problem open. This new real-cusp obstruction is not an irrationality or Collatz theorem. It makes the missing transformation law precise rather than conflating special values or weights with modularity.

Floating diagnostic: calculate Σ exp(−tP(n)) with tP(n)<45. The normalized residual (F−At^{-1/3}−C)/t^{1/3} at t=10^-3,10^-5,10^-7 was respectively 0.24852519,0.24840574,0.24840021 for tetrahedral (limit +0.24839994), and −0.19665548,−0.19713196,−0.19715409 for octahedral (limit −0.19715516). For the cube, divide instead by t: −0.008333332,−0.008333335,−0.008332677 (limit −1/120; last value suffers subtraction cancellation). These are checks, not proof.

Independent reviewer confirmed the translated integral, Euler–Maclaurin remainder, gamma coefficients, cube factorial obstruction, and pre-/post-power edit cusp argument. This is a scoped modularity obstruction; it neither resolves Pollock's tetrahedral conjecture nor proves BSD/Hodge. No external priority claim.
