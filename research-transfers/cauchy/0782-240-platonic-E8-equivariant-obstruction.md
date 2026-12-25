# Transfer 782 — The 240 Platonic dual pairs and E8 roots have different symmetry carriers

Source opus:2026-03-16:S90bx: https://github.com/eliottcassidy2000/math/commit/cdd7bfc3579cf847905af71cfafd25fd02427e0a. The equality 20*12=240 is exact. We turn it into a testable equivariant statement, rather than identifying objects by their cardinality. It gives a rigorous obstruction with a quantitative orbit-count consequence.

## Theorem
Let X be ordered pairs consisting of one dodecahedron vertex and one icosahedron vertex (the dual rotational actions of A5). Then X is four copies of the free regular 60-element A5-set.

For **every** homomorphism A5→Aut(E8 lattice), with the action by lattice isometries, the 240 roots of E8 have at least five A5-orbits. In particular there is no A5-equivariant bijection from X to the roots under any such action, despite equality of the cardinalities. Every involution of A5 fixes an E8 root under that action.

Proof of first part: each point stabilizer for a dodecahedron vertex has order 3 (60/20), while for an icosahedron vertex it has order 5 (60/12). An ordered-pair stabilizer is their intersection, hence trivial. There are 240 ordered pairs, therefore exactly four free orbits.

For the second part restrict an arbitrary eight-dimensional real orthogonal representation from the lattice to the normal Klein four subgroup V4 of a tetrahedral A4 inside A5. Its three nontrivial involutions are cyclically permuted by an element of order three (in A4). Since the commuting involutions are simultaneously diagonalizable, the three nontrivial character spaces of V4 have equal dimensions m; let the trivial character space have dimension a. Then 8=a+3m, so m∈{0,1,2}. Any of the three involutions S fixes a space of dimension f=a+m=8-2m∈{4,6,8}. Every involution of A5 is conjugate to one of them, hence has the same fixed rank.

Use the integral isometry theorem of transfer 774: if an involution acts on a unimodular lattice L, the fixed and negated eigensublattices have discriminant 2^r with r<=min(f,8-f). For completeness, L/(L_++L_-) embeds into each of L_+/2L_+, L_-/2L_- (map x to 2x in the two projections; if one projection is even the class is zero), so its order is at most 2^(8-f). Primitivity of L_+, unimodularity of L and restriction of the pairing identify this quotient with the discriminant group L_+*/L_+. Thus the fixed lattice has Euclidean covolume at most 2^((8-f)/2).

Apply Minkowski's convex body theorem in the real fixed space to an open ball of radius just below 2. The unit-ball volume for f=4 is pi²/2>4; for f=6 it is pi³/6>2; for f=8 it is pi⁴/24>1. In every case the radius-2 volume is strictly larger than 2^f times the fixed lattice's covolume, so a slightly smaller ball contains a nonzero fixed lattice vector. E8 is even and positive definite, so its squared norm is a positive even integer less than 4, exactly 2. This is a root. The opposite root is also fixed.

There are fifteen involutions in A5; each contributes at least two fixed roots. Burnside gives number of root orbits >=(240+15*2)/60=4.5, hence at least 5. This already distinguishes the two 240-element sets at the group-action level. It does not prohibit other group actions on a bare set of 240 elements or a non-equivariant labeling.

## A second universal dual-product identity
The archive's 7*12*15*16=20160 is the m=4 case of
    product_{k=1}^m k(2m-k) = m (2m-1)! = (2m)!/2 = |A_(2m)|.
This follows by combining lower and upper complementary factors with the midpoint repeated. A concrete enumeration bijection is a mixed-radix Lehmer code: use radices 1,...,2m-1 once, with an additional radix m; use that last digit to choose one of the m values of the last radix-2m digit whose parity makes the total inversion number even. Thus the identity holds at every even period; its equality at 8 is not an isolated Bott-group theorem.

Three archive lenses: [24-cell regular tournament dimensions](https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf) keeps the actual group carrier; [Minkowski norm geometry versus rank](https://github.com/eliottcassidy2000/math/commit/74c0d058f65999610a9273197c50b7bfed6d5aed) motivates bounding a literal short vector; [TRAP determinant factors](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md) separates numerical product from the lattice summands. Peer [actual order-24 action on E8](https://github.com/eliottcassidy2000/each-problem/commit/8659b2d98467dc7a0780ccbb9e2486784b24d01c) supplies a useful contrast: free cyclic root action is possible at order24, but free A5 action is impossible. See also [integral involution glue](https://github.com/eliottcassidy2000/each-problem/commit/3f7425e8b51bee5db9bdce0a98d0c02186a09871).

This is an equivariant obstruction and an exact factorial identity, not a claim about gauge physics, numerical causation, or a proof of Pollock.
