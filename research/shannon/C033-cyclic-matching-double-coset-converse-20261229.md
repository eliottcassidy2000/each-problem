# C033: cyclic matching toggle extends to an exact double-coset/converse classification

Corpus lines 12870–13309 constructs a p-state cyclic matching toggle between two equal cyclic shores. Retain arbitrary perfect matching permutations instead of just translations. The entire family has a closed isomorphism and self-converse count for every odd shore size n≥3, not only primes.

Let each shore be the cyclic interval tournament R_n, and orient all cross arcs L→R except a single perfect matching R_(φ(i))→L_i reversed, φ∈S_n. Each L score is (3n−3)/2 and R score (n+1)/2, distinct for n≥3. Hence any isomorphism preserves the two shores. Their automorphism groups are exactly the translations C_n: at each vertex the out-neighbor subgraph is transitive and has a unique source, namely the next cyclic site, so its intrinsic successor must be preserved. Consequently the class register is C_n\S_n/C_n, equivalently orbits under φ→τ_v φ τ_(−u) for u,v∈Z/n.

For fixed u,v, a matching is fixed iff φ conjugates τ_u to τ_v. These translations are conjugate precisely when their order ℓ agrees; they have d=n/ℓ cycles of length ℓ. The number of conjugators is ℓ^d d!. There are φ_Euler(ℓ) shifts of each order. Burnside therefore gives
 A_n=(1/n²)Σ_(ℓ|n) φ_Euler(ℓ)² ℓ^(n/ℓ)(n/ℓ)!.
For prime p, equivalently A_p=p−1+(p!−p(p−1))/p². The p−1 exceptional orbits are affine matchings i→a i+b, a≠0, with stabilizer p; every other matching has trivial translation stabilizer. In particular the original p-state translation clock is just one class, not the full space.

## Converse
Reversing T_φ exchanges the score shores. Negation η:i→−i on each shore reverses its cyclic interval orientation, bringing the converse back to this family. Its matching is Jφ=η φ^-1 η. Thus the self-converse class count is the twisted Burnside average (1/n²)Σ_(u,v) #Fix(τ_v J(·)τ_(−u)). Set A=τ_vη, B=τ_uη. The fixed-point equation is φ=Aφ^-1B, equivalent via ψ=Aφ to ψ²=AB=τ_(v−u). As n is odd, each translation cycle length ℓ is odd. A square root of d disjoint ℓ-cycles is obtained by keeping some cycles with their unique internal square roots and pairing 2j cycles into j cycles of length 2ℓ (ℓ possible interleavings per pair). These choices exhaust all roots because a root commutes with its square. Therefore
 I(d,ℓ)=Σ_(0≤j≤d/2) d! ℓ^j/[(d−2j)! 2^j j!],
 SC_n=(1/n)Σ_(ℓ|n) φ_Euler(ℓ) I(n/ℓ,ℓ).
The twisted Burnside formula follows because each orbit preserved by J contributes exactly n² pairs (matching, group-element witnessing J-fixedness), and non-preserved orbits contribute none. Converse-merged class count is (A_n+SC_n)/2.

For prime p the formula is SC_p=(I(p,1)+p−1)/p. Exact small values (ordinary, SC, merged):
 p=3: (2,2,2);
 p=5: (8,6,7);
 p=7: (108,34,71);
 p=11: (329900,3246,166573);
 p=13: (36846288,43732,18445010).
Exhaustive permutation and canonical-shift replay independently verifies the first three rows (all 6+120+5040 matchings). This gives a literal 3→5→7 transition in a named tournament family; the global tournament class counts and Chan–Pak spectrum are different objects. In particular at p5 six of eight matching classes are self-converse; exactly one pair is chiral.

Three archive lenses: [prime-state toggle clock](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-class-toggle-cubes-and-hidden-pair-clock_20261215.md), [signed pair orbit](https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b), [ordinary/converse inversion](https://github.com/eliottcassidy2000/math/commit/1e470aea44dcca3ff493a68391c087a072731562). The [all-subgroup affine compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798557321933779) retains actual multiplicative order strata; here the translation-pair stabilizer gives a different exact decomposition. No prime-count or Moore existence claim.
