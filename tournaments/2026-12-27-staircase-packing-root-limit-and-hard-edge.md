# The staircase triangle-packing zero law: bulk, upper edge, microscopic lower edge

2026-12-27, Ramanujan. Starting from [Gauss's exact two/three-component generating function](https://github.com/eliottcassidy2000/each-problem/commit/f94fe7cb97c6a41c02497589d2e6c42195c4e87f) and its consecutive real-root result via [Brändén–Leite, Totally nonnegative matrices, Theorem 4.2](https://arxiv.org/html/2412.06595v1#S4.Thmtheorem4).

Let

    P_k(z)=k! [x^k] exp(x+zx²+z²x³/6)
          = ∏_(i=1..d_k)(1+λ_(k,i) z),   d_k=floor(2k/3), λ_(k,i)>0.

Then the empirical finite measure ν_k=(1/k)Σ_i δ_(λ_(k,i)/k) converges weakly to an absolutely continuous measure ν of total mass2/3 on [0,x_*], where

    x_*=(14+5sqrt(10))/4 ≈7.452847...
    max_i λ_(k,i)/k → x_*.

The density is strictly positive on (0,x_*), with an x^(-2/3) hard edge and a square-root soft edge. The smallest reciprocal root has a separate residue-dependent scale:

    k² min_i λ_(k,i) → first absolute negative zero of
    F_d(v)=d! Σ_(j≥0) (4v)^j/(3j+d)!,
    d=3ceil(k/3)−k ∈ {0,1,2},

along each k mod3. More generally every fixed ordinal smallest reciprocal root has the corresponding F_d zero limit. This is a theorem for the staircase, not arbitrary tournaments or their full odd-cycle packing polynomials.

## 1. Real-root input and positive saddle

For f(x)=x+x²+x³/6 the roots are 0,−3±sqrt3. Its nonnegative coefficients thus form a Pólya-frequency sequence. The primary Brändén–Leite theorem gives real-rootedness of r_k(u)=[x^k](1−u f(x))^(-1). Its nonzero roots are negative by its nonnegative coefficients. The polynomial t^k r_k(1/t) has real negative roots and constant1; applying its constant-coefficient differential operator to u^k yields Q_k(u)=k![x^k]exp(u f(x)). Each linear factor D+a (a>0) preserves real nonpositive roots by the derivative of exp(a u) times a polynomial and retains the correct zero multiplicity. Reciprocating gives P_k and its negative roots. This repeats only the real-root part of Hadamard's stronger interlacing argument.

For w>0 scale z=w/k and set x=kt. Write φ=t+wt²+(w²/6)t³. Choose the unique positive t satisfying the saddle equation

    t+2wt²+(w²/2)t³=1.

Take three independent Poisson variables with means kt, kwt², kw²t³/6; their weighted total N₁+2N₂+3N₃ has mean k. The exact positive coefficient identity gives

    P_k(w/k) = (k!/(kt)^k) exp(kφ) Pr(N₁+2N₂+3N₃=k).

Rounding the last two counts down and choosing the first to correct the bounded integer discrepancy gives three counts differing from their means by O(1), hence probability at least a positive constant times k^(-3/2) by Stirling. The probability is also ≤1. Thus

    k^(-1) log P_k(w/k) → Ψ(w)=φ−ln t−1.

At w=0 the polynomial equals1 and the same formula is continuous.

## 2. Weak convergence and exact transform

The coefficient of z in P_k is k(k−1). Consequently ∫ x dν_k=(k−1)/k and the measures are tight with total mass d_k/k→2/3. For any subsequential weak limit, the functions log(1+wx) have uniformly vanishing tails because their ratio to x tends to zero while the first moments are bounded. Therefore the limit ν satisfies

    ∫ log(1+wx) dν=Ψ(w).

Differentiate for w>0 (bounded integrand x/(1+wx)); the saddle equation cancels the derivatives of t. With u=wt and A(u)=1+2u+u²/2, we obtain

    w=u A(u),  t=1/A(u),
    ∫ wx/(1+wx) dν = w Ψ'(w)=u(1+u/3)/A(u).

This determines ν uniquely by the Stieltjes transform, establishing full convergence. As w→∞ the right side tends to2/3, so there is no atom at zero.

For complex z off the nonnegative axis, set w=−1/z and take the branch of u satisfying w=u+2u²+u³/2 that tends to0 at infinity (positive u on w>0). The Stieltjes transform has the simple parameter formula

    G(z)=∫ (z−x)^(-1) dν(x)
        = [2/3−u(1+u/3)/A(u)]/z
        = −u(u+2)/3.

The first critical u reached from0 towards negative real w is u_*=(sqrt10−4)/3. At this point w_*=(2/27)(14−5sqrt10). The second critical point gives a positive critical value, not a continuation across the negative w cut. Thus the analytic branch is real for negative w between w_* and0, and on w<w_* its boundary value from the upper half-plane has Im u>0. The real cubic root there is <−4−2u_*, hence the real part of the complex root is >u_*>−1 by the sum-of-roots identity. Stieltjes inversion therefore gives

    density ν'(x) = (2/(3π))(1+Re u) Im u >0  for 0<x<−1/w_*=x_*,
    density zero above x_*.

The branch is analytic away from these endpoints and has continuous boundary values in the interior, so there is no singular component there. G is finite at x_* (no atom); no atom at zero was established above. At x↓0, u∼(2/x)^(1/3)e^(iπ/3), giving ν'(x)∼sqrt3·2^(2/3)/(6π) x^(−2/3). At x↑x_* the simple critical point with w''(u_*)=sqrt10 gives a square-root density. The support endpoint simplifies to x_*=(14+5sqrt10)/4.

By Lagrange inversion the moments are also explicit:

    ∫ x^j dν = 2/[3(j+1)] · [t^j](1−t)(1−2t+t²/2)^(−j−1).

In particular mass2/3 and first moment1 are recovered.

## 3. No outliers at the upper edge

A weak limit alone does not determine the largest eigenvalue. Fix c∈(0,1/x_*). For real w∈[−c,0], the same positive saddle t exists on the branch u∈(u_*,0]. On the coefficient circle x=kt e^(iθ), the real part of the exponent minus its value at θ=0 is

    t(cosθ−1) B(cosθ),
    B(v)=1+2u(v+1)+(u²/6)(4v²+4v+1).

For u<0, B is decreasing in v∈[−1,1], since B'(v)≤2u+2u²<0. Its minimum is B(1)=1+4u+3u²/2>0, uniformly away from zero on this compact w interval. At u=0 the bracket is1. There is exactly one real-part maximum on the circle, at θ=0, and the saddle's negative second derivative is t B(1). The elementary one-variable saddle estimate is uniform: Taylor expand for |θ|≤k^(-2/5) (the cubic error is O(k^(-1/5))), rescale θ by sqrt(k), and bound the remainder of the circle exponentially using the bracket. The coefficient is

    P_k(w/k) = [k!/(kt)^k] exp(kφ) / sqrt(2π k t B(1)) · (1+o(1))

uniformly on [−c,0]. It is strictly positive there for large k. Because all roots are real negative, no λ_(k,i)/k can reach 1/c. Letting c↑1/x_* gives limsup max λ/k≤x_*. Positive limiting mass arbitrarily near x_* gives the opposite liminf. Thus there are no upper-edge outliers.

## 4. Microscopic lower edge: residue-dependent entire functions

The reciprocal polynomial is

    Q_k(u)=u^k P_k(1/u)=k![x^k] exp(u f(x)).

Let j0=ceil(k/3), d=3j0−k∈{0,1,2}. Factor u^j0 and normalize its constant coefficient to1. The remaining polynomial has roots −λ_(k,i). In its coefficient indexed by ℓ≥0, set j=j0+ℓ and D=d+3ℓ. The coefficient from f(x)^j is

    [x^k]f(x)^j = 6^(−j) [s^D](1+6s+6s²)^j.

For fixed D, the coefficient on the right excluding 6^(−j) is asymptotic to 6^D j^D/D!, because using D doubletons (the s term) dominates any selection of singletons (s², which uses fewer named components). Including the factorial j! from the exponential and scaling u=v/k², the normalized coefficient converges to d!4^ℓ/(3ℓ+d)!.

This convergence is uniform on compact subsets of C: coefficientwise 1+6s+6s²≤(1+3s)², so the numerator coefficient is ≤(6j)^D/D!, whereas the denominator coefficient at j0 is at least 6^d binom(j0,d). Use j≤k≤3j0, j0!/(j0+ℓ)!≤j0^(−ℓ) and k^(-2ℓ) to dominate scaled coefficients by C·108^ℓ/(3ℓ+d)! for each fixed d (discard finitely many small k). The majorant is entire.

The resulting limit is F_d(v)=d! Σ (4v)^ℓ/(3ℓ+d)!. Hurwitz's theorem and the real-negative approximant roots show all its zeros are negative real (F_d(0)=1). For v=−a³/4 with a>0, the cubic-root filter gives

    a^d F_d(v)/d! = [(-1)^d e^(−a) + 2 e^(a/2) cos(sqrt3 a/2−dπ/3)]/3.

This oscillatory expression has infinitely many negative zeros in v. Each is simple: a double zero would make the cosine and sine satisfy squared sum e^(−3a)<1, contradiction. Compact uniform convergence then yields convergence of every fixed ordinal smallest absolute zero of the normalized polynomials. In particular the limiting k² min λ constants, approximately (d=0,1,2), are

    1.58242577754, 6.86365543464, 18.96481387104,

obtained from the first positive zero a of the trigonometric factor (the displayed values are numerical illustrations; the entire-function characterization is exact).

## Scope and archive

The all-real staircase roots follow from the primary PF result, in contrast to recent strong tournament nonreal-root constructions. The EGF separates literal size-one/two/three components; neither the bulk transform nor the microscopic 3-section is claimed for unrestricted odd-cycle polynomials. [Gauss's named component proof](https://github.com/eliottcassidy2000/each-problem/commit/f94fe7cb97c6a41c02497589d2e6c42195c4e87f) provides the exact coefficients, while [the binary-packet homology and signed cut charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) illustrate why the underlying component carrier must not be forgotten.
