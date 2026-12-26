# A common-radius price for three and four Poincaré disk boosts

Use the [disk boost normal form](https://github.com/eliottcassidy2000/each-problem/commit/cccbfa44807ea180714a19ae0bca6df8dc190899): B(z)B(w)=B(s)R_g, s=z⊕w and g=(1+z conjugate(w))/(1+conjugate(z)w). For a target rotation gamma≠1 let theta∈(0,pi] be its absolute principal angle. The least common radius over the complex disk is:
```
 three boosts: sqrt(2 cos((pi-theta)/3)-1), if theta<pi;
 four boosts:  sqrt(sin(theta/4)), for every theta≤pi.
```
Thus the half-turn at its shortest length has radius 2^(-1/4), and no three boosts realize it. Over any imaginary quadratic field containing gamma these same values are infima; every strictly larger radius is attainable over that field.

## Three boosts: a closed equilateral triangle

The successive images of zero form a closed geodesic triangle. Each boost transports the frame along the geodesic from its current vertex, and its disk parameter r has hyperbolic length 2 atanh(r) at curvature −1. To see the frame assertion for a single boost, conjugate its direction to the real axis: both the unit tangent to the diameter and its perpendicular are parallel along that diameter and are carried to the corresponding frame by the boost. Compose isometries for the other edges. Gauss–Bonnet therefore makes the absolute angle of the final rotation the area of the triangle, which is strictly less than pi. At fixed perimeter the equilateral triangle maximizes hyperbolic area ([polygonal isoperimetric inequality, Proposition 2.5](https://sites.williams.edu/Morgan/files/2020/08/FinalHoneycomb.pdf#page=3)). Hence the best triangle under side cap 2 atanh(r) has all three sides at that cap. Its angle A satisfies cos A=cosh(L)/(1+cosh(L))=(1+r²)/2 by the hyperbolic cosine rule. Set pi−3A=theta.

For exact field approximation put c=z conjugate(w). The phase constraint says that 1+c lies on the positive real ray of 1+gamma. Choose a positive rational multiplier on that ray close to the equilateral minimizer, then choose a nonzero z in the field close to its minimizing value and put w=conjugate(c/z). The final cancelling boost is −(z⊕w)/gamma. All three boosts approach the complex minimizer while the angle remains exact. Equality over the field is possible iff r² is a rational norm from it: necessity is immediate; for sufficiency choose z of norm r², then choose the equilateral c on the ray. Its real part is −r²(1+r²)/2, which determines the ray multiplier rationally because gamma has rational real part. Hence c and the other boosts lie in the field. For example over Q(sqrt(−7)), r²=1/2 is attained for gamma=(9+5sqrt(−7))/16 with z=(1+sqrt(−7))/4 and c=(−3+sqrt(−7))/8.

## Four boosts: two matched pairs

Group a pure four-boost word into pairs with phases g_1,g_2. Their net translation must cancel, so gamma=g_1 g_2. The circular triangle inequality implies that one phase has absolute angle at least theta/2. The sharp pair product bound therefore gives r²≥sin(theta/4). Over C choose g with angle half that of gamma and take a minimizing pair z,w with equal moduli, c=(g−1)/2. Repeat the same pair rotated by −1/g: its translation becomes −s/g while its phase remains g. The four boosts thus multiply to gamma and attain the bound.

For arbitrary K approximate the first minimizing pair by K coordinates, giving s and g_1 close to their minimizing values. Put g_2=gamma/g_1 exactly. Before adding the final cancelling boost, append B(v/g_1), where s conjugate(v)=c_2 and 1+c_2 is a positive rational multiple of 1+g_2 chosen near its value in the minimizing word. This makes the new phase exactly gamma and keeps the next two boost radii arbitrarily close to the minimizer by continuity. There is no equality for a half-turn over any imaginary quadratic field: equality forces all boost norms to be r²=1/sqrt(2), which is irrational. The complex optimal four-word in that case is the square transport.
