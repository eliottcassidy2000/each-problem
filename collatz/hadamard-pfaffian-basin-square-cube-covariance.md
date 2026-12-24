# Pfaffian basin powers: exact covariance of square and cube reads

24 December 2026. Building on [early Pfaffian voids and basin energy](https://github.com/eliottcassidy2000/each-problem/blob/213cedc22502019b5f8088580a3ed91b55838f2f/collatz/collatz-exponent-classes-pfaffian-voids-and-basin-energy.md) and [the exact squared-energy variance](https://github.com/eliottcassidy2000/each-problem/commit/57da30fd526595374452fa118883a25986e1aeb1). All statements are for the limiting partition with the two-interval Pfaffian, not an interchange of the physical Collatz octave limit and growing observation windows.

Let S_p(L)=Σ clipped basin length^p, F(t)=erfc(t/√a). The two-interval law determines an exact finite-window covariance for every p,q>1. In particular
Cov(S₂,S₃)=(3/4)a² L+O(a^(5/2)),
Var(S₃)=(81/(20√π))a^(5/2)L+O(a³).
Together with the known Var(S₂) coefficient 8(3−2√2)a^(3/2)/(3√π), the two-observable covariance has positive determinant and asymptotic correlation 0.97656241899..., independent of a. Thus the cubic read carries a genuinely new fluctuation even in this strongly correlated model.

## General formula
S_p=p(p−1)∫_(x<y) (y−x)^(p−2) 1[one basin covers x,y]dxdy. For four sorted endpoints with gaps u,v,w≥0 and t=u+v+w, set P=F(u+v)F(v+w), Q=F(t)F(v).
The disjoint, crossing, and nested covariance factors are respectively Q−P, F(t)−P, F(t)−Q, by the Pfaffian or union identities. Let W_(p,q)(x,y)=x^(p−2)y^(q−2)+x^(q−2)y^(p−2). Then
Cov(S_p,S_q)=p(p−1)q(q−1)∫(L−t)_+[
 W_(p,q)(u,w)(Q−P)
 +W_(p,q)(u+v,v+w)(F(t)−P)
 +W_(p,q)(t,v)(F(t)−Q)]du dv dw.
All terms are integrable for p,q>1, since near zero each length exponent is greater than −1 and tails have Gaussian bounds. Replacing (L−t)_+ by L−t yields both a bulk coefficient and boundary correction. The displayed O(1) terms at a=1 follow directly; rescaling gives the indicated powers of a.

## The square–cube coefficient
At a=1, write G(v)=∫_v∞F=e^(−v²)/√π−vF(v), H(v)=∫_v∞(t−v)F(t)dt=((1+2v²)/4)F(v)−v e^(−v²)/(2√π).
The coefficient of L becomes
24∫[(t+v)F(t)−tP−vQ]du dv dw.
The first term integrates to 1/8 (integrate simplex at fixed t). The second is 1/(4π), as in the earlier boundary calculation. The third is ∫ vF(v)H(v)dv=3/32−1/(4π). To verify, let A_m=∫v^m F(v)^2dv and B_m=∫v^m e^(−v²)F(v)dv/√π. Integration by parts gives A_m=4 B_(m+1)/(m+1); in particular A₁=1/4−1/(2π), A₃=3/16−1/(2π), B₂=1/8−1/(4π). Hence the third term is A₁/4+A₃/2−B₂/2 as claimed. The π terms cancel; the coefficient is 24/32=3/4.

## Cubic variance coefficient
At a=1 the coefficient divided by 72 is
∫[(uw+2tv)F(t)−(2uw+tv)P+(uw−tv)Q]du dv dw.
The first integral is 3/(20√π) by simplex moments. For the P integral put x=u+v,y=v+w, split x≥y, integrate v≤y, and obtain 3∫ y²F(y)∫_y∞ xF(x)dxdy−(1/3)∫y³F(y)G(y)dy = (13/6) B₃−(14/15)B₅.
For Q, integrate u at fixed t,v, obtaining
∫ F(v)∫_(t≥v) F(t)[t³/6−3t²v/2+3tv²/2−v³/6]dt dv.
Use the elementary Gaussian tail integrations, giving A₀/32+3A₂/8−A₄/8+B₃/8−7B₁/16 = −5B₁/16+5B₃/8−B₅/10. Therefore the combined integral is
3/(20√π)−5B₁/16−37B₃/24+5B₅/6.
Direct integration by parts gives B₁=(1−1/√2)/(2√π), B₃=(1−5/(4√2))/(2√π), B₅=(2−43/(16√2))/(2√π). The irrational √2 terms cancel, leaving 9/(160√π); multiply 72 to get 81/(20√π).

Under the strong mixing of the early limiting partition (the separate coupling argument for basin energy), this covariance identifies the joint Gaussian limit of (S₂,S₃), by the same blocking method on linear combinations with finite fourth moments and Cramér–Wold. The covariance computations themselves need only the two-interval void law. The limiting determinant is a⁴[54(3−2√2)/(5π)−9/16] >0 (approximately .0273241 a⁴).

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [named simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). The coefficient cancellations were independently checked numerically with one-dimensional quadrature. Neither later adjacent basin correlations nor ordinary Collatz are asserted.
