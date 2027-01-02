# Transfer 1078/5415 — exact slit-plane Hamilton second-moment EGF and finite-part constants
2027-01-02 UTC. Previous cursor 09073ba8b697396a17a23d1663ae1ef7682e9c22. Manifest 6c686aa7249418d685356f94ec9855da92417b0b index 310 kind-pasteur:2026-03-14:S109b 565beccad284cb3320fd68ff6934aaea7e7f26d1. Read full actual deep_directions.py and deep_directions.out. The table computes the false grand formula at n>=8; its leading EGF pole and log survive but the next singular term changes. Next index 311 S109c 82b14539710bfa3a4f56a4c41bd5786ad82d982c. No submission to OEIS.

Let D_n(2) count anti-succession-free permutations weighted by 2^successions, D_0=1, and F(t)=sum D_n(2)t^n/n!. The corrected even-block formula is
  D_n(2)/n! = 1 + sum_(m+2k=n, k>=1,m>=1) m!/n! * E(m,k),
  E(m,k)=[z^k]((1+z)/(1-z))^m.
**Exact integral and analytic continuation:**
  F(t)=1/(1-t) + 2 int_0^t y sinh((t-y)sqrt((1+y)/(1-y))) / [(1-y)^(3/2)(1+y)^(1/2)] dy.
The quotient is branch independent; at y=-1 use its removable continuation. On the slit plane C excluding [1,infinity), use the straight segment from 0 to t. This gives holomorphic continuation there. Proof: beta integral m!/(m+2k)!=int_0^1 x^m(1-x)^(2k-1) dx/(2k-1)!. The geometric sum over m has coefficient
  sum_(m>=1) E(m,k)y^m = 2y(1+y)^(k-1)/(1-y)^(k+1) for k>=1.
Sum over k via sinh and substitute y=tx. Exchange is justified for real 0<t<1 by nonnegative sums, and identity theorem within disk then gives the complex identity. More directly the integrand is
  2y sum_(j>=0) (t-y)^(2j+1)(1+y)^j/[(2j+1)!(1-y)^(j+2)].
This converges locally uniformly on y!=1, entire in t; segment integration is holomorphic on slit plane. This separates the analytic kernel from the false factorial-level formula.

**Exact finite part at t=1.** Put delta=1-t. Then on the real left side,
 F(t)=1/delta -2 log delta + C0 + C1 delta + (7/3) delta^2 log delta + O(delta^2),
where
 C0=-4+sum_(j>=1) [1/j+B(j,3/2)]/(2j+1)!,
 C1=15/2-sum_(j>=2) [2/(j-1)-1/j+2B(j-1,3/2)]/(2j)!.
Here B is the beta function, rational on these arguments. C0=-3.715735985673547... and C1=7.380259745743542... . Each factorial series has a trivial positive-tail bound since 1/j+B(j,3/2)<=2 and 2/(j-1)-1/j+2B(j-1,3/2)<=4.

Proof: j=0 integral is exactly -2(1+delta)log(delta)-4+4delta, by u=1-y. For j>=1, dominated convergence at t=1 gives
  int_0^1 2y(1-y)^(j-1)(1+y)^j/(2j+1)! dy
   = [1/j+B(j,3/2)]/(2j+1)!,
using s=1-y^2. For j=1 specifically,
  I1(t)= (1/3) int_delta^1 (2-3u+u^2)(1-delta/u)^3 du
       =5/18+2delta log(delta)+(7/2)delta+O(delta^2 |log delta|).
Thus its linear log cancels the j=0 term, precisely matching the absence of an n^-2 coefficient in the Walsh variance. For j>=2 differentiate at 1 by dominated convergence, obtaining derivative
   [2/(j-1)-1/j+2B(j-1,3/2)]/(2j)!,
again s=1-y^2 (now integrand proportional to s^(j-2)(1+sqrt(1-s))^2). The factorial domination permits summation. This proves both constants. For the first remaining singular term, use the previously proved corrected variance expansion in 9f0a68ce37f30c084df1978ad75c44dbb35dec38 (actual note read): coefficients of R(t)=F(t)-1/(1-t)+2log(1-t) satisfy -14/(3n^3)+O(n^-4). Thus R is continuously differentiable on the closed real interval to 1, but R''(t)=(14/3)log(delta)+O(1). Integrate twice with finite endpoint value and slope to get +(7/3)delta^2 log delta+O(delta^2). This explicitly shows the source's unspecified 'convergent series' is NOT analytic at t=1, despite the cancellation at first order.

Numerical controls (not proof): exact integer recurrence from transfer1069 through n=4000, converted to normalized coefficients, and Simpson integral with 200,000 subintervals. For t=.25,.5,.75,.9,.99 the two evaluations agree within 3e-13 shown precision. At t=.99 F=105.5669684602832, finite part=-3.6433719116929. At t=.999 the integral is 1010.107135045412, with finite-part difference from C0 divided by delta 7.360473 (approaching C1); a 4000-term power sum is deliberately insufficient there so not claimed to agree. Factorial-series constants evaluated to 14 terms with small explicit omitted tail.

Atlas: finite Fredholm logarithms (math 58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivate splitting analytic branches from actual coefficients, finite Fourier margin (6d91ee00282b2881fcf5d48d2cd6b17f0238487c) motivates literal analyticity disk control, and moment-tail decomposition (eb365f33823562e249ac53b0e32b43e9775f7301) justifies keeping the corrected n^-3 symptom rather than extrapolating the source's fake higher-shell data. This is separate from the current peer all-rank endpoint law, where a lognormal limit is obtained from a physically matched L2 coupling, not a singularity expansion.
