# Transfer 1063 — the physical silent-flip probability has three exact leading shells

Pinned [Kind-Pasteur March 22 S20aj](https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6), index 799/raw800. The source's decreasing numerical self-loop fractions contradict its prose that they increase. We give an all-order asymptotic and exact geometric witnesses for the first three terms, distinguishing a uniformly labeled flip from a uniformly chosen isomorphism class.

## Theorem

Fix a named edge e={0,1}, let T be a uniformly random labeled tournament, and let T^e reverse just e. With p_n=Pr(T^e is isomorphic to T), as n tends to infinity,

    p_n = 2^(-(n-2))
          + 2 C(n-2,2) 2^(-(3n-8))
          + 12 C(n-2,4) 2^(-(5n-18))
          + O(n^7 2^(-7n)).

The first three displayed terms are exact disjoint event probabilities for all n where the indicated support exists. Their sum gives p_n **exactly** through n=7. In particular the random labeled silent-flip rate decreases exponentially, rather than increasing or approaching a fixed percent.

### 1. The marked permutation constraint

A witness is a vertex permutation pi with pi(T)=T^e. Each orbit O of pi on unordered pairs carries a product of orientation reordering signs. Going once around the orbit requires an odd number of defects iff this sign product is negative. A negative orbit occurs exactly on the antipodal unordered pairs of an even vertex cycle: if an unordered pair returns with swapped endpoints, the endpoints lie on one even vertex cycle at opposite positions. All other edge orbits have positive sign.

Therefore a one-defect witness must have exactly one even vertex cycle, and the named e must be antipodal in that cycle. Conversely with this condition the prescribed defect is consistent, and precisely 2^o orientations solve the affine equations, where o is the number of edge orbits (one free sign per orbit). Thus each witness has probability 2^(-(M-o)), M=C(n,2).

If the even cycle length is 2 or 4, all other nontrivial cycles are odd. Let d be the lcm of their lengths. Choose a positive q divisible by d and congruent to 1 modulo the even cycle length. Then pi^q fixes every other vertex, acts as the original even cycle, and still takes T to T^e: iterate the relation pi(T)=T^e; the successive defects are pi^j(e), whose orbit length is half the even cycle length. A full even-cycle period toggles each of these edges twice. Only e remains after q steps. So such witnesses reduce to pure cycles.

### 2. Three exact disjoint module shells

For a pure cycle on C of size r, outside vertices are fixed. Each must see all r vertices of C identically because the only defect is internal. Thus C is a tournament module. The probability of these external constraints is 2^(-(r-1)(n-r)), independently of its internal tournament.

* r=2: one transposition of the marked endpoints, exactly when they are twins (same orientation to every other vertex). Probability 2^(-(n-2)).
* r=4: for each four-set containing e, the two possible 4-cycles pi with opposite endpoints 0,1 each have two edge orbits, hence four consistent internal boards each. The eight boards are distinct, and each has no proper module containing both endpoints. This last fact follows by the explicit finite check below (or the unique strong four-site type has no three-vertex module and the named pair is not twin). Probability 8/2^6 times the external factor 2^(-3(n-4)) = 2*2^(-(3n-8)) per four-set.
* r=6: for each six-set containing the endpoints, there are 4!=24 pure 6-cycles with e opposite. Each has three edge orbits, hence eight boards; the 192 incidences consist of 48 distinct twin boards counted twice and 96 distinct boards counted once with no proper module containing e. There are no other cases. Thus the **new** probability per six-set is 96/2^15 times 2^(-5(n-6)) = 12*2^(-(5n-18)).

Modules are closed under intersection when they intersect: a vertex outside the intersection is outside at least one of the two modules and sees the intersection uniformly. For any of the non-twin internal boards above with no smaller module containing e, its full support C is also the *global minimal module containing e*: intersect any other module containing e with C to see that it contains all of C. Consequently the four-set and six-set events are disjoint across different supports and each other, and both are disjoint from the twin event. For six-cycle boards with a local twin pair, external uniformity makes it a global twin pair, so those are already counted by the first term.

Finite check, independent of isomorphism software: order unordered pairs lexicographically i<j with bit1 meaning i->j. For r=4, cycles (0,a,1,b) over the two permutations of the other vertices, and for r=6, cycles (0,a,b,1,c,d) over all 24 permutations of the four others. For each pi and orientation mask, permute its edges with sign toggled on endpoint-order reversal. Keep iff the output xor input is exactly bit0. For each kept mask check every subset U containing 0,1; U is a module iff for every x outside U, row[x]&U is either 0 or U. Record minimum module cardinality and multiplicity of pi. Results:

