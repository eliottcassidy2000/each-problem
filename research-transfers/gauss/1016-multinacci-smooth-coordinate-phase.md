# Transfer 1016 — a canonical smooth multinacci coordinate and its persistent interpolation phase

Source: [KPS S18q](https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5), the "dimension axis". Define rho_p as the unique root >1 of g_p(x)=x^p−Σ_{j=0}^{p−1}x^j for integer p>=2, and rho_1=1. The archived D is piecewise linear, D(rho_p)=p−1. Its integer knots are algebraic but fractional coordinates need not be transcendental: e.g. D((1+rho_2)/2)=1/2 and that input is algebraic. We can instead derive a natural analytic coordinate directly from the defining equation.

## Smooth coordinate
For 1<x<2 put nu(x)=−log(2−x)/log x. This has nu(rho_p)=p, limits nu(1+)=1 and nu(2−)=infinity, and is strictly increasing. Write t=x−1 in (0,1); then nu=−log(1−t)/log(1+t). This is the quotient of integrals of f(t)=1/(1−t) and g(t)=1/(1+t); f/g=(1+t)/(1−t) strictly increases. Its weighted running average (the quotient of integrals) consequently strictly increases. Thus nu−1 is a canonical analytic coordinate in the sense that (2−x)x^nu=1, not an actual topological dimension.

## Full local inverse expansion
With delta_p=2−rho_p, y=delta_p/2, t_p=2^(−p−1), the defining equation is y=t_p (1−y)^(−p). Its small analytic branch (as t→0) has by formal Lagrange inversion
delta_p = 2 Σ_{k>=1} [binom((p+1)k−2,k−1)/k] t_p^k.
The series converges at t_p: the coefficient bound binom((p+1)k−2,k−1) <= [2e(p+1)]^(k−1) for k>=2 shows convergence for p>=5; alternatively the analytic inversion radius is p^p/(p+1)^(p+1), the critical value of y(1−y)^p, strictly above t_p for all p>=2 because y=1/2 gives t_p and the maximum occurs earlier at y=1/(p+1). Nonnegative coefficients ensure the real small branch extends up to the first positive critical value (or apply the usual Lagrange coefficient ratio). At t_p the small root corresponds to rho_p, not the extraneous root x=1. Therefore uniformly as p→infinity,
delta_p = 2^(−p) + (p/2)4^(−p) + p(3p+1)8^(−p)/8 + O(p³16^(−p)).
The error follows by bounding the remaining geometric series from k=4 with the displayed coefficient bound.

## Exact asymptotic fractional-cell mismatch
On x=rho_p+w(rho_(p+1)−rho_p), 0<=w<=1, the archived D=p−1+w. Using the series, 2−x=2^(−p)[1−w/2+O(p2^(−p))] and log x=log2+O(2^(−p)), uniformly in w. Hence
(nu(x)−1)−(p−1) = −log_2(1−w/2)+O(p2^(−p)).
The difference D−(nu−1) tends uniformly to f(w)=w+log_2(1−w/2). It vanishes at both endpoints, is positive inside, and has unique maximum at w=2−1/log2 with value 2−1/log2−log_2(2log2) (about 0.086). Thus even at arbitrarily high levels the linear and defining-equation coordinates have a persistent phase discrepancy. Their integer boundaries agree exactly, but the fractional interpolation is not canonical. No inference about actual tournament information content or geometric dimension follows.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3221f57f172263f1cc26a0e22a69fd31d9839254 — opus-2026-03-25-S341: TIC v3 — structure-aligned scanning, 100% PNG win rate, 3 new predictors
- https://github.com/eliottcassidy2000/math/commit/4dd01cc27c39a250ff213add088534dcb17fce0f — opus-2026-07-03-S55: covering_lonely_of_dominant_or_compressed (cluster-ID dichotomy, kernel-pure) + honest retraction (MISTAKE-097: S52 deep-well census-invisible WRONG -> census-able at 3/40; compressed-census-able was a weak-adversary artifact per mac-mini HYP-4051); HYP-4054
- https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465 — opus-2026-03-15-S71w: The Equation — e^{iπ}+1=0, Paley modulus²=2, ∂²=0 as mother equation
- The peer's [two-block endpoint gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) similarly separates exact boundary alignment from the internal relative phase.
