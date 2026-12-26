# Transfer 562 — Primitive finset normalization, exact recursive dilation tariff, and three-substitution inverse

Source [Boxeph S109](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3982-L3995) and actual [LRCFinsetBridge.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCFinsetBridge.lean). The latter explicitly labels historical INVcov refuted, and the replacement ResidualINV equivalent (with the cited lower-runner bridge) to LRC14. Shift/reindexing closes only the representation gap. We give a quantitative primitive-set reduction that is not just a restatement, and an unconditional three-substitution extension to [transfer561](https://github.com/eliottcassidy2000/each-problem/commit/37848f6f67ab0292f8501990a4730446d089493d).

## 1. Normalize first, then read the divisor rows

For a nonempty finite positive integer set V, g=gcd V, U=V/g, the map t↦gt mod 1 is onto the circle. Therefore M(V)=M(U), and every actual witness for U lifts to t/g for V. A divisor-covering test belongs to U, not V: the doubled AP that refutes INVcov has exactly the same maximum as the undilated set. The finset target is equivalent to its primitive version, without using INVcov. The following scale tariff operates on that primitive representative.

## 2. A conditional bounded common-divisor theorem for an arbitrary core of at least seven speeds

Suppose V is a primitive 13-set with M(V)<1/13 and C⊂V is a core of 13−r speeds divisible by d, 1≤r≤6. Assume only that every proper enlargement of C by outsiders, after dividing out a common divisor, has a 1/13-witness. This follows from the `LRCUpTo13` premise used throughout the original Lean reduction, but is also a local hypothesis that can be independently verified on a family. We obtain the following exact necessary scale banks, without assuming AP shape:

| r | candidates generated | order tuples retained | number of possible scales | maximum d |
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|3|2|2|2|
|3|11|5|4|4|
|4|117|21|9|14|
|5|4,522|206|26|63|
|6|1,007,581|18,405|139|1,120|

Here “retained” means passing all abstract duty conditions, not realized by an actual low-clearance V. The table is an exact finite necessary condition; it never asserts that every surviving tuple covers.

### The named dilution witness and all-subset inequalities

Name the r outsiders w_i and set q_i=d/gcd(d,w_i). Primitivity implies lcm(q_i)=d. For a chosen subset J of already absorbed outsiders, Q_J=lcm_{j∈J} q_j (empty lcm 1), and D=d/Q_J. All absorbed speeds and the original core are divisible by D. A λ-safe point of that normalized core (λ=1/13) has D lifts to actual time; across those lifts the unabsorbed runner i has uniformly spaced phases of order v_i=q_i/gcd(q_i,Q_J). The strict bad interval of length 2/13 covers at most ceil(2v_i/13) of its v_i equally spaced phase residues, regardless of the shift. Thus if any proper J has total bad fraction less than one, an actual common safe lift exists, contradicting M(V)<λ. The exact necessary condition is

    Σ_{i∉J} ceil(2v_i/13)/v_i ≥ 1   for every proper J.

All denominators divide D, so this can be tested by integer multiplication by D. In particular for a one-outsider remainder, its reduced order must be 1; equivalently each prime-power maximum dividing d occurs in at least two original outsider orders. This is related to prime supplier marks, not merely their aggregate product. No independence is assumed in summing the upper bounds; the inequalities are necessary only.

### Why finite, and the exact recursive predecessor compiler

With r unabsorbed outsiders, at least one of their orders must be in E_r={q≥1: r ceil(2q/13)≥q}. Because r≤6 and ceil(2q/13)<2q/13+1 except equality where the strict upper bound still holds, this set is finite, q≤floor(13r/(13−2r)). The six maxima are 1,2,3,8,20,72. One can repeatedly absorb a small reduced order to get the crude scale bound product of these maxima (up to 69,120 for r6). The all-subset inequalities are much stronger.

If an original order q lies in E_r, remove that outsider. The remaining reduced orders b_i=q_i/gcd(q_i,q) must form a tuple passing the r−1 inequalities; this follows by taking J containing the removed label. Conversely every possible parent of that child has q_i=b_i g_i with g_i|q and gcd(b_i g_i,q)=g_i. Enumerate those divisors for every child and every q∈E_r, sort the resulting tuple to identify label permutations, and test all subset inequalities. This is a complete recursion for the abstract conditions, with no arbitrary cutoff. The output above includes r6 (one million candidate tuples). Independent direct divisor-product enumeration through r5 agrees exactly.

For clarity the r3 tuple list is precisely (1,1,1), (1,2,2), (2,2,2), (2,4,4), (3,3,3); hence d6 from the simple product cap is already excluded. At r4 the possible d are 1,2,3,4,6,7,8,9,14; the largest 14 occurs only at (7,7,14,14). At r5 max63 and r6 max1120 are attained in the abstract necessary bank, not yet physical examples.

## 3. A genuine finite-height reduction for any bounded seven-site normalized core (conditional)

If the normalized core maximum B=max(C)/d is bounded and r≤6, the preceding tariff bounds its absolute physical height by B times the corresponding max d. The missing r speeds can also be finitely bounded for a hypothetical counterexample at the actual λ₀=1/14, under the lower-runner premise. Use λ=1/13 for the intermediate width constraints. With k remaining speeds (k≥2), the current core has 13−k distinct speeds, so M_core≥1/(14−k). With largest current speed H, its weak λ-safe interval has width at least

    ℓ ≥ 2(k−1)/(13(14−k)H).

The union duty discrepancy of k cutters, each ≥u, implies u≤22k/[13(13−2k)ℓ] as in transfer561. Thus the next smallest cutter is at most c_k H, c_k=11k(14−k)/[(13−2k)(k−1)]. Sort the outsiders physically and apply recursively; since c_k>1 the new H is at most c_k times the old. At the last cutter W, if W≥13H then the original valid conditional descent bridge gives 1/14-loneliness, so a genuine strict failure requires W<13H. Combining gives the explicit height cap

    max V ≤ B·D_r·13 ∏_{k=2}^r c_k,

where D_r is the exact maximum d in the table. This is finite for every normalized core of bounded height with at least seven named speeds, rather than for one arbitrary global H. For r6 it is ≤B·1120·(8843632512/7). It can be sharpened enormously by computing actual intervals rather than universal Lipschitz lengths. Unlike the old ResidualINV equivalence, this is an actual conditional finitization: the unknown normalized core shapes must still be bounded or handled structurally. Seven missing speeds give duty sum >1; this proof stops there. No unrestricted LRC14 conclusion.

## 4. Independent unconditional three-substitution theorem for dilated 13-APs

Let primitive V be a 13-set covering every divisor modulus 2…14 and having M<1/13. If it contains at least ten members of d{1,…,13} for any positive integer d, then **V={1,…,12,182j}**, j positive integer. Thus the inverse slice from transfer561 now extends to three arbitrary omissions and replacements, at every height and without assuming a pinned peak. This particular result does not consume `LRCUpTo13`; its needed small-core tests are proved below.

Fix T⊂{1,…,13}, |T|=10. Two exact auxiliary certificates:

(A) Every 12-set T with two arbitrary distinct positive additions has a 1/13-witness. (B) Every 12-set 2T with two additional distinct odd speeds has a 1/13-witness.

Use all 286 T's, compute the actual closed weak λ-safe intervals, and order additions by speed. For k=2 remaining, the centered primitive width bound caps the next speed by 22k/[13(13−2k)ℓ], with longest current positive-length safe component ℓ; the last by 2/(13ℓ). If width zero occurs before completion, retain wildcard. Otherwise if the added speed exceeds the bound it cannot kill the entire good interval. This proves all-height sufficiency of the finite branch. The auxiliary scans find no killed full interval and no early wildcards: (A) 3177 terminal tests, caps61,44; (B) 10728 tests, caps122,50. Consequently partial 10- or 11-cores contained in the first auxiliary family also have a λ-witness.

### Unconditional reduction to scales 1,2,3,4

If d>1, at least one outsider is not divisible by d. If exactly one, the other twelve are d times an (A) core; its λ-safe point has lifts with nontrivial outsider order, so one survives. If exactly two, the eleven-member normalized core is contained in an (A) 12-core. A shifted grid of order q≥3 has strictly less than 1/2 of its points bad (2/13+1/q<1/2); q2 has at most one half. Thus only both q2 can possibly kill every lift, forcing d=2 by primitivity.

If all three are nonmultiples, each order q≥3 has bad fraction ≤1/3, with equality only q3: q3,4,5 check directly and q≥6 follows from 2/13+1/q<1/3. So if no order2, all three must have order3 and d=3. If exactly one order2, fix a surviving parity of lifts for that runner. The other orders reduce to q/gcd(q,2); they are at least2. For both to kill that surviving fiber, both reduced orders must be2, by the two-grid union bound; hence original orders 2,4,4 and d=4. If all three order2 then d=2. Finally if precisely two order2, those two w and the ten base speeds are divisible by d/2; after dividing, their 12-set is 2T with two odd additions, covered by (B). The third outsider is not divisible by d/2, so one of its lifts survives from that new λ-safe point. This excludes the remaining unbounded order pattern. The case analysis applies for positive d; gcd primitiveness rules out all outsiders divisible by d at d>1.

### Literal scans at d=1,2,3,4

For each d and each T, use the same exact width recursion but now add three arbitrary distinct positive speeds, in physical increasing order (they need not exceed the base maximum). The last runner must pay the LCM of still uncovered modulus rows and produce a primitive set, and all retained λ-safe points must actually be killed strictly. The output is:

| d | counts from initial cores through complete finite tests | largest caps (first/second/third) | finite strict hits | distinct wild cores |
|---:|---|---|---:|---|
|1|286,8096,52095,6551|118,161,272|0|1…12|
|2|286,19152,228892,200523|237,322,544|0|2(1…12)|
|3|286,30243,544866,111955|355,483,816|0|3(1…12)|
|4|286,41339,1000250,1413317|474,644,1088|0|4(1…12)|

Each wild core appears 66 times from alternative T choices, but is always the displayed 12-speed AP with only one outside speed remaining. For d>1 a primitive extension then has outsider not divisible by d, so transfer558 exact AP-core classification gives M=1/13; for d1 its only covering strict extension is last speed 13m with m divisible by14. This completes the claimed three-substitution theorem at every height. No bounded-d or bounded-speed empirical assumption is left inside this slice.

A four-substitution physical scan is in progress, using the 21 conditional order tuples rather than all scales through 48; no claim for its full result. The prior H128 general primitive covering census also remains pending.

## Archive lenses and links
- [S568 floor-tight-transversal program](https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1): the archive correctly distinguishes the measure-zero category from actual counterexamples. Our strict 1/13 domain is larger and admits dominant towers; the representation bridge is not the mathematical step.
- [S394 translation-invariance triage](https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019) observes that Freiman doubling cannot see translation of the origin. Here the common-divisor and proper-subset reduced orders explicitly retain the origin and all removed factors.
- [S289 capped spectral envelope](https://github.com/eliottcassidy2000/math/commit/d0fada1ff14eb05e8564a4580293eec36e47c9cd) makes a per-core finite residual interval; our scale tariff bounds the normalized dilation before invoking width. It is complementary to, not a proof of, the broader analytic inverse.
- Abstract-structures' [fixed-short fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) warns that different gluing intervals in the same coarse fiber may not overlap; here bad fractions are bounded on the literal common D-lift fiber rather than assigned independent arbitrary phases. Numerology 14 logs the period-14 characteristic-seven ambiguity; our max scale14 at r4 comes from precisely (7,7,14,14), a named divisor tariff, not a Hasse-jet identity. Translations' proper-coset budget guides the all-subset coverage condition: it is necessary but we still need actual interval width or a physical lift to prove existence.

Next tests: close the four-substitution physical bank; derive simpler analytic inequalities implying the all-subset order constraints; seek bounded normalized seven-site core families covering the genuinely remaining primitive domain. This is not LRC14, and does not resolve the other unrestricted conjectures.

[Exact replay code and outputs](https://github.com/eliottcassidy2000/each-problem/commit/67f17351a46eea9c5a1e1c521cbb6bc675c0caff).
