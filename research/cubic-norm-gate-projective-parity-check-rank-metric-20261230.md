# Rank-metric quotient for the growing quadratic norm gate

This improves the growing construction in [1c9765e](https://github.com/eliottcassidy2000/each-problem/commit/1c9765e81352e038479476532cfa025e3f55f26e) in a different direction: protect an affine quotient of quadratic profiles rather than r named basis triples. It gives the same count but an exact optimality statement for the *full rank guarantee* in this architecture. It does not solve the actual seeded scalar problem.

Let a≥4 be the number of triples, W'=F3^(a−2) act by the four core rotation forms and independent additional rotations, and keep triple 1 zero. For the other a−1 triples, let all coefficients lie in P=F3^r, with 2≤r≤min(dim U,a−2). A quadratic profile (A_2,...,A_a) is constrained by ΣA_i=0, hence is an r×n matrix with n=a−2 free columns, the last column determined as minus the others. The span of all coefficient vectors is exactly its matrix column span.

We want a linear profile code C with a subspace K of kernel profiles and quotient map C→F3² (the core rotations) such that every profile in any nonzero core coset has **full row rank r**. Then its coefficients span all of P and the local norm passes at every fixed label; when the core is zero the first triple is fixed with translation zero. Arbitrary affine slope/constant coefficients on all a−1 active triples remain independent, making the profile code compatible with composition: rotation changes only the affine coefficients, and quadratic profiles add.

## General dimension limit for the full-rank quotient

For a nonzero row functional α∈P*, let π_α take a profile matrix to its α-row in F3^n. If a matrix in C lies in ker π_α, it fails full rank, hence must lie in K. Thus projection C→C/K factors through π_α(C), with kernel π_α(K), and

    dim π_α(C) - dim π_α(K) = 2.

In particular dim π_α(K)≤n−2 for every α. Choose a basis of r row functionals. Combining their coordinate projections is injective on K, so

    dim K ≤ r(n−2).

This bounds the possible kernel dimension without requiring an MRD code or any special choice of protected columns.

A sharper bound uses the fact that for *each* nonzero core every matrix must have rank r, not merely a nonzero row. Fix one core coset A+K of full-rank r×n matrices. A rank-revealing affine matrix-space theorem over F3 bounds its dimension at most rn−r(r+1)/2 (a rectangular version of the maximal affine space of nonsingular matrices), when applicable; we do not invoke this as a proved input here. The elementary quotient bound above is enough for comparison.

The earlier named-basis construction protects r columns, using field multiplication of z(w), and leaves n−r generic columns free. Its kernel dimension r(n−r) gives the previous total order 3^[r(3a−r−4)+a−2]. For r=2 it reaches the elementary bound r(n−2) **exactly**. Therefore the original construction is optimal for r=2 among all linear quadratic profile codes with a protected zero triple, free affine terms and the guarantee that every nonzero core coset has full rank. This is not optimality for arbitrary norm-gate subgroups; it uses a deliberately stronger sufficient rank condition.

## A genuine non-coordinate optimal r=2 code

Instead of the first two physical columns, choose any surjective linear map L:F3^n→F3² represented by an n×2 matrix whose rows span F3². Impose on M the condition

    M L = T(w),

where T(w) is multiplication by x+β y in F9, represented as a 2×2 matrix. For w≠0 this is invertible, so M has row rank 2. The map M↦ML is surjective (L has rank 2), hence the kernel dimension is 2n−4. The quadratic profiles form a linear space with core quotient F3²; no particular physical coefficient need be fixed. Choose L with nonzero rows at every column and with every row dependent on the others (possible for n≥3, e.g. rows e1,e2,e1+e2 and repeats). Then projection of the profile kernel to each physical column is onto P: the equation ML=0 permits choosing that column freely and compensating using the others. The balancing column also projects onto P provided the all-ones vector is not in the column span of L. For n≥4 one can enforce this by including both e1 and -e1 and rows spanning the second direction. Thus all active triples can have genuinely varying top coefficients while the profile guarantee is preserved, even though no named physical basis is protected.

The resulting subgroup has the same optimal order for this r=2 architecture, but changes the geometry of the gate: it is a quotient rank certificate, not a physical coordinate certificate. The zero first triple is still essential to the zero-core argument. Full neutrality remains impossible at the identity first-branch action, and an arithmetic residue-field realization is not established.
