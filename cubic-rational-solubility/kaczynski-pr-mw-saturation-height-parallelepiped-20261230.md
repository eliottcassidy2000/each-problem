# Saturation without a generator-search oracle

This supplies a uniform positive-rank extension of the [native mod3 quotient compiler](https://github.com/eliottcassidy2000/each-problem/commit/cdecf6e9f95275317f2ec1479581a152645b8413). Suppose a smooth plane cubic C/Q is given together with its Jacobian E in a short integral Weierstrass model and r independent rational points P_1,…,P_r, with a certified upper bound rank E(Q)≤r. Then a primitive-recursive finite computation decides C(Q) and can produce a witness if one exists. In particular, *rank one plus any certified nontorsion point* suffices; one does not need a primitive generator, a bound on its unknown index, or an unbounded saturation search.

## Explicit height comparison without using a regulator lower bound

Write E:y²=x³+Ax+B and x-coordinate [a:b] in primitive projective integers (including infinity). The duplication morphism on x is the degree-four homogeneous pair
    F=a⁴−2Aa²b²−8Bab³+A²b⁴,
    G=4b(a³+Aab²+Bb³).
The discriminant nonzero condition implies no common projective zero. Let R be the nonzero homogeneous resultant. The Sylvester linear system yields integer degree-three forms U,V,U',V' with U F+V G=R a⁷ and U' F+V' G=R b⁷, by the adjugate of the degree-seven multiplication matrix. For gcd(a,b)=1, gcd(F(a,b),G(a,b)) divides |R|. With C≥2 an integer at least the sum of absolute coefficients of each Bézout pair and of F,G, the archimedean identities and gcd division give

    H(x(2P)) between H(x(P))⁴/C and C H(x(P))⁴,

where H([a:b])=max(|a|,|b|). Thus |h_x(2P)−4h_x(P)|≤log C. Telescoping in the definition 2ĥ(P)=lim 4^(−k) h_x(2^kP) gives |2ĥ(P)−h_x(P)|≤(log C)/3. This deliberately coarse estimate is entirely primitive recursive from the input coefficients. It is the elementary duplication form of the standard [Silverman canonical-height comparison](https://doi.org/10.1090/S0025-5718-1990-1035944-5); no unknown canonical-height constant is used.

## Full rank subgroup ⇒ bounded coset bank

The P_i span E(Q)/torsion over Q because they are independent and there is a rank upper bound r. For any Q∈E(Q), choose integers k_i so that Q'=Q−Σ k_i P_i has rational coordinates in that basis lying in [0,1), modulo torsion. The canonical height seminorm is Euclidean on this space; by triangle inequality and Cauchy–Schwarz,
    ĥ(Q')≤(Σ sqrt(ĥ(P_i)))²≤r Σ ĥ(P_i).
Using the duplication comparison twice,
    h_x(Q')≤r Σ h_x(P_i) +(r²+1) log C/3,
and in particular
    H(x(Q'))≤ C^(r²+1) ∏_i H(x(P_i))^r.
Thus every coset of the full rational group modulo the given subgroup has a representative in a completely bounded height box, independent of its unknown finite index. Enumerate primitive pairs (a,b) in this box; for each rational x solve the known quadratic y²=x³+Ax+B by integer square tests, retaining both signs if rational, and include O. Together with the P_i this finite bank generates E(Q), by the coset representative argument. There is no need to compute the exact index or a regulator lower bound.

If G_1,…,G_L is this finite generating bank, then all sums Σ e_i G_i for e_i∈{0,1,2} cover E(Q)/3E(Q). Duplicates are harmless. Apply the fixed degree-nine fiber test f(P)=3P−H from the prior compiler to these representatives. This is a finite primitive-recursive algorithm in the cubic and the supplied certified full-rank independent points: coefficient sizes from group additions and polynomial elimination are bounded by iterating fixed-degree arithmetic a bounded number of times. Rank zero is included with the empty basis (only torsion remains).

This closes saturation and quotient extraction once the rank and sufficiently many independent points are supplied. It does NOT produce the rank upper bound or the initial non-torsion points uniformly from the cubic coefficients. For an analytic-rank-one branch one would still need a primitive-recursive source of the rank certificate and a non-torsion witness, or an alternate direct 3-covering decision. No unrestricted cubic solver is claimed.
