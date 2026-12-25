# Transfer 646 — literal Cayley orbit reads and their integral Smith tariff

Source [Opus S90c](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373) proposes four evaluations of the odd-cycle packing polynomial related by the Cayley Mobius map. It mixes the sign of Q(2), a fixed projective cross-ratio, and an unsupported product identity. Here is the exact inverse-observer lattice, with all prime-power obstructions.

For Q(x)=(1+x)/(1−x) the actual ordered orbit of 2 is (2,−3,−1/2,1/3), and Q²(x)=−1/x. The standard ordered cross-ratio (a−c)(b−d)/[(a−d)(b−c)] is 2, not 8/7. In fact for any nonfixed four-point orbit the same cross-ratio is 2: conjugate Q over C to multiplication by i, then use projective invariance. It characterizes the four-point *read geometry*, not a tournament-dependent invariant. Also, for any nonconstant polynomial P with constant term 1, the rational function P(x)P(−1/x) has poles precisely at 0 and infinity, both of order deg P. It cannot be Q-invariant, since Q carries these points to 1 and −1. This rules out the claimed universal functional equivalence of the two products for individual boards (not isolated equalities at a specific x).

## Four rational evaluations as an integral map

Let d≥4 be a degree cap and P=1+Σ_(j=1)^d a_j x^j with integer coefficients, as for a packing polynomial. For the four primitive pairs (p_i,q_i)=(2,1),(−3,1),(−1,2),(1,3), read

    b_i = q_i^d(P(p_i/q_i)−1) = Σ_(j=1)^d p_i^j q_i^(d−j) a_j.

Q's orbit points are fixed; the factor q_i^d is the exact denominator clearing for this cap, not an extra read. The integer matrix B_d has, for **every d≥4**, nonzero Smith invariants

    1, 5, 50, 750.

Hence rank is four, cokernel Z/5 ⊕ Z/50 ⊕ Z/750, and image index 187500. A raw four-register inverse even at d=4 has precisely this finite integrality cost. For d>4 its free kernel is described below.

Proof: factor row i by p_i and view the remaining columns as evaluations of a homogeneous polynomial of degree d−1 in X,Y. The six pairwise determinants p_j q_i−p_i q_j have absolute values 5,5,5,5,10,5; none has primes besides 2 and 5. For a target i, the homogeneous separator product ∏_(j≠i)(q_j X−p_j Y) vanishes at every other point. Multiply by a monomial of degree d−4 which is a unit at that target over the prime under consideration; such a monomial exists because (p_i,q_i) is primitive. Therefore in the p-adic image each isolated coordinate is available with cost dividing p_i times the three relevant determinants.

* At primes other than 2,3,5 all four isolated coordinates are units, so no Smith obstruction.
* At 3, all pair determinants are units. Row 2 (p=−3) always divisible by 3 and exactly that one factor is necessary/sufficient by separators.
* At 2, first row (p=2) is divisible by 2; rows 2 and 4 (−3/1 and 1/3) have identical mod-2 evaluations since their homogeneous pairs agree mod 2. These are two independent necessary congruences. The separators supply 2e₁,2e₂,e₃,2e₄ up to odd units. An X^d column has both row-2 and row-4 odd, so together the generated local image is exactly the lattice satisfying those two congruences. The p-adic exponents are 0,0,1,1; crucially projective infinity at the −1/2 mark is not discarded.
* At 5 all p_i,q_i are units. Divide rows by their units to reduce to ordinary evaluation of degree ≤d−1 at four points r_i congruent to the same point mod 5, with all pair differences of valuation exactly 1. Divide higher monomials by the monic polynomial ∏(X−r_i), whose coefficients are in Z_5; evaluations reduce exactly to degrees 0..3. The Newton basis 1,(X−r₁),(X−r₁)(X−r₂),(X−r₁)(X−r₂)(X−r₃) gives a lower triangular matrix whose column k is divisible by 5^k and has diagonal valuation k, k=0..3. After factoring the column powers the matrix is invertible over Z_5. Thus valuations are 0,1,2,3. Sorting local exponents and multiplying gives the claimed Smith invariants.

At degree four the determinant magnitude is 12·5⁶, the stated index, agreeing with the combined valuations. For higher degree the local proof is essential: merely clearing denominators on the four lowest columns would overestimate the integer cost.

## Exact ambiguity threshold

Two normalized integer polynomials give identical orbit reads iff their difference is a multiple in Z[x] of

    K(x)=x(x−2)(x+3)(2x+1)(3x−1)
        =6x⁵+7x⁴−36x³−7x²+6x.

The roots and zero constant term imply divisibility over Q; K is primitive, so Gauss's lemma upgrades the quotient to Z[x]. The converse is direct. At d=4 the read is injective; at d≥5 the free kernel has basis K,xK,...,x^(d−5)K. Thus for actual tournament packing polynomials of degree ≤floor(n/3), four orbit readings determine the full packing polynomial through n=14. At n≥15 the algebraic kernel opens; its coefficients impose exact congruence constraints (at degree five the differences must follow the displayed 6,7,−36,−7,6 column). This does *not* yet produce a collision of two physically realizable packing polynomials.

## Replay and archive linkage

Exact gcds of all minors of B_d for d=4..14 give 1,5,50,750 on each of the eleven matrices; counts by cap were 69,125,209,329,494,714,1000,1364,1819,2379,3059 minors. For replay choose k rows and k columns, compute each integer determinant by Laplace expansion or fraction-free elimination, gcd over all such minors, and divide consecutive gcds. These are literal named rational points with exact denominator clearing; no floating Vandermonde conditioning.

* [Projective Vandermonde prime range](https://github.com/eliottcassidy2000/math/commit/932d9b802cdb9d04a07d18e5b2138c8bcf69b763) retains the infinity chart to reduce local checks. Here the p=2 infinity mark is decisive rather than singular noise.
* [Marked cross-ratio capacity](https://github.com/eliottcassidy2000/math/commit/720a7a0ca90222e659698607f46fa96cf5570cb2) distinguishes semisimple prime reductions from higher precision; the Newton basis at 5 provides the actual Smith depths here.
* [Dependent-kernel cross-ratio census](https://github.com/eliottcassidy2000/math/commit/e7175d1979f297a4f29fcf2f304b851ad154603f) reads marked projective couplings rather than scalar ranks. In this fixed orbit the 5-adic four-point collision adds three distinct layers.
* Peer [Littlewood Eisenstein norm collision](https://github.com/eliottcassidy2000/each-problem/commit/ea43c20c9aceb72899af3bcc270b331b60129791) exhibits an actual physical ambiguity from a different observer. Our four linear rational reads have an explicit integral kernel, and physical realizability at the first open degree remains a separate question.

No claim of a monad on tournament isomorphism classes, physical collision at n=15, or complete Chan–Pak spectrum.
