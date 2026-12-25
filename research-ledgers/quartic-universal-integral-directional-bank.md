# A minimal quartic directional bank spans every integer evaluation

Use ordinary monomial coefficients of homogeneous quartics in d variables. Extend the [cubic bank](https://github.com/eliottcassidy2000/each-problem/commit/26d13698c8c286e60badc87418502fd5f5a4d323) as follows.
* Singletons: e_i.
* Pairs i<j: e_i+e_j, e_i−e_j, e_i+2e_j.
* Triples: all three entries +1, then flip the first entry in a second direction and the second entry in a third direction.
* Quadruples: all four entries +1.

There are exactly binom(d+3,4) directions, the rational dimension, so rational recovery is minimal. More strongly the row lattice equals the span of evaluations at **all** integer directions.

For a row at x, Boolean inclusion-exclusion over coordinate subsets isolates the monomials supported on supp(x). These row operations are integral and triangular for the listed bank: every proper restriction either occurs in the bank, equals a row by global sign (the degree is even), is zero, or is an integral multiple of a pure-coordinate row. The isolated square matrices are:
* Pure and quadruple: [1].
* Pair: rows (1,1,1), (−1,1,−1), (2,4,8), in exponent order (3,1),(2,2),(1,3). Two-minor gcd 2, determinant of magnitude 12, so Smith factors 1,2,6.
* Triple: after row signs, rows (1,1,1), (−1,1,1), (1,−1,1), in the order of the doubled variable. Two-minor gcd 2 and determinant of magnitude 4, so Smith factors 1,2,2.
Thus the matrices have full rational rank.

To verify universal integrality, pair evaluation vectors (u,v,w) satisfy u=v=w mod 2 and u=w mod 3, because a³≡a mod 3. These conditions describe an index-12 lattice, already attained by the pair block. Triple vectors have all three coordinates equal mod 2, an index-4 condition attained by their block. There is no singleton or quadruple restriction. An arbitrary integer evaluation projected onto each exact support therefore lands in its block lattice. Summing the isolated support vectors proves the claim.

The quotient records two bits per pair and per triple, and one independent ternary coordinate per pair. The triple register is the literal named quotient F₂³/⟨(1,1,1)⟩ on the choices of doubled vertex; a four-vertex support adds no defect. At d=4 the 35 reads give 20 binary defect coordinates and six ternary ones. Over F₂ the 15 surviving coordinates are exactly the nonempty support indicators. This exact integer point statement does not apply to rational directions without accounting for denominators, nor does it make those registers unmarked invariants.

The atlas's [downward-closed all-prime interpolation](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836) is the adjacent mechanism. The homogeneous degree slice is not downward closed: here exact-support subtraction, followed by the pair mod-3 condition, replaces falling-factorial interpolation. Compare [joint Kummer saturation](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) for the distinction between rational rank and named integral loss.
