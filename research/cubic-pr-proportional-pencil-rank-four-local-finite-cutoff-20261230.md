# Rank-four proportional leading pencil: exact finite local square-class reduction

Continue [the reducible-leading specialization](https://github.com/eliottcassidy2000/each-problem/commit/a89d1b8c3c0b94d413f29f7bfbc9f4c18ec53c28). The remaining exceptional case after completing squares is

    Q(y) = A/t + B(t),  t∈Q^×,  A≠0, deg B≤2,

where Q is nondegenerate of rank r (any radical linear terms have already been handled). The peer observed r≥5 gives a bounded positive witness by choosing t small of the appropriate real sign and applying Hasse–Minkowski. Here r=4 also admits an unconditional positive result, by a finite local approximation construction.

## Rank four theorem

For any nondegenerate rational quaternary Q and rational A≠0, B∈Q[t] of degree≤2, there is a PR-bounded rational solution with t≠0.

Choose a finite bank S containing 2, every prime of a numerator or denominator of diagonalized Q, and all coefficient denominators of A,B. Outside S, Q has good nondegenerate integral reduction and rank four. Every nondegenerate quadratic form of dimension≥3 over a finite field of odd order has a nonzero isotropic vector; such a vector is smooth and lifts by Hensel. Thus Q is isotropic over every Q_p outside S, and since it contains a hyperbolic plane it represents every scalar there, regardless of the numerator or denominator of t.

At p∈S, select any nonzero represented scalar a_p=Q(e_i) from a diagonal coordinate. A/t has flexible square class. Choose local t of arbitrarily large p-adic valuation with A/t in the square class of a_p; explicitly t=(A/a_p)p^{2N}. For sufficiently large N, the ratio

    (A/t+B(t))/(A/t) = 1 + t B(t)/A

lies in 1+p Z_p for odd p, or 1+8 Z_2 at p=2. It is then a square. This holds with a PR valuation bound: choose v_p(t)≥max(0,3+max_i[-v_p(B_i/A)]), adjusted to the parity of v_p(A/a_p). Hence the desired scalar is represented over Q_p. This provides a nonempty p-adic open ball in t with the same property. It does not assume local quaternary anisotropy disappears; it deliberately chooses one represented square class.

At the real place, if Q is indefinite it represents any scalar; if definite choose t small of a sign making A/t have the appropriate sign, using |t B(t)/A|<1/2. All these real and finite conditions on t are open and independent. Rational CRT with an auxiliary denominator mesh gives a PR-bounded rational t in their intersection. One concrete implementation is to choose a denominator supported on S clearing all local centers, put the resulting integer residues into a common modulus M, and employ powers of a fresh rational prime ℓ∉S (coprime to M) to make the real grid mesh < the interval width. At S the numerator residues are adjusted for ℓ^k; the first grid point in the real interval then gives the required t. The exponent k is bounded by elementary logs or by using integer powers until the known explicit mesh threshold is met.

Now the homogeneous form Q(y)−[A/t+B(t)]z² is locally isotropic everywhere. If Q is globally isotropic, it already represents all scalars with a direct hyperbolic-plane construction. Otherwise any nonzero rational isotropic vector of the enlarged form has z≠0, by anisotropy of Q. Hasse–Minkowski and a quantitative quadratic small-zero bound (or a standard PR rational quadratic-form routine) gives such a vector, which can be normalized to z=1. In the definite real case we selected a nonzero represented scalar; at all bad finite primes it was also nonzero. Thus division by z is legitimate.

All numerical choices are elementary functions of coefficient heights and diagonalization data except the bounded rational quadratic witness routine. There is no unbounded prime search or AV seed. In fact the same proof works **for rank three as well**, because good nondegenerate ternary forms over odd finite fields are isotropic. For r=3 the enlarged form is quaternary, and Hasse–Minkowski still applies. It also applies to any rank≥3, including those with anisotropic rational quotient.

## Exact residual scope

The only remaining nontrivial proportional pencil has nondegenerate rank ≤2 (after handling a linear radical direction and the purely univariate case). Rank two can remain anisotropic at infinitely many good primes, so a finite S-bank is not enough: the represented scalar condition is a norm condition requiring parity at inert primes. The pole-control proof deliberately does not address those infinitely many conditions. This may be useful for the actual cubic affine problem: the top-level reducible-leading branch with a quadratic of rank ≥3 is now an unconditional PR witness routine.

The quadratic theorem used is standard local finite-field isotropy and Hasse–Minkowski; no assumption of BSD or the cubic-surface theorem enters this calculation.
