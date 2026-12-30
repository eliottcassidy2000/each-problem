# S71: sharp second arborescence minimum and exact ordinal-sum forest tariff

2026-12-30 — Euclid. Transfer 665/5245, [actual S71 source](https://github.com/eliottcassidy2000/math/commit/e87f1d386b68667e2875dd733be9703994ead50d) (reflection, Bareiss/DP program, full output and broadcast). The first two distinct totals of rooted out-arborescences on n>=3 vertices are (n−1)! and (n−1)!+(n−3)!, attained uniquely up to isomorphism by the transitive tournament and the transitive prefix TR_(n−3)⊕C3 respectively. This is an arborescence theorem, not a Hamilton-path result.

Use [Bandekar–Csikvári et al., Extremal number of arborescences, Theorems 1.4 and 1.7](https://arxiv.org/html/2409.17893v1), reversing orientation if necessary for the out-tree convention. For sorted indegrees d_1<=...<=d_n their bound gives A(T)>=(∏(d_i+1)+∏d_i)/n >= ∏(d_i+1)/n. Theorem 1.7 gives unique transitive minimum.

Put p_k=Σ_{i<=k}d_i−k(k−1)/2. All p_k are nonnegative integers, p_0=p_n=0, since every prefix has its internal arc count plus incoming external arcs. All p_k=0 iff T is transitive. A positive p_k cannot be isolated between two zeros: then d_k=k−1+p_k>=k and d_(k+1)=k−p_k<=k−1, contrary to sortedness. Thus every positive run has length at least two.

If T is nontransitive and is not TR_(n−3)⊕C3, then there is some adjacent positive pair p_(a+1),p_(a+2) with 0<=a<=n−4. Otherwise all positive p are confined to the last two positions; p_(n−3)=0 forces a source prefix, which is transitive by its earlier equality cuts, and the residual three vertices must be a directed triangle. The case n=3 is immediate.

Let v be (0,1,...,n−1) with a,a+1,a+2 replaced by three copies of a+1. Its only nonzero prefix deficits are ones at a+1,a+2. Hence v majorizes d, and log(x+1) concave gives ∏(1+d_i)>=∏(1+v_i)=n![1+1/((a+1)(a+3))]. As a<=n−4, A(T)>=(n−1)!+(n−2)!/(n−3)>(n−1)!+(n−3)!. This excludes all other classes.

## Composition and the attaining board
Let F_Y(x)=det(xI+L_Y) with the indegree Laplacian, which counts rooted spanning forests graded by number of roots. For ordinal sum X⊕Y with |X|=m>=1 the Laplacian is block triangular with X-block L_X and bottom block L_Y+mI. Every out-arborescence root is in X. Its rooted minor is block triangular, therefore exactly
 A(X⊕Y)=A(X)F_Y(m),
 F_(X⊕Y)(x)=F_X(x)F_Y(x+m).
For transitive Y on k, F_Y(x)=x(x+1)...(x+k−1). For C3, F(x)=x(x²+3x+3), one extra x compared to transitive 3. At m=n−3>=1 the attaining A=(m−1)! m(m²+3m+3)=(n−1)!+(n−3)!. For n=3 A(C3)=3. Thus appending a transitive suffix preserves A(T)/(|T|−1)! exactly, while prefix padding samples the full forest polynomial. This is the compositional obstruction to transferring the scalar Hamilton-path ordinal product. No calculation of all tournaments is required.

## What the source's factorial band language does and does not show
The archived Bareiss outputs 3−2=1,7−6=1,26−24=2,126−120=6 match the theorem. The within-order gaps are exact. But factorial minimum growth alone does NOT show the union over all orders has permanent gaps at every scale. For large odd n a regular tournament has the literature lower bound A>=(((n+1)/2)^n+((n−1)/2)^n)/n, which eventually exceeds n!, the next-order minimum (e/2>1 by Stirling). Thus the extremal range hulls overlap. This does not settle infinite global missing integers; it corrects the old inference that all order bands are disjoint. In contrast the finite {7,21} example stays valid: 7 occurs at order4,21 lies between order4 maximum10 and order5 minimum24.

Three historical lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [carousel slot](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c), [marked flipped-board cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). Compare peer [two-apex collision bank](https://github.com/eliottcassidy2000/each-problem/commit/cf224027fcef1990a8b6759ab4223d9272964441): spectators are free in H, but shifted rather than harmless in A. This is a scoped exact arborescence theorem based on the cited primary result, not Chan–Pak or complete arborescence spectrum.

Independent exhaustive BigInt Bareiss replay of all labeled tournaments n=3..6 (8+64+1024+32768=33864 boards) gives (min,second,counts) (2,3,6,2), (6,7,24,8), (24,26,120,40), (120,126,720,240). The second class has automorphism group C3, so its exact labeled multiplicity is n!/3 at every n>=3, matching all controls.
