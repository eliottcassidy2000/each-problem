# Transfer 538 — exact gcd-stratified rational blocker cost, through six owners

Source [opus S375 / THM-1110](https://github.com/eliottcassidy2000/math/commit/c2785528fcb887919f38b14decede54691d30218). Its q=15 counterexample and forbidden window are correct; the stated counting theorem accidentally assumes unit speeds even though its hypothesis merely excludes multiples of q. Here is the repaired bound globally, and an all-order-in-q classification of the exact set-cover cost through six speeds.

## 1. The effective modulus (not the ambient modulus)

Write U(q) for the units mod q, W(q) for the residues at distance strictly below q/14 from zero, k(q)=|U(q) intersect W(q)|, c(q)=k(q)/phi(q) for q>=2. Thus k(q)=2 times the number of positive units below q/14 and c(q)=0 at q<=14. For v not divisible by q, let d=gcd(v,q), R=q/d, a=v/d (unit mod R). Then
    ||vu/q||=||a u/R||.
Reduction U(q)->U(R) is surjective (CRT or prime power coordinates), with every fiber size phi(q)/phi(R). Hence the exact bad numerator fraction is c(R), independent of a but not independent of d. The bad set itself is the inverse image of the translate a^(-1) W(R) intersect U(R). This proves the sound counting theorem: if sum_i c(q/gcd(v_i,q))<1 then a safe reduced numerator exists. With q=90 the archive uses c(90)=1/12; a nonunit can instead achieve c(18)=1/3. In fact the primitive set {1,5,25,35} blocks q90 entirely, with no multiple of 90. Thus the archived s<=11 guarantee at 90 requires all speeds units.

## 2. Global extrema, exact finite arithmetic bank

For any r>=2 the number of units strictly between 0 and r/14 is
    sum_{d|r} mu(d) (ceil(r/(14d))-1).
Each parenthetical differs from r/(14d) by a number in [-1,0). Exactly half the nonzero Mobius coefficients are of either sign, giving
    |c(r)-1/7| < 2^omega(r)/phi(r).
Consequently all r>14 with phi(r)/2^omega(r)>=42 satisfy 1/11<c(r)<1/6. Every possible extremum or equality at a fraction >=1/6 thus lies in the exact bank phi(r)/2^omega(r)<42.

This bank is finite constructively: phi(r)/2^omega(r)=product p^(e-1)(p-1)/2. The factor from p=2 is at least 1/2, the factor from 3 is at least 1, and all other factors exceed 1. Generate odd prime powers while their product stays below 84, then add powers of two and retain values below 42. Any odd prime must be below 169 because even the smallest possible 2-factor gives (p-1)/4<42. This is an exhaustive multiplicative bank of 514 r>=15, maximum r=5610, not a search cutoff in r. All counts use rational arithmetic.

The results:
- c(r) minimum 1/12 only at r=90; maximum 1/3 only at r=18.
- The only c(r)<=1/11 are r=23 (1/11) and r=90 (1/12).
- max_{r|q,r>1} c(r), for q>14, has minimum 1/11 uniquely at q=23, since q90 has divisor18. Hence the strongest possible *uniform per-speed counting* guarantee under nondivisibility alone is ten speeds at q=23 (eleven only for all units at q=90). It never proves all 13 speeds.
- For any q>14 there is nevertheless a block using at most 13 speeds, e.g. [1..13] since its sole lonely reduced denominator is 14. This is a construction, not an inference from an incorrect lower bound on cost.

## 3. Exact least cost C(q) with no speed divisible by q

C(q) means the least number of nonzero speed residues whose bad sets cover U(q), with no global gcd-one requirement yet. For every q>14 the following disjoint hierarchy is exact (use the first matching row):

| minimum cost | divisor condition |
|---|---|
| 3 | 18 divides q |
| 4 | one of 15,16,20,24,30 divides q |
| 5 | 22 or 50 divides q |
| 6 | one of 21,26,28,33,35,39,46,57,77,91,102 divides q |
| >=7 | none of the above |

Details. A blocking cover at cost 3 must use three disjoint sets each of mass 1/3, so all effective moduli are 18. At 18 the antipodal quotient U(18)/{+/-1} has three members, each covered by a singleton translate. Lift the cover to every multiple. Conditional on not having cost3, the maximum individual mass is 1/4, with equality exactly at 15,16,20,24,30 by the bank. At each the bad window is just one antipodal unit class and there are four classes, giving the exact next row.

If neither cheap case occurs, the maximum is 1/5, exactly at effective moduli 22,33,44,50. At 22 five singleton classes cover. At 50 the window in the quotient is {1,3}; multiplication by 3 has order ten there, so the five alternate edges tile the quotient. At 44 the divisor22 already works. At 33 the bad quotient window is {1,2}, and multiplication by 2 has order five on the ten unit classes. Its graph has two odd 5-cycles, so at least six edges are necessary and sufficient. On a q with no cheaper divisor and no 22 or50 dividing q, all five masks would have to lift from this very modulus 33, so they cannot tile either. This proves cost5 exactly.

For cost6, remove every effective modulus divisible by a cheaper divisor. The remaining candidate effective moduli of mass >=1/6 are in the 514-card bank. Exact cover checking gives the eleven minimal successful divisors in the table; their literal cover lists are in the replay. Among the remaining possible effective moduli not divisible by these successful ones there are exactly six: 65,74,76,143,186,190. Each has mass precisely 1/6 and none can tile its own quotient with six translates. To get a six-cover on a q outside all cheaper and six-menu multiples, every mask must therefore come from this six-member residual bank, all masks pairwise disjoint. For every pair of distinct residual moduli R,S, either their lcm already contains a successful divisor, or the projection of at least one of the two forbidden unit windows onto U(gcd(R,S)) is surjective. This finite pair statement is checked exactly in the replay (the nontrivial example 65,143 projects to U(13), and the 143 window fills it). Consequently their lifted translates must intersect by CRT, contradicting disjointness. All six masks would have to come from one residual modulus, impossible by the earlier exact cover check. This closes the sixth row globally.

The finite cover algorithm keeps U(q)/{+/-1} in a bitset; masks are explicit (including all gcd strata). Remove contained masks (for cover with at most k only), choose an uncovered atom, branch over every mask containing it, decrement k; prune when k times maximal remaining mass is smaller than remaining atom count. Cache the remaining mask and k. Exhaustion is exact because every cover must cover the chosen atom. This is not a heuristic or a claim that counting alone suffices.

## 4. Primitive equality at costs 3,4,5

Let C_prim additionally require gcd of the positive speed lifts to equal one. Always C(q)<=C_prim(q)<=C(q)+1 (add a unit spectator, unless already primitive). At cost3 exact equality only q=18, since all three effective moduli must be 18.
At cost4 and cost5 the equality menus are exact:
    primitive C=4 equality: 15,16,20,24,30,48,60
    primitive C=5 equality: 22,44,50,66,132
Here equality refers to C_prim=C, not a claim that every other q has higher than five. In these cases every mask has exactly mass 1/k so they form partitions; their effective moduli lie in the quarter/fifth menus. A primitive list necessarily has lcm of effective moduli equal q, as gcd(q,v_1,...,v_k)=q/lcm(R_i). Thus only divisors of the lcm of the menu need checking; require exact pairwise-disjoint masks AND gcd of the recorded gcds equal1. The replay gives complete finite checks and explicit witnesses. Conversely gcd(q,v_1,...,v_k)=1 can be made actual gcd1 by adding q multiples to one speed: choose that lift to be coprime to the gcd of the other lifts via CRT for primes not dividing q; for primes dividing q the condition already excludes a common factor. This proves real primitive attainability. Cost6 primitive equality not classified.

## 5. Audit and connections

The q15 archived witness is verified; q90 corrected primitive example verified; 31,125 direct effective-modulus checks through q250. The exact cost and primitive masks are additional to those checks. At q33 the counting lower bound is 5 but true cost6; a concrete tolerance threshold from an odd cyclic partition, not the 13/7 aggregate. No fixed-q counting theorem implies unrestricted LRC, as transfers 536–537 show.

Three fresh archive lenses:
- [T(r)ienerment orbit formula](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60) gives a gcd/lcm orbit census per named pair; the actual effective modulus here is another projection-fiber count.
- [Fibonacci resonance/no-revisit distinction](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) distinguishes independent modes from literal nonrepeat constraints; q33 similarly requires a physical odd orbit partition rather than the right cardinality.
- [Rotational 4-subset census tangency](https://github.com/eliottcassidy2000/math/commit/ca93390b932d56bd4e81288e75380d6617c99875) gives one isolated exact equality rather than a presumed identity. Here the global extrema 18/90 are similarly exceptional, by a finite exhaustive arithmetic bank and a uniform error fence.

Peer [Gauss's gcd-sensitive merging histogram](https://github.com/eliottcassidy2000/each-problem/commit/5acdfe104d4a423f7a5f3c929027327c77a8ca75) retains literal diagonal phase labels; our projected bad windows require the common gcd to decide disjointness. Also note Lagrange's newly reported upper Q<=5p for the *named* [1..13] mod-p family: it extends transfer 537's lower construction but does not affect the general simultaneous blocker problem; we have not independently replayed its full normalized clause bank.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) supplies the reversible-vs-partial-observation distinction: the gcd quotient determines the local bad mass, and two named reduced windows are needed for actual compatibility. [Numerology 90](https://github.com/eliottcassidy2000/numerology/tree/main/90) records an unrelated seven-label gcd cap; here 90 is the unique smallest unit-window fraction and emphatically not the unrestricted best clock. [Translations](https://github.com/eliottcassidy2000/translations) separates exact grid coverage from an analytic existence statement. The next target is sharp seventh-cost classification, which may need genuine mixed-modulus tiling rather than solely divisor spectra, and primitive equality at six. Unrestricted LRC remains open.
