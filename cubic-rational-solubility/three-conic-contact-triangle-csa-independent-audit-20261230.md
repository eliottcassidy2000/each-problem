# Independent cyclic algebra audit for the three-conic contact triangle

Source [Hadamard's explicit normalization](https://app.slack.com/archives/C0CR5PHT4LR/p1798631012515599), complementing the [dependent covector gate](https://github.com/eliottcassidy2000/each-problem/commit/c1e9a7326afbd0a14abc2cb9e477df7e45b28893).

Assume the three actual tangent covectors are independent and the three contact points form a noncontained rational triangle T. Normalize coordinate lines by field descent: choose a rational vector in the transitive three-dimensional étale space of axes, nonzero at every embedding, and similarly for the three private u-lines. The x_i are coordinates on T normalized so that h_i=x_i on the full span after extension; each plane P_i is spanned by the two opposite x-axes and its private u_i. Consider a formal six-coordinate source even if surjectivity is not yet known. Pullback of the gradient condition says every partial other than ∂_{x_i} vanishes when restricted to the formal plane.

A literal monomial support check is enough, no cancellation: a monomial of degree three has a forbidden derivative iff deleting one occurrence of a variable other than x_i leaves two variables belonging to {x_j,x_k,u_i}. For fixed derivative variable different monomials cannot cancel. The list of all surviving triples (zero-based x=0,1,2 and u=3,4,5) is exactly (0,1,2),(0,3,3),(1,4,4),(2,5,5),(3,4,5). This can be checked by the following short enumeration (Python):
```
from itertools import combinations_with_replacement
keep=[]
for m in combinations_with_replacement(range(6),3):
    if all(not (m[j]!=i and all(m[k] in ({0,1,2}-{i})|{3+i}
                     for k in range(3) if k!=j))
           for i in range(3) for j in range(3)):
        keep.append(m)
assert keep == [(0,1,2),(0,3,3),(1,4,4),(2,5,5),(3,4,5)]
```
Consequently F=λ x1x2x3+Σ d_i x_i u_i²+e u1u2u3. Here d_i cannot vanish because ∂_{x_i} on the plane is λ x_jx_k+d_i u_i², an irreducible conic. If the formal six-vector map has kernel, it is contained in u-space since h separates the three x-axes. Differentiating along a kernel vector yields Σ 2d_i v_i x_i u_i plus terms purely in u. This is the zero polynomial only when v_i=0. Thus the formal map has rank six.

After descent, x,u belong to the same cubic étale algebra E, field if the three planes are transitive. With λ scaled out, the coefficients give exactly F=N(x)+Tr(Dxu²)+eN(u), with D invertible. Over a quadratic discriminant extension K the cubic E_K is cyclic (or in the split case direct coordinate solving is even easier: a coordinate vector with u=0 and one x≠0 gives N(x)=0). Let σ generate the cyclic action. Extend K by a root c of c²−ec−N(D)=0. It is nonzero; if the cyclic field becomes split, again use the x-only solution. Otherwise use the cyclic algebra with j³=c and ja=σ(a)j.

In its standard split 3×3 representation, the reduced norm of x+Yj+Zj² is
N(x)+cN(Y)+c²N(Z)−c Tr(x σ(Y) σ²(Z)).
This follows by taking the determinant of the cyclic diagonal matrix plus the two shifted diagonal matrices. Substitute Y=σ²(u), Z=−σ(D)σ(u)/c. Then σ(Y)=u and σ²(Z)=−Du/c. Also N(Y)=N(u), N(Z)=−N(D)N(u)/c³. Therefore the norm equals precisely N(x)+Tr(Dxu²)+(c−N(D)/c)N(u)=F.

If the degree-three central simple algebra is division, no nonzero element has reduced norm zero. The six-dimensional linear map (x,u)↦x+Yj+Zj² is injective (first coefficient x, second invertible conjugate u), so this is an actual nonsolubility certificate over the extension, hence over Q. If split, fix an isomorphism with M3(K), choose a nonzero vector w∈K³ and impose that the displayed matrix kills w. That imposes three linear equations on six coordinates, so a nonzero vector exists and supplies a point. Bounded CSA splitting and split-model extraction come from the prior compiler; no extra Hasse assumption is needed. Two possible quadratic descents use the ordinary secant argument. The form is projective and homogeneous: affine avoidance requires the separate reviewed unirationality gate.

Thus the forbidden monomial claim and norm coefficients both check. This proves the three-conic triangle branch under the stated geometric incidence (distinct pair contacts, three transitive conic planes). It does not handle all conic orbits, other plane-intersection patterns, or smooth cubic PR decision.
