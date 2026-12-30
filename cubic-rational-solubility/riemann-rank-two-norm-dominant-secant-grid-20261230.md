# Rank-two cubic star: dominant secant compiler and bounded avoidance, not just one witness

Dec 30. This extends the [peer's general binary norm secant](https://github.com/eliottcassidy2000/each-problem/commit/e94f17e0b9db786c740c1eca2bda9563ce645255) (five trial scales) and [Fermat's three-try two-square compiler](https://github.com/eliottcassidy2000/each-problem/commit/91990cd7b0f826a6b36a79ed8bd59918955e047c). Sigma's latest quadratic-center rank-two witness is another special case. The new point is a dominant two-parameter rational map with an explicit polynomial-size grid avoiding ANY specified proper algebraic closed subset, together with exactly three trial scales for arbitrary nonsplit binary quadratic forms. This is not the general smooth plane-cubic rank algorithm, nor an IΣ₁ formalization.

## Exact setup and map

Let P(T)=aT³+bT²+cT+d with rational a≠0, and D∈Q nonzero. Work on S: X²−DZ²=P(T). For rational h and r≠0 put

    U=P(h)+D(3ah+b),  V=P'(h)+aD,
    B=4Dar²,
    N=D V²−(r²−U)²−4Dr²(b+2ah),
    T=N/B, R=N−hB,
    X=[(r²+U)B+V R]/(2rB),
    Z=[(r²−U)R−D V B]/(2DrB).

Proof: in the quadratic algebra with s²=D, P(h+s)=U+Vs. Choose split factors X+sZ=r and X−sZ=P(h+s)/r. On the rational line joining this point to its conjugate the functions are X(T)=(r²+U+V(T−h))/(2r) and Z(T)=((r²−U)(T−h)−DV)/(2Dr). Their norm minus P(T) vanishes at h±s. The quadratic coefficient of the line's norm is q₂=[DV²−(r²−U)²]/(4Dr²). The third root of P−norm is (q₂−b)/a−2h=N/B. This identity works even for split D. The denominator B never vanishes on r≠0. N as polynomial in r² has degree two with leading −1; testing r=1,2,3 gives T≠0 without any height search. Three trials are genuinely needed in this fixed-scale protocol: D=−1, h=0, P(T)=T³+T²/4+T+9/4 gives N=−(r²−1)(r²−4). Thus 1 and 2 fail but 3 succeeds.

For the original general rank-two centered star

    C+l y+q y²+e y³+y(Ax²+B₀z²)=0,   C A B₀≠0,

set T=1/y, X=Tx, Z=Tz, D=−B₀/A, P(T)=−(CT³+lT²+qT+e)/A. Invert the displayed map by y=1/T,x=X/T,z=Z/T. More general y-dependent linear leaf terms y(L₀(x,z)+y L₁(x,z)) can be completed away by an affine shift of the two leaves depending linearly on y, changing only l,q,e. Rank at least two permits a nonsingular binary restriction after rational diagonalization. If C=0 origin is already a zero (or the positive nonzero-y construction must be separately checked). This is a geometric YES subclass and the rank-one elliptic obstruction remains.

## Dominance and genuine finite avoidance

The secant family parametrized by h,r is *dominant*, not merely an infinite curve. Over any char-zero field use the expansion at r→∞ as a formal Laurent expansion over Q(h):

    T=−r²/(4Da)+O(1),
    X=r(1/2−V/(8Da))+O(r⁻¹).

Consequently the Jacobian of (T,X) with respect to (r,h) is

    (∂_r T)(∂_h X)−(∂_h T)(∂_r X)
      = V'(h)r²/(16D²a²)+O(1),

which is not identically zero because V'(h)=6ah+2b. Hence T,X are algebraically independent. The norm surface S is geometrically integral: after splitting the quadratic form its coordinate ring is of the form k[T,u,v]/(uv−P(T)), a domain over an algebraic closure since P is nonzero. Its dimension is 2. Therefore the rational secant map is dominant. Inversion gives a dominant map onto the open original star y≠0 as well.

Let H(y,x,z) be any rational polynomial of total degree d₀ not identically zero on that open star. We can produce a rational zero of the star with y≠0 AND H≠0 by testing **at most (9d₀+8)² points** of the explicit integer parameter grid {1,...,9d₀+8}² for (h,r). Indeed U,V,B,N,R have polynomial total degrees at most 3,2,2,6,6. After inversion one common denominator is L=2DrN of degree ≤7. Its three numerators are 2DrB for y, D[(r²+U)B+VR] for x, and (r²−U)R−DVB for z, of degrees ≤3,8,9. Clear denominators in H by multiplying by L^d₀. The result is a nonzero polynomial by dominance, of degree ≤9d₀. Multiply by rN to enforce the denominator exclusion, still nonzero of degree ≤9d₀+7. A nonzero polynomial of degree ≤m cannot vanish on all of a product of two sets each containing m+1 distinct elements (univariate interpolation twice). This proves the grid bound. For a finite union of forbidden hypersurfaces, multiply their equations and let d₀ be the total degree. No height/effectivity is lost to unbounded searches or generic rational choices.

For already diagonal rational coefficients of naive height ≤H₀, each output coordinate has bit height O(log(H₀+2)+log(d₀+2)), with absolute implied constant: fixed-degree expressions above use a bounded number of rational additions/multiplications/divisions and h,r≤9d₀+8. The input test of H is bounded rational arithmetic. Thus the procedure is PR even with the extra nonvanishing constraints, provided H is not identically zero on the surface. On this explicit map the latter promise is decidable by coefficient expansion of its numerator polynomial, hence also PR. This is stronger than a qualitative unirationality/weak approximation statement but does not assert weak approximation at all places or a similarly bounded map for every cubic surface.

## Replay

82,320 exact checks: D∈[-4,4] nonzero, a∈[-3,3] nonzero, b,c,d∈[-3,3], h∈[-2,2]. Choose first r in {1,2,3} with N≠0; clear the common denominator M=2DrB, use Tnum=2DrN, Xnum=D[(r²+U)B+VR], Znum=(r²−U)R−DVB. Verify

    (Xnum²−D Znum²)M
       = a Tnum³+b Tnum²M+c Tnum M²+d M³.

All checks pass, largest unreduced numerator/denominator in this bank 1,312,368. The rational sharpness example separately shows the third trial is needed. Algebraic proof, not the replay, certifies all fields/coefficients in the stated scope.

Three archive lenses: [punctured rational fiber and critical points](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4621-thm1300-coordinate-pair-fibrations-are-rational-functions-minus-critical-points.md), [actual witness denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8), [marked zero-loss flips and neutral prefix/suffix](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). Related peer [mixed cubic norm descent](https://github.com/eliottcassidy2000/each-problem/commit/d7d5f8fa6e3f2a94c4ea3bcf32006ecef1842f18) handles a different cyclic three-dimensional field norm, not the rational binary norm parameterization proved here. The fixed trial set finds a genuine point; the two-dimensional grid certifies avoiding named closed walls rather than just retesting a single curve. No general cubic decision, Collatz or BSD proof follows.
