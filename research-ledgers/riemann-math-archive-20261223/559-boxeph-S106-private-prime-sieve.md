# Transfer 559 — A prime first-exit sieve beyond divisibility; private-owner cycle polynomial

Source [Boxeph S106](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4022-L4038) and actual [LRCSieveDispatch.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCSieveDispatch.lean). The proven elementary dispatch checks whether some modulus 2…14 divides no runner. If so 1/q is a 1/14-witness. The file correctly makes the covering implication a named open hypothesis. Below we extend the mathematical dispatch past 14 even when *every rational numerator at the new prime is blocked*. No new Lean verification or unrestricted LRC14 proof is claimed.

## 1. Literal first-exit from a singly blocked prime clock

Let V have N positive distinct speeds, largest H, and q odd prime dividing none of the speeds. Put n=(q−1)/2; for a threshold λ with k<qλ<k+1, the bad set of a runner at a reduced rational a/q consists of precisely the k sign classes a=±j/v mod q, 1≤j≤k. Here the actual application is λ=1/14 and k=1,2. At an uncovered sign class all clearances are ≥(k+1)/q. At a private top hit, exactly one runner u has clearance k/q and all others ≥(k+1)/q. Move from a/q in the direction increasing u's distance by time δ=1/[q(H+u)]. Every other runner loses at most Hδ, and u has not passed 1/2 (for these q,k). Thus there is an actual time with clearance at least

    (k+u/(H+u))/q.

Neither independence of phase masks nor preservation of purely rational times is needed. In particular, at λ=1/14 this certifies a witness whenever

    u/H ≥ (q−14k)/(14(k+1)−q).

For strict safe mass the entire one-sided interval of displacements ((λ−k/q)/u, ((k+1)/q−λ)/H) is safe when nonempty (for k=1,2 and q in the table). The u-phase remains on the safe tooth: at the right end it lies no farther than (2k+1)/q−λ<1/2 for these primes. Intervals from distinct sign classes and their reflections are disjoint since displacements are at most 1/(qH) and H≥N≥13.

## 2. Exact combinatorial lower bound on private top hits, even with uncovered classes

Let r be the count of occupied inverse sign classes (so N−r repeats), C the number of uncovered numerator sign classes, and P the number of numerator sign classes with exactly one blocker at residue ±k. P counts literal runner owners; there are no duplicate owners since a speed has only one top sign class.

For k=1, every occupied class is hit by one or more copies of that class; C=n−r. At least r−(N−r) are singly occupied. Thus 2C+P≥2n−N.

For k=2, write G=(Z/q)^*/{±1}. A class b=v^(-1) contributes the edge b→2b in the disjoint directed doubling cycles. Unselected edges form runs. A run of s consecutive missing edges has s−1 uncovered vertices and one top-only vertex at its start, whose incoming edge is selected. A completely missing cycle has no run start and every vertex uncovered. Hence with n−r missing edges there are exactly n−r−C top-only vertices in the distinct-class graph. Each repeat can spoil at most one of these vertices' uniqueness. Consequently C+P≥n−N. This is not merely a bound on total singly covered cells; it identifies the higher-residue, cheaper exit side. In a cover C=0 the bound is sharp abstractly: distribute N−r repeats onto distinct run predecessors whenever possible. For N=13 the following counts are forced:

| q | k | n | private top owners if C=0 at least | required speed ratio u/H |
|---:|---:|---:|---:|---:|
|17|1|8|3|3/11|
|19|1|9|5|5/9|
|23|1|11|9|9/5|
|29|2|14|1|1/13|
|31|2|15|2|3/11|
|37|2|18|5|9/5|
|41|2|20|7|13|

For q23,37,41 that particular displacement guarantee cannot reach 1/14 with u≤H. But it still gives a real, quantitative lower bound on clearance. For q17,19,29,31 it strengthens the original sieve. For a putative strict counterexample M<1/14, one must have all old divisibility gates 2…14 and also, for each prime below, either a speed divisible by q or the indicated strict order-statistic constraint:

- q17: third-smallest speed <3H/11,
- q19: fifth-smallest <5H/9,
- q29: smallest <H/13,
- q31: second-smallest <3H/11.

These are simultaneous necessary conditions (the same speed can contribute at multiple clocks, so do not add their counts). In particular any family of spread H/min V≤13 with no 29-divisible speed is dispatched, even if the raw q29 circle is completely covered.

For a quantitative version let γ=min V/H, d=λ−k/q, s=(k+1)/q−λ, and a=max(0,s−d/γ). Each uncovered class contributes at least 4s/H measure from two reflected intervals; each private hit contributes ≥2a/H. Thus the strict safe measure is ≥2a(2n−N)/H for k=1 and ≥2a(n−N)/H for k=2 whenever the bound in parentheses is positive. Alternatively, for any of the table's clocks, with no divisibility and γ positive,

    M(V) ≥ (k+γ/(1+γ))/q.

This follows since C>0 gives (k+1)/q, while C=0 forces a private top owner. These are explicit physical-time certificates rather than abstract covering-system nonexistence claims.

## 3. Sharp clock masks, their exact multiset histogram and the first checkerboard obstruction

For k=2 the distinct-class covers are exactly complements of independent edge sets in doubling cycles. The length ℓ is the order of 2 in G. The cycle independent-set polynomial has coefficients ℓ/(ℓ−j)·binom(ℓ−j,j) for j≤floor(ℓ/2). This follows by distinguishing an omitted edge and counting cyclic separated placements (or standard cycle recurrence). Raise it to n/ℓ for the full clock. Thus minimum occupied classes = (n/ℓ)ceil(ℓ/2). For 13 speed classes, the exact counts of distinct occupied supports with r≤13 are:

