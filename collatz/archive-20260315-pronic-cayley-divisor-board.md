# An exact divisor board for closed Cayley composition

Source: [S116b2](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94).

The positive integer equation c=ab/(a+b+1) is equivalent to (a−c)(b−c)=c(c+1), with a,b>c. Thus for fixed c, unordered solutions are in bijection with divisor pairs of c(c+1). Since c²<c(c+1)<(c+1)², no diagonal pair occurs and the count is exactly τ(c)τ(c+1)/2. The two endpoints can be read from just one marked divisor. For fixed a instead, put t=a+b+1: integrality is equivalent to t|a(a+1), since ab≡−a(a+1) mod t. The outputs are b=t−a−1 and c=a−a(a+1)/t; keep t>a+1. This second chart enumerates every occurrence of the same input without searching over b.

The balanced family comes from the factor pair (c,c+1), namely (a,b)=(2c,2c+1). The extreme family comes from (1,c(c+1)), namely (c+1,c(c+2)). These two families coincide only for c=1. They are the two opposite ends of the sorted-divisor geometry, not distinct topological components of a freely generated composition law. Composition on the Cayley values is always associative; the graph of intermediate *integer* labels may lack one of the two bracketings. For instance weights at labels (2,3,8) give 3/2·4/3·9/8=9/4, with one intermediate label integral (1) and the other equal to 2. To see a nonintegral intermediate, take labels (2,3,7), for which the intermediate labels are 1 and 21/11..

This is the Ferrers split of two coprime neighboring factors with a genuine composition equation. Its divisor coordinates, not only the total product, make the output and its next gluing constraints exact.
