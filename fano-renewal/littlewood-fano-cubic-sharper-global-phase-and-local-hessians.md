# Fano renewal cubic: sharper certified global phase fence and exact local stability

The [archived optimizer proof](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md) establishes a sufficient line-optimal regime B/A>6.47. The corpus's line-profile normalization suggests retaining the three-point and four-point variance budgets separately. This substantially widens the provable global regime.

Let x∈R⁷, sum x_i=0, ||x||=1, S(x)=Σx_i³. Let O be the normalized Walsh transform on the seven nonzero F₂³ addresses, restricted to the zero-sum space. It is an orthogonal involution, and the Fano line-product sum equals (√2/3)S(Ox), as in the archive. Thus F(x)=A S(x)+β S(Ox), β=B√2/3, A,B>0.

**Theorem.** If B/A≥153/50=3.06, the global maximizers are precisely the seven line-boost profiles with F_max=(A+10B/3)/√84. If B/A≤25/17, the global maximizers are precisely the seven point-boost profiles with F_max=(5√2 A+√2 B/3)/√84. Furthermore a line profile is a strict local maximum when B/A>3/2 and not a local maximum when B/A<3/2; a point profile is a strict local maximum when B/A<3 and not a local maximum when B/A>3. Exact borderline local classification and the middle interval's global classification remain open here.

## Exact conditional cubic bounds

A unit zero-sum vector in d coordinates has maximum ordinary skewness (d−2)/√(d(d−1)). Put t=max z_i and choose c=1/(dt) in Σ(t−z_i)(z_i+c)²≥0. This gives S(z)≤t−1/(dt), increasing in t up to √((d−1)/d); the point-boost vector attains it. The scaled result applies at arbitrary norm.

Choose y=Ox, its largest coordinate t, point-boost y* at this coordinate, and x*=Oy*. Let a=<y,y*>=t/√(6/7)>0. If a=1 then y=y*, giving the advertised line. Otherwise write x=a x*+z. Because z is orthogonal to the constants and x*, it has zero sum separately on the three-point line and four-point complement. Write u=||z_line||², v=||z_complement||², so u+v=1−a². On x* the values are 4/√84 and −3/√84, and S(x*)=1/√84. The linear term in z vanishes and the cubic bound gives
`√84 S(x) ≤ a³+12au−9av+√14 u^(3/2)+√28 v^(3/2).`
The right side is convex in u on [0,1−a²], so its maximum occurs at an endpoint, attained independently by a point-boost deviation on that side. Define h(a)=(1+a)√(1−a²). The gain envelope is
`√84 [S(x)−S(x*)]/(1−a) ≤ U(a)=max(11a²+11a−1+√14 h(a), −10a²−10a−1+√28 h(a)).`

For the Walsh coordinate, y=a y*+w, w has zero maximal-coordinate entry and zero sum on the other six, with norm √(1−a²). Therefore
`√42 S(y) ≤ 5a³−3a(1−a²)+4√(7/5)(1−a²)^(3/2).`
Combining with the archive's maximum-coordinate bound gives
`√42 [S(y*)−S(y)]/(1−a) ≥ L(a)=max(6+1/a, 8a²+8a+5−4√(7/5)h(a)).`

## Exact rational fence U(a)<(51/25)L(a)

Split at a_0=1291/2000. The first branch U_1=11a²+11a−1+√14 h is increasing up to a_0: h'(a)=(1−2a)√((1+a)/(1−a)), nonnegative for a≤1/2, and for a∈[1/2,a_0] the negative radical derivative term has magnitude less than 3 while 22a+11≥22. On a≤a_0, L≥6+1/a_0, so it suffices to test U_1(a_0)<(51/25)(6+1/a_0). For a≥a_0, the difference between (51/25) times the second lower envelope and U_1 is strictly increasing: its a²+a coefficient (51/25)·8−11>0 and h decreases for a≥a_0>1/2. So again test at a_0.

Both endpoint inequalities hold by rational upper bounds √14<3742/1000, 4√(7/5)<4733/1000, h(a_0)<1257/1000 (each verified by squaring). These give positive margins greater than 0.0127 and 0.0103 respectively. The other upper branch is at most −1+√28·3√3/4<6 while (51/25)L≥(51/25)·7>14. This proves the strict fence.