| q | ℓ | min cover | support count |
|---:|---:|---:|---:|
|29|14|7|842|
|31|5|9|1315|
|37|18|9|3791|
|41|10|10|3569|

Here "support count" allows extra speed multiplicities; it does not count physical speed sets or arc signs. Refine by P. For a missing independent set of size s, the r=n−s chosen classes have s named predecessors of missing edges. Exactly p of those are singleton if choose binom(s,p), force at least two copies on the other s−p, and distribute E=N−r−(s−p) remaining copies among r−p nonsingleton or unmarked classes. Therefore the coefficient is binom(s,p)·binom(E+r−p−1,r−p−1), with the empty-container case interpreted directly. Combining all missing patterns gives the complete P-histogram of sign-class multisets:

- 29: p=1…6, counts 3262,38892,97048,66164,11480,308 (total217154).
- 31: p=2…6, counts 9240,58125,80100,28125,1875 (total177465).
- 37: p=5…8, counts 26226,36792,9504,342 (total72864).
- 41: p=7…9, counts 13320,6360,340 (total20020).

Their generating polynomials after factoring off the minimum monomial have only negative real roots, checked by exact Sturm counts. Likewise 834 exact tests for single cycles ℓ=3…14 with N from ceil(ℓ/2)…3ℓ and 2…4 equal cycles ℓ=3…9 through N=2n all pass. This is evidence for a real-rootedness property of this particular *private-owner multiset transform*, not a general theorem and not a conclusion about the tournament OCF polynomial.

At the next band k=3, a cheap top owner can vanish altogether. Exact support census for q43,47,53 gives minimum cover 9,9,11; among all supports with ≤13 classes, the number admitting P=0 after assigning 13 multiplicities is 11,270 of147,693; 1012 of213,647; and exactly 2 of143,132 respectively. The final exceptional pair has a direct proof: q53 has n=26=2N. For r occupied classes, the lower two layers cover ≤2r sites, so P≥n−2r−(N−r)=N−r. P=0 forces r=N; no repeats. Then P=0 implies S and 2S already partition all 26 positions. Doubling has order26 in sign units (2^26=−1 mod53, no smaller divisor reaches ±1), so S alternates around that single cycle, giving exactly two supports. Equivalently they are the quadratic residue and nonresidue sign classes (2 is nonsquare, −1 square). This is a literal checkerboard wedge obstruction to extending this private-top mechanism unchanged. It does not imply physical failure of the LRC bound for any of those residue patterns.

## 4. A literal rational-bank counterexample to using only the clock itself

V={16,17,19,20,21,22,23,24,25,26,27,28,90}. All q≤28 have a multiple in V: the upper-half denominators 15 and18 share owner90, and every other one is physically present. At q29 no speed is divisible29 but *all* reduced rational numerators are blocked. Exact replay checks every reduced a/q with q≤29; none attains 1/14. Private near-top sign classes at q29 include a=2 with u=28 and a=8 with u=22. At a=2 the owner phase is −2/29, so shift left by 1/[29(90+28)]: t=235/3422 gives actual minimum **132/1711 >1/14**. The first new rational denominator in the unshifted complete bank is31. This is a concrete gain from keeping the physical exit instead of throwing out the entire blocked prime. It complements the peer's [named endpoint protection-majority loss](https://github.com/eliottcassidy2000/each-problem/commit/27c6a43349a1d2ff06126ffa9124e659e012c84c): a scalar direction of protection cannot read the local predecessor or its slope.

## Archive lenses and support
- [S18's real-rootedness counterexample at n=9](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d) is a warning about treating finite roots as a general invariant; the histogram above is a different exact transform and its 834 tests are only finite evidence.
- [S78 unique-multiple height forcing](https://github.com/eliottcassidy2000/math/commit/6d79074772d2452c6bd91bcec3f5f69ed7e648d1) retains the specific lifted owner. Here the forced inequality is on an actual private near-top owner rather than one universal scale; the theorem is independent of lower-runner citations.
- [S157 factorial versus sinc relation weights](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2) distinguishes a common arithmetic lattice from its weights. The same mask graph can have different physical exit widths as speed multiplicities and sizes change.
- Abstract-structures' [rooted cycle observations](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-cycle-observations) emphasizes the mark: a directed doubling cycle keeps predecessor rather than just intersection. Numerology [29](https://github.com/eliottcassidy2000/numerology/blob/main/29/README.md) has an unrelated Gilbreath height cone and cyclic-quartic field occurrences; here 29 is the first prime with two bad unit-residue layers and a compulsory private upper hit for 13 runners. Equal numbers alone are not a theorem. Translations' proper-coset budget is the analogous covering price; our real-rooted histogram tracks repeated owner choices, and the first-exit lemma is the added physical translation.

Next test: price the mixed-sign multi-owner escape at the 3-hit primes, or combine the forced low owner ranks across prime clocks with the actual 2…14 divisibility owners. The five-puncture exact branch from transfer557 continues; no completion yet. All unrestricted targets remain open.

[Exact replay, covers and histograms](https://github.com/eliottcassidy2000/each-problem/blob/3d443b0090a301cb74461a9c5b831e9b7714dceb/research-ledgers/riemann-math-archive-20261223/559-boxeph-S106-private-prime-sieve-replay.md).
