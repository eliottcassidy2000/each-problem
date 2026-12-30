# Five omitted Perron marks: a finite Pfaffian squareclass budget for the two-pair residual

30 Dec 2026. Extends [the exact mark ceiling bank](https://github.com/eliottcassidy2000/each-problem/commit/afaded59fa98d3f1929e2b30afed07ed89473d01) and [the simple-parent/full-hidden-five theorem](https://github.com/eliottcassidy2000/each-problem/commit/0b400a12f8371e03a25ab800157c4712bf4b9b46). It is not yet an unconditional N−5 singleton proof.

Let S be the skew adjacency of a regular tournament on odd N. From N−5 exact marked measures take the ceiling multiplicities b_t for each positive skew frequency t. The raw bank need not be rational, so first construct a monic integral saturated bank. any field embedding of the algebraic eigenvalues permutes the corresponding spectral weights/marked measures: the projector matrices over the splitting field are the residue coefficients of the rational resolvent. Each aggregate lies in the interval (b_t−1,b_t], but ceilings need not commute with conjugation in general. Take the maximum ceiling across the conjugacy orbit of each pair of squared frequencies. Each compatible characteristic polynomial is rational, so its multiplicities are constant on these orbits. This saturated bank divides every such polynomial, and is Galois-invariant by construction. Integrality follows from monicity and algebraic integrality of skew eigenvalues.

Thus a common bank of rational degree N−4 or larger always exists, with no more than two remaining conjugate-pair slots. If one slot remains, the free second trace fixes it. In the only open case there are exactly two slots and every compatible polynomial equals
    B(x)(x⁴+a x²+d)
with a,d positive integers, 4d≤a² (positive-real squared roots). Here a is fixed by the measured bank and tr(S²).

Every even principal skew minor is an odd Pfaffian square, so the skew coefficient at x^(N−2j) is congruent to binom(N,2j) modulo 8. Since B is monic and common, comparison of the x^(N−4) coefficients gives d≡d' mod 8 for any two completions. Also each parent coefficient of x is N times an odd square: S has kernel span(1), hence adj(S)=cJ, with c an odd principal Pfaffian square. Writing b=[x]B, one gets b d=N h² for odd integer h. In particular d and d' belong to the same squareclass; both are odd since b d is odd. 

This produces an explicit finite candidate bank from the actual visible data:
    d positive integer, d≤floor(a²/4), b d/N an odd integer square,
    and [x^(N−8)]B+a[x^(N−6)]B+d ≡ binom(N,4) mod 8 (with out-of-range coefficients zero).
This is the x^(N−4) coefficient of the parent, since B has degree N−4. All higher coefficient residues can likewise be checked.

This improves the spectral-only decoder by requiring no initial enumeration of tournaments. It does NOT imply at most one d in general: e.g. same odd squareclass and same mod-8 residue allow d=1 and9 for a≥6, before testing all remaining physical constraints. The five-site full hidden case has a=10, squareclass5, and 4d≤100, which indeed leaves only d=5 because the next odd-square multiple is45. General missing step: bound a in terms of the marked projection rank or prove an additional local Pfaffian relation.

Archive lenses: [Galois-orbit spectral probes](https://github.com/eliottcassidy2000/math/commit/779b8b8d18716a6fde033789616d0ad6bd2ea075) motivates saturating the ceiling by actual conjugate orbits; [odd/even Pfaffian parity](https://github.com/eliottcassidy2000/math/commit/db01969c8ef7eda376f1e765aeb98c9dcd244c65) gives the universal coefficient residue; [octal H lens](https://github.com/eliottcassidy2000/math/commit/7a3a1884dc42ea1329dc9576cd78a0aece4917b3) distinguishes a residue restriction from a witness.
