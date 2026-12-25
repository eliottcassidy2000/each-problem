# Adaptive linear reads of a quadratic target: an exact inertia tariff

2026-12-25. Extends [Gauss's fixed extra-read tariff](https://github.com/eliottcassidy2000/each-problem/commit/34363ce6962f5e5077cc6bdb65d18917d8fea620), which is rank(Q|ker W) for nonadaptive reads uniformly over h. We allow each next linear functional to be chosen from previous exact observed values. Pure real linear algebra; arbitrary coefficients allowed, noiseless real responses, worst-case number of queries. No finite-precision or model-performance claim.

Given visible a=Wh, parametrize its affine fiber by b in ker W. The target restricted to it is f(b)=bᵀ B b+2c(a)ᵀb+d(a), B symmetric independent of a. Let its positive and negative inertia be p,q, r=p+q, w=min(p,q); let K₀=ker B. Then the exact worst-case adaptive number of extra real reads is
`r-w+1` if either w>0 or c(a) does not vanish on K₀, and `r` otherwise. The overall worst-case tariff across visible a is therefore determined by B's inertia and the existence of a visible-dark cross term on the radical. In particular f=x₁y₁+···+x_sy_s can be evaluated in s+1 instead of 2s scalar reads.

## Upper bound

By Sylvester inertia, use coordinates for the radical and an r-dimensional nondegenerate active space. Choose a w-dimensional maximal totally isotropic subspace in the active space, and keep it and the radical unmeasured. Read r−w complementary active coordinates. Conditional on their values, the remaining function is affine linear in the unread coordinates, since the quadratic form vanishes identically on the unread subspace. Its entire remaining value is captured by one adapted scalar linear functional, which may also read the radical term. If w=0 and c vanishes on the radical, r readings already give the complete target without the last read.

## Lower bound, including arbitrary discontinuous feedback

Fix a visible fiber and an actual b. All other points sharing its full transcript follow the same choices of linear functionals, so this transcript fiber is an affine subspace b+K where codim K is at most the number of reads. Constancy of f on it requires both B|_(K×K)=0 and (Bb+c)ᵀK=0. Projection of K to the nondegenerate active quotient is totally isotropic and has dimension≤w. Thus codim K≥r−w. If c is nonzero on K₀, the derivative constraint excludes at least one radical direction, giving codim K≥r−w+1 for every b.

If c vanishes on the radical, shift the active variables to complete the square, reducing to a homogeneous nondegenerate active quadratic plus a constant. When w=0 the previous rank bound is r and is attained. When w>0 choose an actual active point whose quadratic value has the sign opposite to the majority signature (if p=q, choose either nonzero sign). A transcript with only r−w reads would have K containing the whole radical and projecting to a maximal isotropic space U of dimension w. Derivative constancy requires the shifted active point to belong to U^⊥ for B. By a Witt decomposition the induced form on U^⊥/U has signature (p−w,q−w), hence is semidefinite with the majority sign, or zero when p=q. This contradicts the chosen value. At least r−w+1 reads are necessary in the worst case.

No continuity of the query-selection rule is needed. The new gain comes from first observing a complement to an isotropic dark direction and using its values to choose one joint read; merely discarding the dark-dark block or counting the rank of Q would miss this feedback saving.
