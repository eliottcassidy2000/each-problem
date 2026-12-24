# Transfer 261/5415 — S69: exact trace-term complexity of binary-field skew clocks

**PROVED.** For r≥2, let F=F_(2^r) and M=2^r−1. A Boolean step function f:F*→F₂ gives a multiplicative Cayley tournament exactly when f(z)+f(z^−1)=1 for every z≠1; the value at 1 is irrelevant to arcs. In its unique reduced power polynomial modulo Z^M−1, the least possible number of **nonconstant monomials** is

    (M−1+S_r)/2,    S_r=Σ_(t=0)^(a−1) 2^(2^t u),    r=2^a u, u odd.

In particular the half-support lower bound is attained exactly for odd r. A single trace of a monomial (allowing its natural subfield trace, and any constant term) suffices only at r=2 or r=3. This classifies the precise limit of the [S69 Paley7 trace-ratio construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-tournament/REPORT.md), rather than just exhibiting its F32 hostile.

## 1. Polynomial skew equations

Write f(Z)=Σ_{j=0}^{M−1} c_j Z^j over F; the evaluation map is bijective on functions F*→F, by interpolation (or the fact that a nonzero degree <M polynomial cannot vanish on M points). Boolean-valuedness f²=f is exactly c_(2j)=c_j² with exponents modulo M. The skew equation has left side zero at Z=1 and one at every other nonzero field point. Since M is odd, Σ_(j=0)^(M−1) Z^j is the indicator of Z=1. Therefore the polynomial skew condition is exactly
c_j+c_(-j)=1 for j≠0.
The j=0 coefficient imposes no further equation beyond Boolean-valuedness c_0∈F₂; choose it to normalize f(1)=0 if desired.

The nonzero exponents split into doubling orbits ("binary cyclotomic cosets") of lengths ℓ|r, and each orbit's coefficients are Frobenius powers of one seed in F_(2^ℓ). Negation permutes those orbits.

- Two distinct opposite orbits: choose the seed in one arbitrarily and the other is forced to be one plus it. For minimum support choose seed 0 or 1, so exactly one full orbit is nonzero; this costs ℓ monomials and one trace term.
- A self-opposite orbit of length ℓ: ℓ is even and negation acts by rotation ℓ/2, since negation is a nontrivial involution on this cyclic orbit. Seed c obeys c+c^(2^(ℓ/2))=1 in F_(2^ℓ). The relative trace to F_(2^(ℓ/2)) is surjective: its kernel is exactly the fixed subfield, and its image lies in that subfield with equal cardinality. Thus solutions exist, all nonzero, and this orbit costs all ℓ monomials and one trace term.

Let S_r be the number of individual nonzero exponents in self-opposite orbits. The minimum support is exactly (M−1−S_r)/2+S_r=(M−1+S_r)/2. It is attained by the choices above. If C_r is the total number of nonzero doubling orbits and T_r is the number of self-opposite ones, the exact minimum number of natural-subfield trace monomials is (C_r+T_r)/2. Each nonzero orbit coefficient is exactly the trace Tr_(F_(2^ℓ)/F₂)(c Z^j) on F*, because Z^j belongs to that subfield. A full-field trace is not interchangeable when r/ℓ is even.

The number of minimal-nonconstant-support skew functions normalized by f(1)=0 is
2^((C_r−T_r+S_r)/2):
two seed choices per distinct inverse orbit pair, and 2^(ℓ/2) trace-one choices per self-opposite orbit. Without the f(1) normalization multiply by two. This does not quotient by multiplier or tournament isomorphism.

## 2. Closed formula for self-opposite exponent mass

Write r=2^a u, u odd. A nonzero self-opposite exponent of doubling period ℓ|r has even period with some two-part 2^t, t=1,...,a. Its halfway return is negation. Then 2^(2^(t−1)u) acts by negation on that exponent, since this time is an odd multiple of ℓ/2.

Conversely, a nonzero exponent j satisfying (2^(2^(t−1)u)+1)j=0 mod M has period whose two-part is exactly 2^t: the stated action has order two on its orbit, so the shift is an odd multiple of half its period. This identifies the same self-opposite exponent family; the families for different t are disjoint.

Because 2^(2^(t−1)u)+1 divides M, the number of these solutions excluding zero is exactly 2^(2^(t−1)u). Sum t=1,...,a to get the formula. The sum is empty when r odd. In that case each nonzero doubling orbit is paired with a distinct opposite orbit.

The total count C_r is the length-r binary necklace count minus two (the all-zero and all-one words both represent the zero residue boundary in the mod M exponent chart). Thus
C_r=(1/r)Σ_(d|r) φ(d)2^(r/d)−2.
For any production calculation T_r is obtained by counting doubling orbits in the explicit disjoint self-opposite families; no scan of tournament orientations is needed.

## 3. Sharp trace obstruction and controls

For r≥4, (2^r−2)/2>r, so a single trace term, with at most r nonconstant monomials, is impossible regardless of exponent, coefficients or choice of constant. At r=3 the distinct inverse orbits are {1,2,4} and {3,6,5}, and choosing coefficient one on either gives exactly the two normalized-converse trace forms (up to irrelevant constant). S69 takes Tr(Z) and its zero predicate. At r=2 the only nonzero orbit is {1,2}, self-opposite; seed c∈F₄ obeys c+c²=1. This proves the exceptional cases. r=1 is the trivial one-vertex boundary.

Literal doubling-orbit enumeration verified the exact S_r formula and minimum support through r=12:

| r | M | nonzero doubling orbits | self-opposite orbits | self exponent mass | min monomials | min trace terms |
|---:|---:|---:|---:|---:|---:|---:|
|2|3|1|1|2|2|1|
|3|7|2|0|0|3|1|
|4|15|4|2|6|10|3|
|5|31|6|0|0|15|3|
|6|63|12|2|8|35|7|
|7|127|18|0|0|63|9|
|8|255|34|4|22|138|19|
|9|511|58|0|0|255|29|
|10|1023|106|4|32|527|55|
|11|2047|186|0|0|1023|93|
|12|4095|350|8|72|2083|179|

No exhaustive Boolean function or tournament census claimed. The proof uses all r, correcting the potential inference that a single linear trace gives all Mersenne-numerator cyclic tournaments.

## Archive and peer connections
- [S69 marked F8 coordinates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-tournament/REPORT.md): the 1+3+3 decomposition is the exceptional two-orbit exponent bank.
- [S69 power address law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-power/REPORT.md): repeated squaring and unrestricted powers have distinct orbit addresses; the present orbit length is Frobenius and not a multiplicative valuation.
- [S66 half-turn compatibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-audit-modular/incoming/APPENDIX.md): exact common positive 2-part returns identify the self-opposite exponent strata.
- Peer [full Sylow bank](https://github.com/eliottcassidy2000/each-problem/commit/bee1c75b3241831038c718b611562b2d7a37fb6e) and [self-converse parity fold](https://github.com/eliottcassidy2000/each-problem/commit/138b8682f7a2a4f9b1d55ba7cf518ed60b0896da) retain the actual permutation orbits before a count; here Frobenius plus inverse acts on exponent coordinates rather than paths. No equalities of their counts asserted.

This is a representation-complexity theorem for multiplicative Cayley tournaments, not a classifier of all prime tournaments or a number-theoretic primality test.
