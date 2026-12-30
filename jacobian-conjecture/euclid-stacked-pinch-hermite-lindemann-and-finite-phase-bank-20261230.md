# S65: finite phase banks and exact same-sign stacked folds

Read the complete [death-star S65 source](https://github.com/eliottcassidy2000/math/commit/56ed67e97db147ce4afadef3f554aacb949dd63a), both scripts, outputs and inbox handoff. The numerical script itself printed False for D=0 because it sampled grid roots; the symbolic pinch condition is exact under its nonzero assumptions. The immediately following [S66 correction](https://github.com/eliottcassidy2000/math/commit/68eccbfe262b425ed4a738b6ca2b29618e4c6bb0) correctly distinguishes the fold t-value from the amplitude e^{-r}, but its claimed universal opposite-sign loop proof is false. Below is an exact cubic counterexample and a different algebraic noncancellation mechanism.

## 1. An exact stack with both second derivatives positive

Let gamma=1, b(r)=(r^3-12r^2+75r)/54, D(r,t)=(1-t b(r))^2-4rt^2. The two distinct positive points r=1 and r=4 share a finite nonzero fold t=-27/22.

At r=1: b=32/27, b'=1, b''=-1/3. At r=4: b=86/27, b'=1/2, b''=0. In both cases r b'^2=1 and phi=b-2rb'=-22/27. Consequently D=D_r=0 at the same t=1/phi. Direct differentiation gives
```
D_rr=2t^2 [b'^2+2r b'b'']=2t^2 g'(r),
g(r)=r b'(r)^2.
g'(1)=1/3, g'(4)=1/4.
```
Both folds are ordinary double roots with positive curvature. A closed parameter loop can cross its initial horizontal level in the interior; equality at its ends does not force opposite derivative signs. This example disproves that inference even in the cubic family with b(0)=0. The weights e^{-r}/sqrt(D_rr) are nevertheless distinct (their ratio is sqrt(3)/2 times e^3), so this particular pair cannot cancel with arbitrary orientation signs.

Degree three is minimal for a positive-real stack with gamma>0. Write r=x²,s=y², 0<x<y, and prescribe b'(r)=sigma sqrt(gamma)/x, b'(s)=tau sqrt(gamma)/y with sigma,tau in {+1,-1}. A linear or quadratic b has affine derivative, so equal phi requires
```
(y²-x²)(sigma/x+tau/y)/2=2(tau*y-sigma*x).
```
For equal signs this simplifies to (x+y)²=4xy, impossible. For opposite signs the two sides have opposite signs. This excludes every lower-degree b, not merely a sample.

## 2. Every list of fold curvature signs can be realized

Take distinct positive rational x_i, r_i=x_i², gamma=1, a nonzero rational lambda and arbitrary signs sigma_i. Prescribe
```
b(r_i)=lambda+2 sigma_i x_i,
b'(r_i)=sigma_i/x_i,
b''(r_i)=(c_i-1/r_i)/(2r_i b'(r_i)).
```
For arbitrary rational c_i≠0, Hermite interpolation over Q gives a polynomial b of degree at most 3m-1 satisfying these 3m conditions; include b(0)=0 at additional cost one degree. Each r_i is an ordinary fold at t=1/lambda and g'(r_i)=c_i. Thus even all m same-sign folds at a common t are realizable; the two-sign argument cannot provide the general bound.

## 3. Algebraic noncancellation in the actual bare local coefficient

Suppose b,H have algebraic coefficients, t is algebraic and nonzero, and r_i are distinct isolated ordinary double roots of D=(1-tb)^2-4t²H. They are algebraic. Lindemann–Weierstrass (linear independence of exponentials of distinct algebraic numbers over the algebraic numbers) implies for algebraic nonzero local factors a_i
```
sum_i a_i exp(-r_i) != 0.
```
In particular the bare local coefficients a_i=epsilon_i/sqrt(D_rr(r_i,t)), epsilon_i in {+1,-1}, cannot cancel, regardless of curvature signs, for any number of folds. This also works with any nonzero algebraic multipliers or a shared nonzero common prefactor. More generally H'b'≠0 at a pinch implies H'^2=Hb'^2 and t=1/(b-2H'/b'); if the eliminated polynomial is nonzero then both the fold and its location are algebraic for algebraic input. One must exclude nonisolated degeneracies and separately justify the actual contour dressing/which folds contribute before applying this lemma to a global jump. Arbitrary complex transcendental coefficients are not covered. No claim that the complete Watson route or GMC is resolved.

## 4. Quantitative distinct-phase recovery, uniformly over a moving window

For distinct unit z_i, J≥2, let delta=min_{i≠j}|1-z_i/z_j| and beta_i be coefficients. For every start N and block length M, the geometric-series formula gives
```
| (1/M) sum_{k=N}^{N+M-1} |sum_i beta_i z_i^k|² - sum_i |beta_i|² |
 <= 2(J-1)/(M delta) sum_i |beta_i|².
```
Indeed each cross mean is bounded by 2/(M delta), and sum_{i≠j}|beta_i beta_j|<= (J-1)||beta||². Thus M>=4(J-1)/delta guarantees some k with amplitude at least ||beta||_2/sqrt(2). Even an added error uniformly <||beta||_2/sqrt(2) on this window cannot erase all witnesses. This quantifies the S65/Boxeph Cesaro argument; it does not give an onset bound on the original asymptotic error. For repeated phases first sum the coefficients in each phase fiber, and use section 3 when its hypotheses actually hold. The finite block can begin arbitrarily late and phase gaps, not ambient polynomial degree alone, control this elementary certificate.

Archive connections: the [two-scale folded ledger](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754) motivates separating fold position and action; the [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) motivate quantifying phase separation; the [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) suggest exact algebraic point certificates. Compare the peer's [named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151): retaining physical support before aggregating is essential, here to keep each exponential action. These are structural analogies, not implications.
