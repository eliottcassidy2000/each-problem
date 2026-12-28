# All-coefficient 3-adic support expansion for a unique maximum odd-cycle pack

2026-12-28. Builds on Hadamard's and peer's unique-maximum modular triangle analysis in [the corpus thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798492305050259). This theorem applies to the modular case; it is not claimed for all tournaments with unique maximum pack.

Let Z(z)=sum alpha_k z^k enumerate collections of vertex-disjoint directed odd cycles, with alpha_0=1. Suppose its unique maximum pack consists of d disjoint directed triangles T_1,...,T_d, each a tournament module (every exterior vertex has uniform arcs with each individual triangle). Let U be the unmarked vertices. Then there are polynomials P_R with nonnegative integer coefficients, zero constant term and degree at most |R|−1, such that

Z(z)=(1+z)^d + sum_{R subset [d], |R|>=2} 3^|R| P_R(z)(1+z)^(d−|R|).

Proof: the quotient tournament on the marked modules alone is transitive, since a quotient directed triangle could be lifted to three disjoint mixed triangles, replacing precisely the three corresponding original triangles and producing a different maximum pack. U is transitive because a triangle in U would increase the maximum size. Thus any non-marked directed odd cycle includes at least one vertex in U, and meets at least two marked modules (otherwise replacing at most one triangle gives an extra maximum or larger pack). Call such a cycle mixed.

For any pack of mixed cycles, define R as its exact set of touched marked modules. An undisturbed original triangle on every other module may independently be included or excluded, yielding the factor (1+z)^(d−|R|). A collection of j mixed cycles cannot have j≥|R|, because adding all remaining d−|R| triangles would give an alternative maximum or a larger pack. Therefore its degree is ≤|R|−1. The group C3^R rotates the touched original triangles independently. Every mixed cycle contains an unmarked vertex fixed by this group, so a stabilizer of the collection fixes that cycle, then fixes every site on its oriented cyclic order. The stabilizer must therefore fix a site in each touched module and is trivial. Each orbit has size exactly 3^|R|. The orbit-count polynomials are P_R, giving the asserted exact expansion.

**Congruences.** All coefficients equal the binomial row modulo 9. Modulo 27 only |R|=2 survives, and the P_R have degree 1. Put c=alpha_(d−1)−d. Then
Z(z) ≡ (1+z)^d + c z(1+z)^(d−2) mod 27,
so in particular alpha_(d−2) ≡ binom(d,2)+(d−2)c mod27.
More generally set B(t)=(1−t)^d Z(t/(1−t)). Its constant is 1. For every j≥1,
[t^j]B(t) ≡ 0 mod 3^max(2,j).
Indeed an R-term becomes 3^r (1−t)^r P_R(t/(1−t)), an integral polynomial of degree ≤r; only r≥max(2,j) contribute. The whole correction vanishes at t=1 because deg P_R<r. This gives an exact divisibility hierarchy through every top coefficient, rather than only the first near-maximal surplus.

The physical support mark has two roles: exterior fixed vertices force full orbit divisibility, and the number of touched triangles controls both coefficient degree and modulus. The modularity hypothesis is essential; this is not a classification of all unique maximum pack tournaments and does not constrain arbitrary Chan–Pak heights.
