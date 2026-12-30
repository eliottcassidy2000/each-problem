# Astra §8.4–8.5: uniform complete-intersection genus and symmetric degree fence

2026-12-30. Source: [tagged manuscript, §8](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex), read §§7–9 of the actual text. Extends [Hadamard/Cauchy's bounded Albanese support](https://github.com/eliottcassidy2000/each-problem/commit/fbdbd1782d6780a9e409228c0409ff72498fff95). The consequence here is an explicit *degree* budget for the symmetric-fibre moving divisor, conditional on the given smooth projective H and its geometric data, not a height bound for the arithmetic Picard point or the full source construction.

## Uniform marked-curve lemma

Let H over an infinite characteristic-zero field K be smooth projective geometrically integral of dimension d>=3, embedded by a very ample class A. Put delta=A^d and kappa=K_H.A^(d−1), g=dim Alb(H). Assume an order-three geometric action defined as a mu_3 action over K, with a nonempty free open. Let a:H→Alb(H) be the Albanese map and U a nonempty invariant map open. Let B be a rational finite reduced base set of at most L geometric points.

There exists a reduced rational set S, contained in U, of at most J=max(1,g) delta geometric points, disjoint from B and all its rotations, such that S is disjoint from its nontrivial rotations and the images d a(T_h H) for h in S span the whole Albanese tangent space.

Indeed take a general intersection of d ambient hyperplanes, a finite reduced set of delta points. It can avoid any prescribed proper closed subset, as incidence in the hyperplane parameters has positive codimension. Simultaneously it can contain no two distinct points related by a nontrivial rotation: their two incidence conditions on each of d hyperplanes are independent, and the family of such ordered pairs has dimension d, giving a proper bad locus of codimension at least d. Avoid fixed points and earlier selected sets, their rotations and the rotations of B. All conditions together descend to K, and their nonempty Zariski open has K-points. To select the spanning set, if current images span a proper K-subspace W, the condition d a(T_h H) subset W is proper closed: otherwise a nonzero invariant one-form annihilating W pulls back identically to zero, violating the defining Albanese isomorphism on one-forms in characteristic zero. Choose the next section inside the complementary open. The span increases at least one each time and is K-defined as the full union of conjugate tangent images. At most g sections suffice, or take one when g=0 to mark noninvariance.

Set q=L+J+1. There is a smooth projective geometrically integral complete-intersection curve G in H through B∪S, avoiding both nontrivial rotations of S, cut by d−1 hypersurfaces of degree q in the given embedding. Here q depends on the number of marked positions, not their heights or separation.

To see the bounded jet property, work over geometric constants. At a point of the base set, multiply a linear form vanishing there with any prescribed differential by a product of one distinguishing linear factor for each other base point (nonzero at the chosen point). This spans the whole cotangent space using degree at most |B∪S|. At a point outside the base set first choose a product of one distinguishing linear factor per base point, nonzero at that point. Multiply it by linear forms varying the value and all first derivatives. Degree is at most |B∪S|+1. Pad degrees with a linear form nonzero at the current point. This proves first-jet separation and basepoint-freeness away from B∪S at degree q. In the rational vector space of such sections the conditions of smooth successive intersections are nonempty open by Bertini, including independent first derivatives at the finite base set. The avoidance of the two rotated sets is open and nonempty by basepoint-freeness. Smooth ample complete intersections of positive dimension are geometrically connected (hence geometrically integral here). The resulting curve is not rotation-invariant because it contains S and not its rotates; in particular G and each nontrivial rotate have only finitely many common points.

Adjunction gives the actual genus

    2g_G−2 = q^(d−1) (kappa+(d−1)q delta).

Use the integer upper bound
    Gmax = 1 + ceil(q^(d−1)(|kappa|+(d−1)q delta)/2).

For any K-line bundle on G of degree N>=2Gmax+1+J, its complete linear system contains a rational reduced divisor containing S, supported in U, disjoint from both its rotations, and with tangent images spanning. Indeed subtract S first; remaining degree >=2g_G+1 is very ample. The general residual divisor is reduced and avoids S, the finite complement of U on G (which is finite since G meets U), and G∩rhoG and G∩rho²G. The prescribed S itself misses these intersections because G avoids its translates. Thus the entire prescribed divisor satisfies the desired conditions. All nonempty open conditions are over K. This last argument is Riemann–Roch on an actual curve, not a claim about approximate jets or rational points on an arbitrary Picard torsor.

## Insert into the source's signed correction

In §8.1 let the auxiliary curve Γ→H have genus g0 and a finite etale closed cycle of degree e. The peer support construction produces the correction z as a difference of two effective cycles, each of degree <=e g0 (multiplicities allowed). Consequently the reduced geometric union supporting z, the marked R, and the fixed degree-three trace of the equal-sheet marker has size at most L=2e g0+4. Even if their coefficients involve arbitrarily large multiples, this bound is unchanged.

In §8.4 take N0 congruent 1 mod 3 divisible by M's prime-to-three part M'; choose N0<=3M'. The signed class N0[R]+3^a' z has degree N0 and can be extended to degree N in its arithmetic progression by adding repetitions of the same degree-three trace. All supports are now on G in the lemma. Choose the smallest N congruent 1 mod 3 satisfying

    N >= max(N0, 2Gmax+1+J).

The source's fixed torsor comparison along the projective linear system remains unchanged. This verifies that the required moving divisor in §8.4 can have degree bounded by the geometric data and M', independently of the height/value of y or z.

For §8.5 over the odd-degree equal-sheet point field use the same lemma with B={h0}, so L=1 and corresponding Gmax_fixed. The degree m divisor linearly equivalent to m[h0] can be chosen at any m>=2Gmax_fixed+1+J, with the same prescribed spanning and rotational separation. The original fixed-point h0 must additionally be avoided; this is a single finite exclusion and does not increase the degree threshold because it is outside S.

For the two geometric dimension estimates in §8.2–8.3 the bound m>=2g+2 gives singular fibre codimension >=3; for ordered N-fold fibres and their diagonal estimates use N−2>=2g+2. Thus we may impose the extra generous lower bound on N of 3 max(2g+4,2Gmax_fixed+1+J)+1, and still get a degree determined by geometric parameters only. This prices those literal dimension estimates, not an independent proof of the entire source's étale comparison and monodromy arguments.

If d,delta,kappa,g,e,g0 and M' are bounded on a finite stratification of the preceding §7 map-component families, this gives an absolute finite range of N for the fixed-degree CSD atlas. If they are instead primitive-recursively bounded, this provides a PR degree bound for the variable-degree descent route. It does not supply those preceding-family bounds by itself. Nor does it bound the actual heights of curve coefficients, the global divisors furnished by the signed pairing, or the correctness of BSD and other imported theorems in IΣ₁.

Three archive lenses:
* [Opposite endpoint memory windows](https://github.com/eliottcassidy2000/math/commit/8a1c99156bc6c4b23ccfca39218d21a24a690fde): retaining whole marked strata prevents an index-boundary cut from losing physical support. Here repeated copies of a divisor affect its degree but not the base set for jet interpolation.
* [Moore outsider degree charge](https://github.com/eliottcassidy2000/math/commit/6a879367f367daa107b7f764a4a64d5ad4bb34c1): the local capacity cost needs to count named sites, not blindly charge an aggregate. Here the complete-intersection degree grows with distinct geometric points, not their signed multiplicities.
* [Two named pentagon charts](https://github.com/eliottcassidy2000/math/commit/a28914dbcf66183e4f296f2b2b65b72ee65a307d): comparing translated charts needs actual positions and their coincidences. Here generic linear sections avoid rotation-pairs by a dimension count before we force the marked curve through them.

The useful next interface is the explicit projective presentation and intersection data of the §7 compactification; the marked-curve genus itself no longer needs an unpriced 'sufficiently high complete intersection' or an arithmetic support height bound.
