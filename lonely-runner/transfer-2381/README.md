# Transfer 2381 — corrected global-density floor and all-height physical span-18 branch

Source pass: kind-pasteur June21 S29 [actual checkpoint with all scripts](https://github.com/eliottcassidy2000/math/commit/04489ebd006259948f960010e50cd035289b51f7). The source distinguishes the 2/7 gap density from the 1/7 global-witness density, runs a shortlist of small-part sets, and concludes a positive bounded-scan floor. We verify its 2/7 obstruction, correct a literal breakpoint error in its first script, replace the shortlist and different spread caps with an exhaustive exact floor through width18, and extend the actual physical theorem from width14 to width18. The exact finite-Vmax transport was established in [transfer 2379](https://github.com/eliottcassidy2000/each-problem/commit/5f7129abb0fbbe8d4af13dd32a975b8f9de1c494) from [THM-527](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-527-lrc-lonely-density-reformulation-and-the-bounded-spread-compact-reduction.md); no assumed frozen-to-physical implication is used.

## 1. Source arithmetic correction, and actual full finite density floor

For P⊆{1,…,13} with |P|=13−k, G_P={x: all ||p x||≥1/14}; for anchored E (0∈E, |E|=k), let gap_E(x) be the largest circular gap between occupied phases. Define rho_theta(P,E)=meas{G_P and gap_E>theta}. The source's first script lrc_rhoglob_floor_kpswf10.py generates gap walls for theta=2/7 even when its density function is invoked at theta=1/7. A midpoint rule on that partition is NOT exact for 1/7. The later scripts correct the wall equations but still use a small P shortlist.

Independent exact recensus of the first script's actual three P lists and all 3003 k9 width14 E (9009 pairs):
- Exactly 38 zero rows at 2/7, as archived. All have positive density at 1/7.
- 1369 of the 9009 reported 1/7 densities change under correct walls. The old shortlist minimum 419/1092 becomes 2507/6370, both on E={0,…,8}, P={1,6,7,13}. Among the 38 zero-critical rows the old smallest global density 298/637 becomes 3149/6370.
- Largest absolute correction 2701/70070: E={0,1,3,4,6,7,8,11,14}, P={1,2,3,12}. Correct density 58511/105105, old midpoint result 108919/210210.
This is a literal exact-integration bug, not a refutation of positivity, and the 2/7 obstruction is real. The first script's small-part shortlist also misses the *true* worst P.

### Exact all-P, all-E floor through width18

Use D=14 lcm(1,…,18)=171531360, 1428 common open wall cells, all j/(14d), d≤18. It contains every base small-part endpoint and every phase collision or 1/7 gap-threshold crossing. At each midpoint, for each site i store the bitmask of other sites whose clockwise phase distance from i is <1/7. As no equality wall lies inside a cell, gap_E≤1/7 iff EVERY occupied i has a second occupied mark in that forward neighborhood. Thus the bad-gap cells and their total mass b(E)=1−mu(E) are exact with integer lengths over D. The GP mass for all 8192 small subsets comes from a superset zeta transform of the small-safe masks. For each E, sort each |P|-bank by m(P)=meas G_P. The elementary lower bound rho≥m(P)−b(E) is monotone along that ordering. If it strictly exceeds the current best for that exact E-width row, all remaining P are safely excluded; otherwise compute the named intersection on only the bad-gap cells. Strict pruning retains every tie. Cumulative minima across exact widths give the desired full-width bank. This is not sampling or assuming that worst P by marginal mass is also worst jointly.

For k=7, gap≥1/7 pointwise and strict except for finitely many x for ANY seven distinct integer offsets (equality requires seven equally spaced phases, hence a nonzero difference times x equal to a nonintegral multiple of 1/7). Thus rho=m(P) exactly, independent of E, without any width restriction.

|k|true min rho_{1/7} for all P,E, width≤18|minimizing P (E consecutive shown below)|pure min mu(E)|
|--|--|--|--|
|7|3029/10780|{1,5,7,8,9,11}|1|
|8|8152/24255|{1,4,5,9,11}|691/735|
|9|143/420|{1,10,11,12}|247/294|
|10|19/49|{1,11,12}|38/49|
|11|3193/8820|{1,12}|1381/2205|
|12|10358/24255|{1}, {2}, {3}|13823/24255|
|13|477/1078|empty|477/1078|

At k8…13 the optimizing E is the consecutive anchored set {0,…,k−1}; all joint minimizers are unique except the three P ties at k12. This is an exact *bounded-width* finding, not the disproved all-width consecutive extremality. The pure minima and joint minima above persist already from width k−1, in particular throughout the source's width caps and all expanded width18 rows. The k9 value 143/420 is strictly smaller than either of the source's three-P shortlist minima, despite remaining comfortably positive.

Counts: 218,348 distinct E of sizes k8…13, 89,995,178 E×P pairs covered by exact pure-gap and ordered Bonferroni pruning, only 2326 literal joint intersection evaluations needed; k7 has a further 31,855,824 bounded pairs with density known analytically. A separate literal rational wall calculation checks every displayed minimizer and the k12 ties. Outer minima m(P) for p=0…6 independently reproduced as 1,6/7,66/91,55/91,1979/4004,2243/5880,3029/10780. Each displayed minimizing E,P is physically admissible in the source's sense: exact V residues satisfying every covering divisor q=2,…,14 (period lcm=360360) have respective counts 42042,67584,160380,198000,239580,285120,334620 for k7…13. A sufficiently large multiple of that period is already an explicit covering realization; since consecutive E has adjacent large speeds, the gcd is 1. The pure positive shape-density floor does not alone imply success at every finite V — section 2 gives the actual transport proof.

There is also an all-height density conclusion for a non-bounded-width family from [transfer 2380](https://github.com/eliottcassidy2000/each-problem/commit/e5f07871ea95a0796e4230863f79c226d5f33ea8): for E=B∪{M,M+h}, B anchored width14, 1≤h≤14, M≥15, gap_E≤1/7 implies all anchored sectors are hit (null boundary cases immaterial). Thus for every P of the correct cardinality, rho≥m(P)−p0(E)≥22913/229320 uniformly over arbitrary M. This is an unconditional positive density on this specific unbounded-width doublet family, but not the physical large-span glue.

## 2. Major positive extension: width≤18 physical theorem at all heights

**Theorem.** ANY 13 distinct positive integer speeds, with at least seven above 13 and with the large speeds spanning at most 18, have a common time at distance at least 1/14 from every integer. No covering or primitive assumption. The proof completes the finite Vmax step directly through the larger width, improving transfer 2379's width14. It certifies all of S29's largest bounded spread tests on the actual physical orbit, without deriving a global witness from an untransported density.

Recall exact marked-gap transport: if (a,b) is an open slow interval on which P is strictly safe and a named adjacent gap in the lifted cluster phase lies between e x−u and f x−v with width>1/7, then the physical line y=Vx has a witness in that strip if and only if there is an integer in
((V−f)a+v+1/14, (V−e)b+u−1/14).
The two moving bounds are increasing since V>max E, and each interval on the slow run is nonempty. Their union is precisely this interval, not a midpoint grid proxy. Thus once the length exceeds 1 at some V it remains so for all larger V.

### Master envelope tail

Use the full master offset set F={0,…,18}. Safety for that bank implies safety for every actual co-offset subset E. Use common exact x mesh D above, find full-master gaps>1/7 and merge across cells retaining the same two named endpoints and integer lifts and P safety. Endpoint verification checks each p∈P stays safe in the open interval, each of the 19 centers stays in the complementary closed arc under an appropriate integer lift, and the chosen gap is >1/7 on the entire open interval. The integer-interval width at the stated cutoff is strictly greater than 1. These are finite rational inequalities, checked independently from the wall construction.

|k|total P|full-master passes|maximum sufficient V (including exceptions)|
|--|--:|--:|--:|
|7|1716|1708|591|
|8|1287|1287|591|
|9|715|715|318|
|10|286|286|196|
|11|78|78|110|
|12|13|13|76|
|13|1|1|22|

The eight exceptional P at k7 are encoded in bitmasks 63,183,559,679,2079,2199,2575,2695 in the 1..13 ordering. All their elements are ≤12. Use the single open slow mesh cell (1/14,19/252) of length 1/252. Each P is strictly safe there (p x stays between 1/14 and 13/14). For any seven distinct E⊆F, gap>1/7 throughout this open cell, by the seven-point equality observation (threshold walls are excluded); phase order fixed, so one named gap persists. The integer interval length is at least (V−18)/252, so V≥271 suffices for every E in each of the eight exceptional P banks. This universally certifies the exceptional P without enumerating their 148,512 E. It is the only departure from the full 19-offset envelope theorem. In the master proof, 180,002 exact endpoint checks pass; the eight exceptional common-cell inequalities are verified separately. Max overall cutoff 591.

### Exact finite prefix: 6.68 billion actual sets by named disjoint-complement certificates

For each V=20,…,590, compute rational wall cells on [0,1/2] from speeds 1..13 and V−e>13, 0≤e≤18. Record a real rational midpoint for each observed good mask (small and large) with V itself safe. For a fixed P,V below its own cutoff, every E size k including zero is safe if a mask contains P and all available large speeds. Otherwise, use the complements of compatible large-good masks in the available nonzero co-offset bank. A failure E would have to hit EVERY such complement with only k−1 chosen offsets. Select k disjoint complements with their actual rational midpoints, certifying no such E. These are actual disjoint bad masks, not a count of averaged bad mass.

Only four finite cases in the entire bank need a more detailed test after the greedy disjoint cover:
- V=37,k9,P-mask2097: eight disjoint complement blocks, 64 one-per-block choices.
- V=38,k8,P-masks4154 and4650: seven disjoint blocks each, 128 choices each.
- V=40,k9,P-mask553: eight disjoint blocks, 16 choices.
All blocks must be hit, so with k−1 slots the candidate choices are EXACTLY this Cartesian bank of 336 possibilities. Check every one against the full literal good mask bank and verify its rational witness. None fails. At V=26,k7,P={2,4,6,8,10,12}, there are six disjoint singleton bad complements {2,4,6,8,10,12}; the only uncovered E corresponds to S={2,4,…,26}, already dealt with by equality at t=1/28. Its 13 speeds satisfy the desired closed condition directly.

|k|finite (P,V) cases|one full safe mask|nonfull cases|individual S covered|
|--|--:|--:|--:|--:|
|7|166905|146556|20349|2772204031|
|8|86262|81155|5107|2356523422|
|9|32871|32233|638|1171093484|
|10|8914|8890|24|331802713|
|11|1499|1499|0|46516493|
|12|115|115|0|2404066|
|13|0|0|0|0|

Exact: 296,566 finite (P,V) cases, **6,680,544,209** distinct S covered via the compressed certificates, 3,236,171 actual rational wall cells, 460,060 named physical witness times verified, 10,952,715 individual exact BigInt modular inequality checks, zero unresolved cases. There are 26,113 ordinary disjoint-complement cases, four fallback Cartesian banks, and one equality bank. Together with the rigorous tail this proves every V. No enumeration of six billion sets is necessary for the certificate; their distinct count follows by choosing the k−1 available offsets in each (P,V) bin. Proposed arbitrary-width closure is still false as an inference from a finite scan: the result is only width≤18.

## Reproduction and scope

- density.js performs the exhaustive width18 shape/minimum proof with ordered Bonferroni pruning and the source first-script audit (exact threshold correction).
- physical18.js performs the entire master-envelope tail and finite physical check, including the eight special P, 336 fallback choices and equality set.
Both constituent calculations were executed to completion with the displayed exact counts. The scripts use integer midpoint/endpoint arithmetic with exact denominators; actual phase-witness inequalities are verified by BigInt modular comparisons. They are standalone Node JS, no floating optimization, no external solvers.

The full conjecture LRC14 remains open. The finite co-offset result goes beyond the source's W≤17 density scan and beyond width14's earlier physical proof, but it does NOT say that all covering-saturated 13-sets have these small spans; the large physical-span step remains distinct from the all-height two-far density floor.
