# No limiting ratio is needed for the dependent-center density barrier

[The proportional-center theorem](https://github.com/eliottcassidy2000/math/commit/1f9b61183fa05da16aaa79e6073165705e131287) treats one larger center E(D) and singleton U(D) per smaller center D when their ratios converge. It is possible to remove this regularity entirely, with a slightly different bound: **even three arbitrary charts of this kind cannot cover all integers, and four cannot if U(D)≥D throughout each chart.** This includes wildly oscillatory choices and superlinear larger centers. Independently varying centers (more than one E at a given D within a chart) are not governed by this result.

Put f(t)=(t³−t)/6. The ordered nonnegative chambers use 0≤a<D, 0≤b<E. Ignore the terms Da² and Eb² only for the moment to control potentially large E. On each fixed D, if there is a representation of N≤X then E^3+D^3≤3X+O(X^(1/3)); hence all relevant E,D are O(X^(1/3)), regardless of the functions. Write τ=0 if U is unrestricted and τ=1 if U≥D. Even after maximizing over E at **each** D, the leading lattice-chamber count can be bounded pointwise.

For scaled d>0,e≥d, after dropping any extra singleton cost the chamber area at height 1 is
```
F(d,e)=area{ 0≤a≤d, 0≤b≤e:
            da²+eb² ≤ 1−(d³+e³)/3−τ d³/6 } .
```
Use a=d x, b=e y and swap the order of the y and e bounds. For each fixed d,x, the maximum permissible physical b at E=e is
```
min(e, sqrt([1−(1/3+τ/6+x²)d³−e³/3]_+/e)).
```
The first branch increases in e and the second decreases wherever it is positive. The free maximum is attained at their intersection; if the intersection is below d, the maximum on e≥d is at d. This proves
```
F(d,e) ≤ d ∫₀¹ max_{e≥d} min(e, sqrt([1−(1/3+τ/6+x²)d³−e³/3]_+/e)) dx .
```
Let L=1/3+τ/6+x² and z=d³. The expression inside the integral is d[(3/4)(1−Lz)]^(1/3) for z≤1/(L+4/3), and d^(1/2)[1−(L+1/3)z]^(1/2) above that until cutoff. Integrating this envelope over d gives an explicit one-variable integral. It retains the a-dependent budget rather than replacing every b search by its maximum at a=0.

A direct alternative upper bound is cleaner and gives the stated constants. For fixed d, swap E with the offset coordinates only *after* relaxing the a constraint to a square-root bound; the two-center cubic minimum and the maximizing point then depend on a. Numerically integrate the explicit envelope above using exact outward rounding (see below for the rigorous upper bound).
