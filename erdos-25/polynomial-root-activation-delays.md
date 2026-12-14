# Polynomial-root rows: delete an unbounded number of initial ticks without changing density

Fix a finite list of irreducible integer polynomials of degree at least two. For each row modulus m in a system for [Erdős #25](https://www.erdosproblems.com/25), assume its residue r is a root modulo m of at least one polynomial on this list. There is an unbounded nondecreasing integer function K(m)≥1, depending only on that list and not on the row choices, with the following property:

Replace the activation m of each row independently by any integer time in [m/K(m),mK(m)]. The symmetric difference between the two hit unions has natural density zero. Consequently the avoidance sets have the same natural or logarithmic density when either exists, and have existence of each density simultaneously. In particular one may delay each row until after an unbounded (slowly growing) number of its first possible hits; the statement allows acceleration as well. This is not the existence of density for the delayed system.

## Proof

Use the [linear-scale polynomial divisor sparsity theorem](https://github.com/eliottcassidy2000/math/blob/171a46f163b372e2b8ec2014ccea08ac9695ec57/research/linear_scale_polynomial_divisor_sparsity_and_sharp_clipped_budget_20261214.md): for fixed 0<α<β, a fixed irreducible polynomial of degree ≥2 has a divisor in (αX,βX] at only o(X) inputs n≤X. Its finite-list version follows by union. For each fixed integer j≥1, let E_j consist of n with a divisor m of a value on this list in [n/j,jn]. This also has natural density zero: on the band X/2<n≤X these divisors lie in (X/(3j),2jX], and dyadic summation gives the prefix result. (The finite inputs with zero polynomial value can be omitted.)

Choose increasing thresholds T_j→∞ with # (E_j∩[1,X])≤X/j for every X≥T_j. Put K(m)=j when jT_j≤m<(j+1)T_(j+1), and K(m)=1 before T_1. If membership of n changes, some row m has switched membership and satisfies m/j≤n≤jm with j=K(m); moreover m|F(n) for its polynomial. For j≥2 and n≤X this forces X≥m/j≥T_j. With J=max{j:T_j≤X}, all changed memberships through X lie in E_J by nesting. Their number is at most X/J=o(X). Natural nullity implies logarithmic nullity by partial summation.

## Scope and the missing mark

The argument works with infinitely many moduli and does not require summable reciprocal moduli. It pays for an initial portion of each progression by retaining the ratio m/n and the common polynomial, not by summing row costs. It gives no bound when m/n tends to zero faster than the diagonal permits, no effective growth specification for K, and no analogous unconditional claim for arbitrary residues. The outstanding #25 obligation in this class is the contribution from far-after-activation hits.
