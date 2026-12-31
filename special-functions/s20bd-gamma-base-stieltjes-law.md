# S20bd: Gamma-base Stieltjes correction, unique minimum, and fractional carrier

Source [actual S20bd script, output and broadcast](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The numerical asymptotic run overflows; the analytic normalization has an exact positive integral.

For real b>0, let G(b)=Gamma(1/b)^b and
F(b)=log(G(b)/b^b)+gamma.
The classical Euler product for Gamma(1+z), with z=1/b, gives
[
F(b)=\sum_{n\ge1}\left[1/n-b\log(1+1/(bn))\right]
=\sum_{n\ge1}\int_0^{1/n}\frac{t}{b+t}\,dt
=\int_0^1\frac{t\lfloor 1/t\rfloor}{b+t}\,dt.
]
The sum/integral switch is justified by nonnegativity and all sums converge since each summand <=1/(2bn^2). Thus F is strictly completely monotone: (-1)^j F^(j)(b)=j! integral_0^1 t floor(1/t)/(b+t)^(j+1) dt >0. The differentiation is dominated locally in b>0. The normalized G(b)/b^b decreases strictly to exp(-gamma), not to 1. More precisely, expanding 1/(b+t) with a signed finite geometric remainder gives for every b>0 a signed alternating asymptotic truncation
F(b)=sum_{j=1}^m (-1)^(j-1) zeta(j+1)/((j+1)b^j)+R_m,
0<(-1)^m R_m< zeta(m+2)/((m+2)b^(m+1)).
This follows by integrating t^(j) floor(1/t), which equals zeta(j+1)/(j+1). The bound is valid even when the infinite series does not converge.

The unique positive global minimizer of G is the reciprocal of the unique zero x in (1,2) of x psi(x)-log Gamma(x). This function has derivative x psi'(x)>0, at x=1 it is -gamma, and at x=2 it is 2(1-gamma)>0. Since (log Gamma(x)/x)' has its sign, and x=1/b is decreasing, G has only that one minimum. Numerical location in source is not a transcendence assertion.

For the source's fractional base b>1 set a=1/b in (0,1). If T~Beta(a,1-a), then E[T^k]=(a)_k/k!. This gives a literal exchangeable binary experiment (conditional on T independent Bernoulli draws, common success rate T). It yields a noninteger parameter without fractional outcomes. For b<1 the coefficients at k=1 exceed 1, so cannot themselves be probabilities. No assertion about ternary score returns (the archived S20bc actually disproves that identification) or a geometric proof of tournament results follows. Reflection and polygon chord relations concern Gamma itself, not arbitrary b-ary tournaments.
