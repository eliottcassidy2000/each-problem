# S141: the missing Laplace sector estimate has exact Gevrey order d−1

Actual source [mac-mini S141, THM-1610](https://github.com/eliottcassidy2000/math/blob/80984c0c742a78b3ea272f08a9a7ac58153e3bad/01-canon/theorems/THM-1610-the-tnc-coefficient-ladder-and-why-it-breaks-at-non-multiples.md), section E. It correctly flags the missing uniform remainder estimate. The complete TNC constant-term implication itself is classical: [Duistermaat–van der Kallen, 1998](https://webspace.science.uu.nl/~kalle101/powers.pdf), Theorems 2 and 3. With R(0)=1, Lambda=u^(-M)R has a negative exponent, so vanishing of all powers' constant terms forces deg R<M. The special coefficient-ladder mechanism of the source is distinct from this already known conclusion.

## The sector and uniform remainder

Let p be a degree d>=1 complex polynomial with leading coefficient a, and q a fixed polynomial (q=1 is the source). For d>=2 consider the analytic branch
    F(t)=int_{0}^{infinity} q(v) exp(t p(v)-v) dv
initially for Re(ta)<0. Let theta be a lifted choice of arg(ta), centered at pi. On the ray v=r exp(i phi), |phi|<pi/2, the strict condition cos(theta+d phi)<0 allows absolute convergence. Choose the negative half-plane interval
    pi/2 < theta+d phi < 3pi/2.
As phi varies, the union of allowed theta is ((1-d)pi/2,(3+d)pi/2), of opening (d+1)pi on the universal cover. The integral glues on overlaps because the intermediate ray angles stay in the same strict negative leading interval; the connecting large arcs tend to zero, and the integrand is entire in v. This does NOT assert a single-valued function on the punctured plane.

Fix a closed proper subsector of that lifted interval. Cover it by finitely many ray neighborhoods with cos phi>=c>0 and cos(theta+d phi)<=-eta<0. For |t|<=1, on each ray Re(t p(v))<=B|t| for a common finite B: the normalized real part is at most -eta|a| r^d plus a fixed lower-degree bound. Also |p(v)|<=C(1+r)^d, |q(v)|<=Cq(1+r)^E with E=deg q. Taylor's integral remainder for exp gives
    |exp(z)-sum_{j<m} z^j/j!| <= |z|^m exp(max(0,Re z))/m!.
Consequently the analytic remainder satisfies
    |F(t)-sum_{j<m} L(q p^j)t^j/j!|
    <= K C^m |t|^m/m! * int_0^infinity exp(-cr)(1+r)^(dm+E) dr
    <= K' A^m |t|^m (dm+E)!/m!
    <= K'' B'^m (m!)^(d-1)|t|^m .
Here L(v^j)=j!, the coefficients on every rotated ray agree with those on the positive real ray by rotating the polynomial times exp(-v) integral, and the last bound follows from (dm)!/(m!)^d<=d^(dm) (multinomial theorem) and absorbing the fixed E extra factors into an exponential in m. Constants depend on p,q and the closed subsector, not on m or t. The crucial factorial division by m! means that the Gevrey order in t is **d−1**, not d. For d=1 this is ordinary analytic convergence near zero.

For nonzero q, this order is sharp: [S135 repeated-root sampling](https://github.com/eliottcassidy2000/each-problem/commit/05fa9a33b8779e755feb4709b3d4bbd096250b94) proves
    L(qp^m)/(b a^m (dm+E)!) -> exp(-mu) !=0,
where b is the leading coefficient of q and mu the mean root of p. Stirling's formula then rules out every smaller Gevrey order. This is an analytic remainder estimate, not merely a coefficient-growth bound.

## Ramified Watson coordinate and caution

For d>=2 the variable t=s^(d−1), on the corresponding lifted branch, turns the remainder bound into Gevrey-1: (m!)^(d−1)<=((d−1)m)!. Intermediate truncation indices are controlled by the same bound after changing the constants. The opening in s is (d+1)pi/(d−1)>pi; hence this is the correct variable and angular budget for the classical Watson uniqueness criterion on a proper subsector of opening >pi. The source compared an angular sector and a coefficient bound in different normalizations.

This verifies the missing analytic estimate. The additional inference in the source from holomorphic moments (or a locally constant holomorphic Laplace transform) to the full pushforward measure being a point mass is not a general theorem: uniform measure on a nonzero centered complex circle has all its positive holomorphic moments zero. The one-variable factorial result already follows directly from S135, without that inference or any use of Watson. No new solution to genuinely two-sided GMC(2), no general factorial conjecture in multiple variables, and no claim of first proof.

Historical connections: [opposite-charge leading edge](https://github.com/eliottcassidy2000/each-problem/commit/246259db7421985aa04563195b51bb5ca6373e1e), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The atlas's exact-versus-rounded split is here the difference between coefficient arithmetic and analytic uniformity across actual contour sectors.
