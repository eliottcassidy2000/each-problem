# Transfer 2275: arithmetic-progression blockers, sharp pair CRT tariff and genuine triple obstruction for rational cluster centers

Source [codex June19 S18](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd), actual [modular recurrence script](https://github.com/eliottcassidy2000/math/blob/85b10bb3c04f5f74af2c524ea20d435c0c769cfd/04-computation/lrc14_modular_recurrence_probe_codex_s18.py), [reflection](https://github.com/eliottcassidy2000/math/blob/85b10bb3c04f5f74af2c524ea20d435c0c769cfd/07-reflections/lrc14-modular-recurrence-address-codex-s18.md), [HYP-2598](https://github.com/eliottcassidy2000/math/blob/85b10bb3c04f5f74af2c524ea20d435c0c769cfd/05-knowledge/hypotheses/HYP-2598-lrc14-universal-center-survivor-sequence.md), and accompanying [THM-540](https://github.com/eliottcassidy2000/math/blob/85b10bb3c04f5f74af2c524ea20d435c0c769cfd/01-canon/theorems/THM-540-lrc14-perturbed-unit-wall-first-branch-criterion.md) and its actual computational replay read. The original mod 30/210 addresses were not unconditional cluster witnesses; we find shape-cardinality and *joint* sufficient criteria at the same denominators, beyond the universal mod-6 skeleton. This is a statement about the existing two-phase reservoir scheme, not unrestricted physical Lonely Runner.

## 1. The missing progression is an exact cluster test

Let P be a subset of {1,...,13}, and E a nonempty finite set of integer offsets (with arbitrary translation, chosen to have min E=0 and max E=R). The archived *pure cluster good set* uses a largest-circle-gap threshold >2/7, stronger than the >1/7 threshold for ordinary strict-safe shifts at level1/14. We work throughout with the source's >2/7 predicate; we do not assert it is necessary for ordinary strict-safe cluster placement.

At a reduced center t=a/b with 2≤b≤13, all P speeds are strict-safe at level1/14 iff no v in P is divisible by b. This holds independently of the unit numerator a because a nonzero residue has circle distance at least1/b>1/14.

Set h=floor(2b/7). For b=2,3 every nonempty residue configuration has a gap at least1/b>2/7. For b≥4 let U=E mod b. The circular points aU/b have a gap >2/7 iff a×(Z/bZ minus U) contains at least h consecutive missing residues. Equivalently, the complement of U contains an arithmetic progression of length h with unit step a^{-1}. Consequently E blocks ALL unit numerators at denominator b iff the absent residue set contains NO unit-step progression of length h. This is exact.

In particular at prime b=11 or 13 the blocking condition is literally the cyclic three-term-progression-free condition, not a divisibility-only observer. At prime b=7 it says at most one residue can be absent; at b=5 none may be absent.

Whenever a center succeeds, the largest gap is at least (h+1)/b. With V=max P (use V=1 if P is empty), R≥1, small perturbations |δ| < min{[(h+1)/b−2/7]/(2R), (1/b−1/14)/V} preserve both predicates: each cluster point moves by at most R|δ|, so the trimmed empty arc loses at most 2R|δ|; the small-speed clearance loses at most V|δ|. This is a genuine open reservoir (in t), with length at least twice the displayed minimum. Uniformly for b≤13 and V≤13 the length is ≥min{1/(70R),1/1183}, hence ≥1/(70R) once R≥17. This is not a physical placement theorem along an arbitrary fast trajectory.

## 2. Exact single-denominator blocker census and prime-bank theorem

For b≥4 write T_b for the minimum occupancy of a residue set U blocking every unit numerator. The exact table follows. The maximal blocking complements are determined by listing all 2^b masks and testing every unit-step progression; the final column counts inclusion-minimal occupied blockers grouped by their cardinality.

|b|h|T_b|max absent size|inclusion-minimal blocker counts (size:count)|
|--:|--:|--:|--:|---|
|4|1|4|0|4:1|
|5|1|5|0|5:1|
|6|1|6|0|6:1|
|7|2|6|1|6:7|
|8|2|4|4|4:2|
|9|2|6|3|6:3|
|10|2|5|5|5:2, 8:5|
|11|3|7|4|7:55|
|12|3|4|8|4:3, 6:18|
|13|3|9|4|9:169|

For b8 the maximal absent sets are the two parities; b9 the three classes modulo3; b10 the maximal absent sets are two parity classes and five pairs congruent modulo5. In b12 the maximum absent sets are complements of one whole mod3 class; the other maximal absent sets have six residues. For prime11 and13 the absent set {0,1,3,4} is progression-free and maximum size4, as the full exact bank verifies.

For any available prime bank among {2,3,5,7,11,13}, i.e. those p having no multiple in P, a set E of k offsets must have a successful center for every possible E iff (i) 2 or 3 is available or (ii) k<T_p for at least one available p. Necessity is exact: if k≥T_p for all available p, choose a minimal blocker for each p separately, translate it to contain0, assign its symbols surjectively to k slots with the first slot zero, and use the Chinese remainder theorem slotwise. Distinct offsets are obtained by adding distinct multiples of the product and the first can be anchored at zero. Thus coprime center banks have no hidden joint obstruction beyond the strongest individual threshold. In particular b13 alone forces a non-universal reservoir on every k≤8 shape if 13 is absent from P, although the earlier universal skeleton only used b=2,3.

## 3. Exact pair tariff and first multiway loss

For arbitrary b,c≥4, let B_b,B_c be the finite banks of inclusion-minimal blockers in the last table. If g=gcd(b,c), the sharp minimum number of physical offsets blocking both denominators is

    T_{b,c}= min_{U in B_b, V in B_c} Σ_{r mod g} max(|U∩(r+gZ)|, |V∩(r+gZ)|).

Proof: partition physical offsets by their residue modulo g. Each slot contributes just one residue modulo b and one modulo c, so covering U and V requires at least the stated maximum each class. Conversely in each class create that number of slots, using every required residue on each side, filling any spare slots by arbitrary residues in that class when required. The generalized CRT solves the two congruences in every slot since their mod-g residues agree; distinct integer lifts are free. Minimizing over minimal blockers is valid since all blocking sets contain an inclusion-minimal one.

All 45 pairs b<c from4..13 evaluated over 19,574 pairs of minimal masks give exactly seven strict interactions (all other thresholds equal max(T_b,T_c)):

|denominators|sharp joint T|
|---|---:|
|4,8|6|
|4,10|7|
|6,8|7|
|6,9|8|
|6,10|8|
|8,12|6|
|10,12|6|

For example 4,8 requires all four mod4 residues, and blocking 8 requires one entire parity modulo8; hence two additional offsets of the opposite parity are necessary. The pair 6,9 needs at least two offsets in each mod3 class to cover mod6, and two of those classes need three each to block mod9, giving eight. These are literal shared-prime costs rather than independent Bernoulli survival.

Even the full sharp pair bank misses some triple costs. Three concrete triple banks have exact thresholds:
* {4,6,12}: 8, whereas the strongest pair needs6. All 462 anchored six-subsets and 462 anchored seven-subsets modulo12 fail; {0,1,2,3,4,5,6,9} blocks all three.
* {4,9,12}: 7, whereas the strongest pair needs6. All324632 anchored six-subsets modulo36 fail; {0,1,2,3,4,7,33} blocks all three.
* {6,8,12}: 8, whereas the strongest pair needs7. All100947 anchored seven-subsets modulo24 fail; {0,1,2,3,4,5,6,9} blocks all three.

Independent exhaustive replay also counted all successful anchored subsets at the threshold: 64 of 330, 2940 of 1623160, and 2880 of 245157 respectively. The complete single, pair, triple and small-part censuses and the first-window proof were independently audited.

The finite tests are exhaustive: simultaneous blocking is unchanged by translation, so any nonempty set of at most k residues can be translated to include0 and extended to a distinct k-set in the common modulus, without losing blocking. Arbitrary integer offsets reduce to such a set. Success lifts to actual distinct offsets. For the first triple note that modulus12 is itself the joint finite register, so the obstruction already appears in a 12-site bank.

## 4. Small-part census

For each P of size s and k=13−s (the archived convention), the table counts guaranteed successful centers for EVERY k-offset shape. The prime column is exact for prime-center banks by CRT. The next columns are sufficient certificates, not complete all-composite joint classifications: independent single denominator, exact pair inequalities above, and then the three displayed triple inequalities.

|s|k|old universal2,3|prime bank|single b≤13|pair bank|three extra triples|total P|
|--:|--:|--:|--:|--:|--:|--:|--:|
|3|10|109|109|109|109|109|286|
|4|9|156|156|156|156|156|715|
|5|8|146|876|876|876|876|1287|
|6|7|91|986|986|1120|1155|1716|
|7|6|37|1276|1276|1380|1390|1716|
|8|5|9|1041|1196|1226|1226|1287|
|9|4|1|534|660|670|670|715|

Pair tests add 278 small-part certificates beyond single b≤13 in these rows; the three triple tests add another45. All 8192 P were enumerated with exact availability, including edge rows outside this table. For k≤3 the pure cluster gap is automatically at least1/3; those cases are not counted as new results here.

Reproduction pseudocode:
    for b=4..13:
      AP = { bitmask(a+j*d mod b, j=0..floor(2b/7)-1) : a mod b, gcd(d,b)=1 }
      absent_valid(m) = all((m & a)!=a for a in AP)
      bank = { fullmask XOR m : absent_valid(m) and no single extra bit stays absent_valid }
    for each pair b,c:
      for U,V in their banks:
        price = sum(max(number of U bits in residue r mod gcd, number of V bits in same residue))
      take minimum price
    for each indicated triple:
      M = lcm(denominators)
      enumerate every k-subset of [0,M-1] containing0
      a block succeeds iff for each b the residue mask meets every AP mask
    for P subset [1,13]:
      available(b) = no P element divisible by b
      a certificate holds if all its denominators are available and k is below its sharp joint threshold

## 5. Complementary extension of the archived first-branch criterion

THM-540 cuts the one-N-multiple window at its first half-turn. For any integer N≥3, take a unit center a/N, a nonempty bank W of positive speeds divisible by N, and a bank A with no multiples of N. The intersection of the first FULL open safe windows, moving forward from a/N without wrapping a speed into a later safe interval, is exactly

    1/(N min W) < δ < min {
       (N−1)/(N max W),
       min_{v in A} (N−1−(av mod N))/(Nv)
    }.

Use +infinity for the empty A minimum. This follows directly from 1/N< wδ <1−1/N for each multiple w and 1/N < (av mod N)/N+vδ <1−1/N for each nonmultiple v, with δ>0. Backward orientation reflects residues s to N−s. The exact multiple-only ratio threshold is therefore max W / min W < N−1, not N/2 (the latter is the ascending-half restriction). If A misses the hurt residue −a^{-1} mod N and min W>max A, then every nonmultiple upper boundary exceeds the multiple lower boundary. The ratio condition alone then suffices for the joint window.

For N=14, W={14,168}, A={1,...,11}, a=1, the window (1/196,13/2352) is nonempty despite ratio12>7. With 182 in place of168 the multiple-only first windows just touch and give no strict common interval. Neither statement excludes a later wrapped witness. The source's own first-branch proof is consistent on its specified local interval, but its stronger all-branches logical conclusion does not follow.

Archive connections: [previous marked quotient and metric-gap lemma](https://github.com/eliottcassidy2000/each-problem/commit/36a7292d7683745218025bc46540084abd19fe9d), [support-six coimage projector](https://github.com/eliottcassidy2000/each-problem/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [reduced/physical clock tariff](https://github.com/eliottcassidy2000/each-problem/commit/51939c29d8bda86ca78850b261dddcfc5eb6f577). The progression-free criterion uses literal residue occupancy, not just prime-divisor masks, and the triple obstruction proves why complete pair information is insufficient. No unrestricted LRC(14), uniform fattening, or large-spread physical placement bound is claimed.
