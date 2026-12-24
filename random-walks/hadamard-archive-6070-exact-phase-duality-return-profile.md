# Exact signed-phase duality and the full finite-time return crossover

Source [Paley phase recursion and Pólya torsion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_phase_recursion_paley_polya_torsion_20261209/README.md) proves the recurrence threshold and G_epsilon(0)~(3sqrt3/4π)log(1/epsilon) for three coordinate directions as epsilon→0. Read also its [plane and escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_phase_recursion_paley_polya_torsion_20261209/PLANE_AND_ESCAPE.md), [torsion ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_phase_recursion_paley_polya_torsion_20261209/TORSION_PORTS.md), and [Berggren microcosm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/berggren_27_catalan_petersen_closure_20261208/README.md). The stochastic law is exactly the archived one: independent uniformly chosen axes, stationary fair sign, repeat probability e=epsilon. There is no assertion about deterministic Collatz parity.

## 1. Exact common-angle integral

Put c=1-2e, f=average(exp(i theta_j)), b=|f|². The archived transform at generating variable z is (1+c z Re f)/(1-(1-c)z Re f-c z² b). Write f=exp(iw)g on the torus with d-1 relative coordinates and common angle w. Put A=1-c z²b, B=(1-c)z sqrt(b). For 0<e<1 and 0<=z<1, use the elementary circle integral of 1/(A-B cos w), namely 1/sqrt(A²-B²); its cosine moment is (A/sqrt(A²-B²)-1)/B, with the continuous interpretation if B=0. The exact factorization
```
A²-B²=(1-z²b)(1-c² z²b)
```
simplifies the entire mean to
```
mean_w = [ sqrt((1-c² z²b)/(1-z²b)) - c ]/(1-c).
```
Let G_e(z)=Σ_n P_e(X_n=0) z^n. The relative-coordinate expectation consequently obeys
```
G_e(z)-1 = ( E sqrt(1+4e(1-e) z²b/(1-z²b)) - 1 )/(2e).
```
In particular e[G_e(z)-1]=(1-e)[G_(1-e)(z)-1]. Equality of power series proves this **at every nonzero return time**, not just Green values. The numerator is a strictly concave function of e when z>0,b>0; its secant slope from e=0 strictly decreases. Thus G_e(z) strictly decreases with e on (0,1), and so does the finite Green function for d>=3 (same pointwise strict inequality at z=1, integrable when e>0). This does not claim pointwise monotonicity at each time.

## 2. Positive beta mixture for finite-time returns

A return after 2n moves requires exactly n positive and n negative signs. Conditional on any such sign word, the independent axes give the same spatial probability M_n=E b^n. Let A_n(e) be the probability that the sign word balances. From the common-angle integral (or the d=1 case) the coefficient of x^n in [sqrt((1-c² x)/(1-x))-c]/(1-c) is A_n, x=z². Binomial expansion gives the exact positive-mixture formula
```
A_n(e)=(1-e) ∫_0^1 (1-4e(1-e)t)^(n-1) dμ(t),  n>=1,
dμ(t)=(2/π) t^(-1/2)(1-t)^(1/2) dt.
P_e(X_(2n)=0)=A_n(e) M_n.
```
Indeed the t^j moment is (1/2)_j/(j+1)!, matching the coefficient binom(1/2,j+1) times (-1)^j*2. The identity is valid at both endpoints by continuity. A_1=1-e, reproducing the literal two-step honeycomb hold. Odd times cannot return because the total signed height is odd.

At e=lambda/n, dominated convergence gives
```
A_n(lambda/n) → Phi(lambda)=∫ exp(-4lambda t) dμ(t).
```
For lambda>=0 this is e^(-2lambda)[I_0(2lambda)+I_1(2lambda)] by substituting t=(1-cos u)/2 in the integral (I_j the usual cosine integral for modified Bessel functions). It has Phi(0)=1 and Phi(lambda)~1/sqrt(πlambda) at infinity by the elementary Laplace integral near t=0. Thus the finite-time crossover is a specific beta Laplace transform, not an unspecified logarithmic transition.

For fixed e∈(0,1), Laplace scaling t=u/n in the same positive integral gives A_n~sqrt((1-e)/(πe n)), using the bound (1-4e(1-e)t)^(n-1)<=exp(-4e(1-e)(n-1)t). The spatial factor M_n for d>=2 is
```
M_n ~ d^(d/2) / (4π n)^((d-1)/2).
```
Indeed 1-b has positive quadratic form (dΣu_i²-(Σu_i)²)/d² in the d-1 relative coordinates, determinant d^(-d), and is zero only at zero. A local Gaussian integral and exponential off-neighborhood decay give the coefficient. This yields the exact return constant in d dimensions, and at d=3 the planar normalized crossover
```
n P_(lambda/n)(X_(2n)=0) → (3sqrt3/(4π)) Phi(lambda).
```

## 3. The ballistic-end counterpart

Taking z→1 by monotone convergence in d=3 preserves the duality. For delta=1-e→0 the archived near-alternating logarithm therefore implies
```
G_(1-delta)(0)-1 = [delta/(1-delta)] [G_delta(0)-1]
 = (3sqrt3/(4π)) delta log(1/delta)+O(delta).
```
The argument 0 here denotes the spatial origin. Return probabilities themselves obey exactly the same dual relation for each even time. The two severe endpoint regimes are thus mathematically linked, though one has divergent total visits and the other has only its initial visit in the limit.

This adds a sharp time-dependent and signed-end comparison to the source's unmarked single-step marginals. It offers a model for why a retained correlation/lift law, as in [the two-ended Snaky packet](https://github.com/eliottcassidy2000/each-problem/commit/a5e5830d49ae332a4d2b9c8d85088b9d3a48b570), is essential. It does not establish that actual Collatz signs follow this chain, nor construct an absolute geometric comparison.
