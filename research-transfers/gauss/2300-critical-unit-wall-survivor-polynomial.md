# Transfer 2300 — Exact unit-wall survivor polynomial at the critical denominator

Source https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd (S18 modular recurrence address). For general N≥3, strict safety at time a/N with a a unit means min(av mod N,−av mod N)>1. Any v divisible by N destroys every candidate. Nonzero nonunit residues automatically pass. Unit residues v kill exactly one sign-paired unit class of numerators, namely a≡±v^{-1} mod N. Thus the full number of surviving physical numerators is twice the number of missing unit sign classes among the speed set, provided no speed is an N-multiple.

Let an available finite speed bank B be partitioned into multiples M, nonzero nonunit L, and the φ(N)/2 unit classes C_j modulo sign. The complete bivariate generating polynomial for subsets not containing multiples, indexed by size z and missing unit classes y, is
[
(1+z)^{|L|}\prod_j\big(y+(1+z)^{|C_j|}-1\big).
]
Coefficient of z^s y^r counts s-speed subsets admitting exactly 2r strict unit-wall numerators. This is a literal finite recurrence on classes rather than just a squarefree prime mask; all subsets containing M have zero surviving unit times. No assumption of independence within the chosen subset. For N=14 and B={1,..,13}, it is (1+z)^7(y+2z+z²)^3; all 12-speed AP one-drop cores have *zero* strict unit-wall witnesses. To keep such a witness requires omitting at least both members of one antipodal unit class. At weak threshold ≥1/N every nonmultiple passes at every unit numerator, so the strict and weak histograms sharply differ.

For any denominator d<N, all reduced numerators pass strictly iff no speed is a multiple of d. For a bank of d|Q with d<N it suffices to test maximal denominators in divisibility order: missing a divisor implies missing its multiple, if both candidates are available. For Q=210,N=14 the maximal small candidates are exactly 6,7,10, independent of whether larger denominators add addressing information. Their survivor-subset count is explicit inclusion-exclusion: for a nonempty subset T of these denominators, simultaneous survival counts binom(|B\∪_{d∈T}dZ|,s). Taking the alternating union counts all small-denominator-covered s-subsets. For d>N the literal numerator constraints cannot be inferred from this divisibility ledger.

This strengthens the archived mod-6/30/210 address rule by separating the physical missing sign class at the critical strict wall. Weil's https://github.com/eliottcassidy2000/each-problem/commit/c5e0e088a8573e3bcdeb371936472fc8b391f51d demonstrates that any fixed finite residue bank leaves the maximum over all time undetermined; this polynomial is a named finite-wall read, not the global optimum.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/62556237a86574d4f62dff9be20e810e10654d9e — kps-2026-07-06-S40: HYP-4557 -- the achievability gauntlet: (G)=fail per-order gate at EVERY order; mediant PERIODIC (opus mod-30 gate N mod30 in {7,13,19,25}=2*3*5), order-3 SPORA
- https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915 — kind-pasteur-2026-03-15-S116g4: 5 buildable tools from partial bit accumulation
- https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc — kind-pasteur-2026-03-12-S56: satake NDR refuted + cyclic interval maximizer n=13 + eigenspace Betti
