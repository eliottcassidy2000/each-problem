# One full-port query per unordered colour-size partition

This answers the symmetry question in the [physical multiport tomography result](https://github.com/eliottcassidy2000/each-problem/commit/263919f58e2cf42f412bea12bfd3588be4d07aa9). Fix q≥3 and use that result's same single n-port carrier. Let L consist of partitions of n into at most q parts, padded to length q. For every λ in L, make exactly one query: prescribe colour i to λ_i ports. All queries use exactly n ports.

Write b=(q−1)/(q−2)>1 and O_μ for the distinct permutations of a padded partition μ. Let w_μ be the mass on each individual ordered profile in O_μ; colour relabeling makes it constant. After the common factor (q−2)^(n²) is removed, the λ response is Σ_μ K_(λ,μ)w_μ, where

    K_(λ,μ) = Σ_{s∈O_μ} b^(λ·s).

To show invertibility, multiply each row λ by |O_λ|. The resulting symmetric matrix is the orbit-sum Gram matrix of the kernel b^(u·v) on all ordered profiles. In fact, setting a=log b>0 gives the expansion Σ_{k≥0} a^k (u·v)^k/k!, and (u·v)^k is the Gram matrix of tensor powers. If a coefficient vector has zero quadratic form, every tensor moment vanishes, so it annihilates every polynomial. A polynomial separates any one profile u from all other finitely many profiles: multiply the affine forms (u−v)·(x−v)/||u−v||² over all other v. Therefore the base kernel is strictly positive definite. So is its compression to orbit indicators, which are linearly independent because their supports are disjoint. The original matrix is invertible over Q.

Recover total mass of an unordered profile by multiplying its recovered w_μ by |O_μ|. The number of scalar queries equals |L|, optimal for arbitrary permutation-invariant rational masses by dimension. This does not establish minimality for realizable proper-colouring histograms, nor a chromatic-number bound. It does not introduce any new geometric gadget.

Exact integer control: the symmetrized matrix multiplied by (q−2)^(n²) is the sum over (u,v) in O_λ×O_μ of (q−1)^(u·v)(q−2)^(n²−u·v). Bareiss elimination without row exchanges gave positive leading minors at all 151 pivots across the 28 pairs 1≤n≤7, 3≤q≤6. The proof does not rely on those finite checks.

Archive links:
- [S263 bounded physical-source encoding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S263.md): a scalar can separate a restricted input family, but the dimension lower bound here is for arbitrary mixtures, not individual sources.
- [S171 contextual recovery of transport states](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S171.md): permitted responses determine a specific quotient, here colour-size orbits and not vertex-colour allocations.
- [S244 approximate anchors versus exact coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S244.md): the finite interpolation needs strict nonsingularity; asymptotically separated modal reads alone are not an exact claim.
