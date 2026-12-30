# The cyclic founder's z=1 surface has an explicit native dominant two-parameter point compiler

30 December 2026. Extend [Hardy's rational witness](https://github.com/eliottcassidy2000/each-problem/commit/0be9054940611b7a4610991fdf9f65547609dcbf) on [Gauss's cyclic rank-two founder](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811). The graph section at scalar 128 remains locally empty at 2 and smooth, by the [exact scalar bank](https://github.com/eliottcassidy2000/each-problem/commit/5384b846f774c5d95225a1bf34a28511bef83484). This solution is for the **ambient z=1 surface**, not that genus-one graph or the fully transitive Singer model.

## 1. Direct witness replay

In K=Q(θ), θ³=−θ²+2θ+1, q=3+θ−θ², p(x)=N(x)+Tr(qx)−3. Multiplication matrix determinant gives N, trace is (3,−1,5). Independent exhaustive exact search in [−20,20]^3 found the same ten integral zeros:
```
(-6,0,3), (-6,11,8), (-4,-3,4), (0,-3,3), (0,-1,2),
(0,1,1), (2,13,19), (6,2,-1), (8,18,1), (10,-1,-4).
```
Use P₀=(0,1,1) and Q₀=(0,−1,2). Their gradients in the named basis are respectively (6,5,−4) and (27,5,17). All these coordinates are native Q coordinates, not points over a cubic extension.

## 2. Tangent-section point compiler, valid generally for this norm-plus-trace form

For x₀ a nonzero native root, let v satisfy Tr((x₀#+q)v)=0. By polarization of the cubic norm,
 p(x₀+tv)=t² Tr(x₀ v#)+t³ N(v).
As K is a field, N(v)≠0 for every native nonzero v. Thus the third root is explicit:
 P(v)=x₀−Tr(x₀ v#)/N(v) ·v.
A supplied rational point immediately yields a fixed-degree rational section of the tangent plane, including every other rational point on that section. No auxiliary field or height search is needed. It is nonconstant if x₀≠0: Tr(x₀ v#) is a nondegenerate ternary quadratic (in split coordinates all conjugates of x₀ are nonzero); a two-dimensional linear plane cannot be totally isotropic for that form. The affine surface can have no rational line because every projective rational line meets infinity at a rational point and the infinity equation N(X)=0 has none. Thus the resulting nonconstant tangent-plane cubic is geometrically integral (otherwise a rational component would be a line, or all components conjugate lines would have only finitely many common rational points).

At P₀ choose u=(1,2,4), v=(2,0,3), both tangent. For direction au+bv:
 Tr(P₀(au+bv)#)=7(a+b)(2a+13b),
 N(au+bv)=7(13a³+61a²b+78ab²+29b³).
The numerator has two distinct rational roots: this is a split nodal tangent section. At (a,b)=(1,0), (0,1), (1,1), the projective numerator and denominator are respectively ((−14,63,35),91), ((−182,203,−70),203), ((−630,847,−203),1267). All independently satisfy the homogeneous cubic equation by integer arithmetic. In particular the original point produces an infinite family.

## 3. Two independent tangent directions produce a dominant map

Let P(s) be the above tangent formula at P₀ using direction s(1,2,4)+(2,0,3), and Q(t) be the same formula at Q₀ using direction t(0,17,−5)+(5,−27,0). Both directions lie in the respective tangent planes. Set d=Q(t)−P(s). On the open set where d≠0, the third secant root is
```
R(s,t) = P(s)+d · Tr((P(s)#+q)d)/N(d).
```
Indeed the cubic p(P+rd) has roots 0 and 1, leading term N(d)r³, and coefficient of r equal to Tr((P#+q)d), so the third root has exactly this ratio. All operations are bounded rational field arithmetic with an explicit zero-denominator check.

The map is dominant onto the z=1 surface, proved by one exact marked derivative check. Compute in the dual-number ring F₄₃[ε,δ]/(ε²,εδ,δ²) at s=ε, t=δ. Ordered coefficients (constant,ε,δ) at this point:
```
P = ((8,20,0),(1,8,0),(13,40,0))
Q = ((10,0,39),(31,0,4),(2,0,33))
r = (11,8,9)
R = ((30,31,17),(30,31,13),(21,28,6)).
```
Every denominator is a unit in this replay; p(R)=(0,0,0). The 2×2 derivative minor in the first two coordinates is 31·13−31·17=5 mod43, nonzero. Therefore the characteristic-zero image has dimension two. The surface is geometrically irreducible: its singular locus is finite, since at infinity the three norm-triangle vertices are the only possible singularities, and in the affine part x#=−q with N(q)≠0 has at most two solutions by adjugating. Any reducible projective hypersurface of degree three in P³ has a positive-dimensional intersection of distinct components (or a repeated component), hence a positive-dimensional singular locus. Thus this is an explicit dominant rational map from A²_Q, not only a sequence of isolated found points. The result gives a native point compiler with a Zariski-dense family for this slice. It does **not** bound the first witness on an arbitrary integral cubic.

## 4. Why the new Cardano Prym result is complementary, not an unproved shortcut

[Parmenides's native degree-27 isogeny](https://github.com/eliottcassidy2000/each-problem/commit/f645da4000412428d08f4999ebb5c30510725acb) identifies the smooth graph curve's elliptic Jacobian inside its S₃ closure with the degree-two quotient maps. This is a different object from the two-dimensional ambient norm-plus-trace slice parametrized here. On the assumed native closure W→C of degree 2, the actual zero-cycle index satisfies ind(C)|ind(W)|2 ind(C) by pushforward and pullback, and ind(C)|3 by its plane hyperplane section. Hence C has an E-point iff W has an E-defined zero-cycle of degree prime to 3: push, combine with the degree-3 hyperplane to get a genuine degree-one divisor on the genus-one C, and apply RR. Conversely pull back a point to degree two. This agrees with Ramanujan's native Picard-torsor decomposition; one must not infer that a Jacobian/isogeny computes a point of the torsor. If ind(C)=3, nothing in the ambient tangent-parametrization theorem changes it.

## Archive connections

[Backward-wedge clearance](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c) retains the named closing edge rather than a scalar product; here the derivative pairing and the secant direction are the exact named closing condition. [One-window peel](https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638) distinguishes a known positive seed from a global margin guarantee; our two-parameter compiler starts from two verified roots, it does not create a first root. [Unified tiling spectrum paper](https://github.com/eliottcassidy2000/math/commit/4583146c349a04fc4c4eae5941801ef3a199aadb) distinguishes retaining marked coordinates from scalar H; similarly the tangent formula must retain a full directional vector. The guarded-computation atlas suggests pricing only the genuine denominator test; here it is N(d)≠0, not a heuristic search cutoff.

The real next step is a true transitive founder or a first-point height bound. The ambient slice proves neither the marked Singer case nor the general primitive-recursive decision problem.