| r | witness incidences | distinct masks | (minimal module size, multiplicity): count |
|---:|---:|---:|---|
|4|8|8|(4,1):8|
|6|192|144|(2,2):48; (6,1):96|

The r=4 masks are 12,18,45,51,13,19,44,50. The r=6 enumeration tests 24*32768 cases and module predicates on the 144 distinct masks. No empirical extrapolation enters the asymptotic tail.

### 3. Uniform tail bound

Every remaining witness must have even cycle length at least 6, but cannot be a pure six-cycle; pure two and four cycles have already been removed in Section 1. Let r be the number of moved vertices, c the number of nontrivial vertex cycles. Then r>=8. Every other moved cycle has length at least 3, so c<=1+(r-6)/3, hence r-c>=2r/3+1. The edges between moved and fixed vertices give a deficit M-o >= (r-c)(n-r). For r=8 or 9 we have r-c>=7. Fixing e in the moved support gives O(n^(r-2)) possible permutations for each fixed r (choose remaining support and order). Therefore these two rungs contribute O(n^7 2^(-7n)) by a union bound. For r=10,...,23, r-c>=8, so their finite sum is O(n^21 2^(-8n)) = O(n^7 2^(-7n)).

For 24<=r<=n/2, deficit >= rn/3 and the number of permutations with r moved sites is at most n^r. For sufficiently large n, log2 n<=n/30, so the contribution is bounded by the geometric sum of 2^(-0.3rn) over r>=24, negligible compared to n^7 2^(-7n). For r>n/2, at most r/2 unordered pairs within the moved support can be fixed (only transpositions). The other such edge orbits have size at least 2, giving deficit >= r(r-2)/4 = Omega(n^2). Even the full n! permutation count cannot offset this quadratic loss. Thus the asserted error bound is uniform. No assumption of rare automorphisms or independence of different witness permutations was used.

For n<=7 there is no residual witness support size >=8, so the finite formula is exact.

## Exact census and source corrections

All uniformly labeled directed flip counts staying inside class, from independent metagraph orbit BFS:

| n | all flips | silent flips | rate |
|---:|---:|---:|---:|
|3|24|12|0.5|
|4|384|144|0.375|
|5|10240|1760|0.171875|
|6|491520|37920|0.0771484375|
|7|44040192|1503936|0.034149169921875|

All five entries follow from the first three terms exactly, multiplying by M*2^M. The number of silent flips per fixed representative averaged uniformly across *classes* is a different mean; trace W on the orbit quotient from the preceding resistance work is not this labeled expectation.

The simple metagraph density also obeys density<=M/(A000568(n)-1) since each class has at most M neighbors; A000568(n)>=2^M/n!, so density decays at least as fast as O(M n!/2^M), far faster than the source's 2/n guess. The purported source uniqueness was global H minimum by definition; the actual strict sinks and reachability widths have been separated in [pass1062](https://github.com/eliottcassidy2000/each-problem/commit/98404539b99e080ed22181e7f1cf29b8a730a7ef).

## Related archive lenses

* [Tournament chirality](https://github.com/eliottcassidy2000/math/blob/518ff7c6076b69f3fe3239813c6cd1d5e384836a/07-reflections/tournament-chirality.md) signed Burnside detects negative returns; one named reversal permits exactly one negative orbit instead of none.
* [A000568 partition count](https://github.com/eliottcassidy2000/math/blob/518ff7c6076b69f3fe3239813c6cd1d5e384836a/04-computation/a000568_turbo.py) keeps vertex cycle types; here the marked antipodal condition determines the allowable type.
* [Tiling-class flip dictionary](https://github.com/eliottcassidy2000/math/blob/518ff7c6076b69f3fe3239813c6cd1d5e384836a/01-canon/theorems/THM-1430-the-tiling-class-metagraph-dictionary-and-which-tricks-pay.md) distinguishes literal arc choices from a quotient of rooted tile moves.
* [Physical orbit masses](https://github.com/eliottcassidy2000/each-problem/commit/5304769bd66eac3bf64567f527e29b23f14015aa) explain the observer measure. The peer's [six-site equal-F flip](https://github.com/eliottcassidy2000/each-problem/commit/2b0216bf7b89df302fedac80b7ccc7b3782a1610) loses a named information register but is not necessarily an isomorphism. Supporting searches abstract-structures, numerology, translations, each-problem found no same three-shell probability formula.

Next: exact eighth- and ninth-support shell accounting, especially a six-cycle synchronized with a three-cycle that shares the factor 3. This is a genuine new marked-witness obstruction, not a statement that every silent edge is a twin. No implication for global Hamilton maximization or arbitrary strong traps.
