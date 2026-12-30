# Complete 3×3 even-contact ledger for the transitive Petersen sextic

30 Dec 2026. In the actual marked Petersen spread, use [the independently reviewed three-conic and invertible-projection theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8c376d77369c17a6abb288fecbe05a90a16cd54e) (also an [independent cluster exclusion](https://github.com/eliottcassidy2000/each-problem/commit/789df597b8f95e17d71eaeb0a2b6e1f7688e7bc3)). Work over an algebraic closure first. Write D=c²+4q_1q_2q_3=κ g_1g_2g_3, where g_j are the three distinct smooth discriminant conics. Their pairwise intersections are exactly the twelve invertible projected nodes; in particular NONE lies on any q_i.

**Every one of the nine pairs (q_i,g_j) has an even contact divisor**, hence their conic pencil has a rank-one member. Indeed D|q_i=c², and no point on q_i is shared by two different g_j. At each intersection with g_j its local order in D is therefore even. On the smooth q_i the intersection divisor g_j|q_i has degree four, so half its effective divisor has degree two and is the restriction of a unique projective line ℓ_ij (a smooth plane conic has O(1) of degree two over the closure). Thus
    g_j = a_ij q_i+b_ij ℓ_ij²
with a_ij,b_ij≠0. (q_i cannot be a component of D under the finite common-base guard, as it would divide c and its conjugates would force a common curve.) Equivalently q_i restricts to a scalar times ℓ_ij² on g_j. Each pair may have two distinct bitangencies or one order-four tangency, both retained. The line is unique, not an arbitrary tangent choice.

Because the six total conic intersection degrees balance, on each q_i the divisor of c is the sum of the three half-contact divisors. Thus c restricts to a nonzero multiple of ∏_j ℓ_ij. Conversely the same holds on each g_j by the defining identity. In ambient homogeneous polynomial coordinates this gives SIX exact residual identities:
    c = u_i ∏_j ℓ_ij + q_i L_i,   i=1,2,3,
    c = v_j ∏_i ℓ_ij + g_j M_j,   j=1,2,3,
where L_i,M_j are linear. Constants nonzero. All read by finite coefficient solves; no assumption of simultaneous diagonalization.

Since the conic components and contact labels have the same cubic field K/E in the actual A4/S4 marking (unique 3-set quotient), one may use consistent Galois-normalized equations and compute each rank-one relation over the common splitting field. The unique ℓ_ij line descends over the field of the ordered pair of conics, because its half-divisor is intrinsically determined. The scalars must be checked when taking traces; there is no implicit square-root normalization.

## Next exact graph test

For a fixed discriminant conic g_j, if its three ℓ_ij have rank at most two, the trace-zero construction of [the repeated-root line rescue](https://github.com/eliottcassidy2000/each-problem/commit/9b1c2c2b1cf158d40aa9ee77feb343288b648afd) has a linearly dependent bank to exploit for an alternative conic lift. Such a lift over its cubic component field alone does not give the E-line sought. If all three chords have rank three, as in the concurrent example, the literal critical graph has coordinate poles and the scalar-diagonal lift is not automatic. The six polynomial residual identities are a new simultaneous 3×3 constraint to test instead of the isolated norm or component equations.

Three archive lenses: [rank-one meeting fibers](https://github.com/eliottcassidy2000/math/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa), [eight-plane contact jets](https://github.com/eliottcassidy2000/math/commit/0b53fce133b547c1935061daf41646cddc31e366), [trace double annihilator](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad). This is an actual universal geometric constraint for the outside-transitive branch, not a rational-point theorem.