Since √84 β/√42=(2/3)B, the bound yields
`√84 [F(x*)−F(x)]/(1−a) ≥ (2B/3)L(a)−A U(a)>0`
when B/A≥153/50. Equality occurs only at a=1. For the point regime apply the same theorem after exchanging x and Ox and coefficients A,β: the new B'/A'=9A/(2B), so the line condition becomes B/A≤25/17. Pulling back under O yields point profiles and the stated value.

## Exact local Hessians

On the unit zero-sum sphere at a stationary point of S, its constrained Hessian is 6 diag(x)−3S(x)I on the tangent space. At line profile x* the tangent splits into line-zero-sum dimension two and complement-zero-sum dimension three. For S(x) its eigenvalues are respectively +21/√84 and −21/√84. For S(Ox) the tangent image is tangent at point profile y*: all tangent vectors have their maximal coordinate zero, so its Hessian is −21/√42 times the identity. Both cubics separately are stationary at the profiles. The line Hessian of F has eigenvalues
`(21A−14B)/√84 (multiplicity 2), (−21A−14B)/√84 (multiplicity 3).`
The sign test yields the exact local threshold 3/2. Exchanging coefficients with O gives the point threshold B/A=3. At threshold the vanishing eigenvalue needs higher-order analysis.

The two profile values cross exactly at B/A=3/√2. Finite numerical exploration at eleven ratios including the crossing, using 150 random projected gradient starts per ratio, returned one of those two profile values in every case:
```json
[{"B":0.5,"best":0.7972339748041418,"line":0.2909571869813232,"point":0.7972339748041416,"x":[-0.154303,-0.154303,-0.154303,-0.154303,0.92582,-0.154303,-0.154303]},{"B":1,"best":0.8229511997978238,"line":0.47280542884465027,"point":0.8229511997978235,"x":[-0.154303,-0.154303,-0.154303,-0.154303,-0.154303,0.92582,-0.154303]},{"B":1.5,"best":0.8486684247915051,"line":0.6546536707079772,"point":0.8486684247915056,"x":[-0.154303,-0.154303,-0.154303,0.92582,-0.154303,-0.154303,-0.154303]},{"B":1.8,"best":0.8640987597876196,"line":0.7637626158259734,"point":0.8640987597877148,"x":[-0.154303,-0.154303,-0.154303,-0.154303,-0.154303,-0.154303,0.92582]},{"B":2,"best":0.8743856497698659,"line":0.8365019125713042,"point":0.8743856497851875,"x":[-0.154301,0.92582,-0.154301,-0.154306,-0.154303,-0.154306,-0.154303]},{"B":2.1213203435596424,"best":0.8806256948667639,"line":0.8806256949284558,"point":0.8806256949284558,"x":[0.436427,-0.327327,-0.327327,-0.327327,-0.327327,0.436439,0.436442]},{"B":2.3,"best":0.9456108576890563,"line":0.9456108576893005,"point":0.8898159847813967,"x":[0.436436,-0.327327,-0.327327,-0.327327,-0.327327,0.436435,0.436436]},{"B":2.6,"best":1.054719802807296,"line":1.0547198028072964,"point":0.905246319777606,"x":[0.436436,-0.327327,-0.327327,-0.327327,-0.327327,0.436436,0.436436]},{"B":3,"best":1.2001983962979592,"line":1.200198396297958,"point":0.9258200997725516,"x":[0.436436,-0.327327,-0.327327,0.436436,0.436436,-0.327327,-0.327327]},{"B":4,"best":1.5638948800246137,"line":1.5638948800246122,"point":0.9772545497599155,"x":[0.436436,-0.327327,-0.327327,-0.327327,-0.327327,0.436436,0.436436]},{"B":6.6,"best":2.509505737713914,"line":2.5095057377139125,"point":1.1109841197270618,"x":[0.436436,-0.327327,-0.327327,-0.327327,-0.327327,0.436436,0.436436]}]
```
Evidence for a sharper all-ratio global phase diagram, not a proof. Certified global regimes leave 25/17<B/A<153/50 unresolved. The archive's actual renewal B/A>6.6 remains well within the proven line regime.

Three archive roots: [Fano renewal optimizer](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md), [divisor layers and simplex pairs](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/divisor_layers_pair_geometry_20261004.md), [fourth-trace score correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832). The [projective incidence prime-specific defect](https://github.com/eliottcassidy2000/each-problem/commit/871a2f63119f1648792443c4444bb05c941fa96b) retains point/line modules, while this real analysis keeps separate variance allocations. Not a proof of physical prime ending statistics or RH.
