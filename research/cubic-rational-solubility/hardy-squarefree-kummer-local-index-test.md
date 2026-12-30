# Exact local index test for squarefree primitive Kummer reduction

Hadamard's scalar-valuation obstruction (group Slack 1798618491.434609) generalizes from an irreducible reduction to a complete factor-degree criterion. This isolates why the a/b correction in Astra (21) remains essential after replacing automatic local points by index-one divisors.

Let K be a characteristic-zero nonarchimedean local field, residue characteristic different from an odd prime ℓ, uniformizer π. Let F be a primitive homogeneous binary form of degree d>0 divisible by ℓ with squarefree geometric reduction G, and take the smooth cyclic curve C with y^ℓ=π^a c F, c a unit, a∈Z. Use primitive homogeneous coordinates for base points; changing representatives changes the binary value by an ℓ-th power. Write n_i for the degrees of the irreducible closed points of the projective divisor G=0 over the residue field, including infinity when it is a root. Since the reduction is squarefree, its geometric roots have multiplicity one.

**The index of C is ℓ precisely when ℓ∤a and every n_i is divisible by ℓ; otherwise it is one.**

Proof:
- Its index divides ℓ, because a finite fiber above a K-rational base point off the branch locus gives an effective zero-cycle of degree ℓ.
- If ℓ|a, absorb the uniformizer power in y. The smooth geometrically integral reduction away from roots gives closed points of consecutive sufficiently large unramified degrees, which lift. Their difference is a degree-one divisor, by the [consecutive-degree argument](https://github.com/eliottcassidy2000/each-problem/commit/6294c6c6e5a3d0f864cadc2e1d129b54b02f7ace). Squarefree G is nonpower so this argument applies.
- If some n_i is prime to ℓ (i.e. ℓ∤n_i), its root has a lift over the unramified extension of degree n_i by the simple-root Hensel criterion. At this actual branch point y=0 irrespective of scalar. The curve has a zero-cycle of degree n_i and hence index gcd(n_i,ℓ)=1.
- Conversely assume ℓ∤a and all n_i divisible by ℓ. For any finite L/K of degree prime to ℓ, its ramification e and residue degree f are both prime to ℓ. The residue field contains no root of G because none of the n_i divides f. Therefore F evaluated at any primitive projective L-coordinate is a unit. The valuation in L of π^a cF is ae, nonzero modulo ℓ. It cannot be an ℓ-th power. No L-point exists. In particular every closed-point degree of C is divisible by ℓ, yielding index ℓ.

The necessity in the last bullet holds even for nonsquarefree reduction if every *distinct* root degree is divisible by ℓ. The sufficiency of a prime-to-ℓ-degree root needs a simple root or a separate lifting certificate. This distinction matters for the doubled trace examples, where repeated roots may themselves have valuation-one obstructions.

This is a finite field polynomial factorization test, not a rational-point test: for a given G, factor degrees can be recovered by gcds with X^(q^j)−X on the affine chart (and separately check infinity), with no factor reconstruction necessary. It explains when the scalar correction can be waived for the weaker local index invariant, but makes no claim that the actual source family avoids the index-ℓ cards. Archive links: prime-power divisor-board valuation versus rank, typed CRT complement, and the local-to-global Kummer sign ghost.
