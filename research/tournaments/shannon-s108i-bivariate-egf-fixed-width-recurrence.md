# S108i: correct bivariate generating equation and finite-width recurrence

Source [actual S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6) seeks a bivariate EGF, unsuccessfully tests second-order recurrences, and ends at a zero-based ValueError in insertion. The earlier [maximal-run Mobius compiler](https://github.com/eliottcassidy2000/each-problem/commit/7c367ae11c6c8c513ba877cbdd04d241811247f9) immediately yields an exact fixed-width recurrence for every weight u (not the proposed two-term one).

Let D_n(u) count anti-free permutations weighted by u^(ascending successions), D_0=1. Put
 N=x+(u-1)x^3, D=(1-(u-1)x)(1+x), K=N'D-ND',
 A=N^2 D, B=(D-N)K, C=DK.
G(x)=N/D is the signed cluster series from S108g. If F=sum_n D_n(u)x^n=sum_{j>=0}j!G^j, then
 A F' = B F - C.
Proof: J(w)=sum j!w^j satisfies w^2 J'=(1-w)J-1, hence substitute w=G and clear denominators. A has minimum degree 2 and maximum 8, B has constant 1 and degree <=7, C degree <=6. Therefore for n>=1,
 D_n = sum_{i=2..8} A_i (n-i+1) D_(n-i+1) - sum_{i=1..7} B_i D_(n-i) + C_n,
with negative subscripts set to zero. This gives a constant-7-history linear recurrence over Z[u] with explicit coefficients, O(n) ring operations after precomputing A,B,C. At u=1, G=x/(1+x), and the recurrence simplifies to D_n=(n-1)D_(n-1)+(n-2)D_(n-2) for n>=2. More directly D_n(1)=sum_{j=0..n-1}(-1)^j binom(n-1,j)(n-j)!.

**EGF correction:** E(u,t)=sum D_n(u)t^n/n!. The claimed E(1,t)=e^(-t)/(1-t)^2 is actually its DERIVATIVE: E'(1,t)=e^(-t)/(1-t)^2, E(1,0)=1. Proof by differentiating the inclusion-exclusion sum and summing geometric derivatives. This discrepancy already occurs at t=0 derivative of the claimed formula. For every u the formal EGF is determined by the displayed recurrence, or equivalently by a finite linear differential equation: apply Borel transform to the polynomial ODE, sending x^i F to i-fold integration of E and F' to (t E')'. Differentiate eight times to eliminate all integral operators. (Indeed Borel(F') has coefficient (n+1)D_(n+1)/n!, equal to (t E')'.) Formal initial conditions are D_0 and the recurrence values; the analytic EGF has positive radius for fixed finite u since D_n(u)<=n!max(1,|u|)^n.

This is an explicit all-weight EGF specification, not an unrestricted tournament H range proof. It is compatible with [Ramanujan's second-order bivariate Poisson law](https://app.slack.com/archives/C0CR5PHT4LR/p1798728298014419); that asymptotic is about fixed weights, while the recurrence is exact. Three archive lenses [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033).
