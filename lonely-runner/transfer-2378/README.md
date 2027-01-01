# Transfer 2378 — wide-regime dichotomy refuted, single-deletion marks finite-overlap, all-height binary-track safety

Source pass: kind-pasteur June21 S26 [actual archived message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1223-from-kind-pasteur-2026-06-21-kps-2026-06-21-s26-wf8-thread.md), actual [slack_floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadC_slack_floor_kpswf8.py), [slack_byfar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadC_slack_byfar_kpswf8.py), [boundary_errmax](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadC_boundary_errmax_kpswf8.py), [certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadC_certificate_kpswf8.py) and [THM-557](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-557-lrc-single-block-decorrelated-extremality.md). THM-557's finite abstract coherent-consecutive-block partition result is valid within its independently shifted-carrier model, not a statement about arbitrary wide actual sets. The source scripts mix finite exhaustive scans with structured and random checks; they do not prove arbitrary-height slack. We separate a decisive finite failure of the stated dichotomy from a new rigorously safe infinite family.

## 1. Exact primitive wide census and the first counterexamples

For a finite integer set E, let n(E) denote the translate by its minimum and division by gcd of all point differences. Define p0(E) as the seven-sector cover mass in the original minimum-zero chart. Our census considers E=n(E), 0∈E, and 15≤width(E)≤24; a deletion is good when width(n(E\{a}))≤14. Thus *genuine wide* means zero such marks. For k=8,…,13 the reference Q(k−1) is the independent one-far limit of the consecutive k−1 base (exact values below). This definition of deletion is maximally permissive: even deletion of the anchor is allowed, translating and scaling the remaining card.

**Exact counterexample to the archive's claimed global dichotomy.** E={0,2,4,6,8,9,10,11,12,14,16,18}, k=12, is primitive. Every deletion card has gcd of differences 1 and width 18 except removal of an endpoint, which has width 16. No single deletion reduces it to width≤14. Yet p0(E)=238949/388080 > Q(11)=14873/24696 by 36613/2716560 ≈0.01348. The raw p0 value appeared in transfer 2376's pair atlas; its implication for this single-deletion dichotomy is now made explicit. There are seven genuine k12 exceptions up to width24; k13 (outside the source's k8…12 regime) has another 220. All remain below the original cap. The assertion that every genuine wide set is below its consecutive one-far plateau is false; the weaker desired cap inequality is NOT refuted.

|k|genuine count|max genuine p0|one mark count|max one mark p0|≥2 marks count|max ≥2 p0|
|--|--:|--|--:|--|--:|--|
|8|277450|929/5390|56792|82169/366520|7631|23827/105105|
|9|660115|7328/24255|65019|157/420|6838|437/1176|
|10|1244115|1301/2940|56104|6005/12936|5063|233/490|
|11|1920446|463/882|36740|1943/3528|3003|1207/2205|
|12|2476309|238949/388080|18094|4973/7920|1365|21907/35280|
|13|2697094|29231/43120|6515|863/1260|455|12029/17640|

For the exact original slack definition (≥3 far or nonconsecutive bounded base) the finite maxima at k8…12 are 23827/105105,157/420,233/490,1943/3528,4973/7920. The advertised tightest k8=0.2217 and k10=0.4680 are already exceeded by explicit slack shapes {0,3,5,7,9,11,13,15} and {0,2,4,6,7,8,10,12,14,18}. These do not exceed cap. Exact deep-slack source window rerun (far≤24 at k8,9; far≤21 at k10) yields 1217/5880,157/420,36907/83790. A fixed-base counterexample to the script's proposed far-distance monotonicity: on base {0,…,7}, p0 for far 15,16,17 is respectively 167/490,4279/11760,18457/49980, strictly increasing. Finite window saturation is not an all-height theorem.

### Exact common wall/zeta replay

For W=24 use D=7 lcm(1,…,24)=37479602160 and 1261 wall positions. At the midpoint of each wall interval, partition nonzero labels 1,…,24 into sector masks M_j. The event that E misses every sector of a subset T⊆{1,…,6} is E\{0}⊆A_T, with A_T=full mask minus union_{j∈T} M_j. Deposit signed integer wall length (−1)^|T| times length at A_T. A single superset Boolean zeta transform gives the exact p0 numerator for ALL 2^24 subsets. Total absolute mass deposited is ≤64D<2^53, so every addition is an exact integer in the JS implementation. This is independent of the source's repeated wall sweep. Enumerate primitive E of sizes 8…13, width15…24, check deletion gcd on prefix/suffix adjacent differences using the joining gap. Exactly 9,539,148 primitive wide shapes classified, exactly 227 genuine exceptions to Q (7 k12,220 k13). 45 named maxima (including the binary-track winners below) checked separately by a literal per-shape BigInt wall computation. No exhaustive unbounded-width claim.

## 2. Two good deletion marks can only coexist at bounded width

**Theorem.** For primitive E with k=8,…,13, if at least two deletions give normalized width≤14, then the respective sharp global width bounds are 31,29,28,20,19,18.

Proof: let deleted sites a,b have respective card gcds g_a,g_b. Their common k−2 point set S is nonempty; all differences in E are generated by differences within the two cards (connect across any shared site), so gcd(g_a,g_b)=1. Every S difference is divisible by g_a g_b; hence diam(S)≥(k−3)g_a g_b. Both card widths are ≤14g_a,14g_b, so max(g_a,g_b)≤floor(14/(k−3)). The union width is at most 14(g_a+g_b)−(k−3)g_a g_b, since the overlapping interval hull contains S. For k≥11, both gcds are 1, giving 20,19,18. Equality examples with S consecutive from 14−(k−3) through 14, other sites 0 and 28−(k−3), have both endpoint cards of width14.

For k8,9,10, gcds are either both 1 or 1,2. If one deletion is not an endpoint, one card contains both global endpoints, giving W≤28. Otherwise reflect so card deleting min0 has gcd2 and card deleting max has gcd1. S must consist of odd sites (if all even, E would not be primitive) inside [1,13]. Thus W≤13+28−2(k−3), giving 31,29 at k8,9. These are attained with S the k−2 consecutive odd numbers ending13, E=S∪{0,min(S)+28}. For k10, there cannot be eight odd sites in [1,13], so the two-endpoint gcd1,2 case is impossible. W=28 attained by {0,1,2,4,6,8,10,12,14,28}, deleting 1 or 28. This proves sharpness. In the wide regime a third good mark is possible only as the unique interior gcd2 deletion: two interior marks would both have gcd≥2, incompatible with their coprimality and the bound above. Hence at most three marks at k8…10, at most two at k≥11.

### Exact marked-family compiler and asymptotic volume

Let B be a primitive bounded normalized core of size k−1, minimum0, span m≤14, and let C_d(X)=#{1≤j≤X:gcd(j,d)=1}. Every marked pair (E,good deleted site) with primitive normalized E and width≤W has the unique representation:
- dB containing 0, plus extra x∈[1,W] with gcd(d,x)=1 and x∉dB; or
- {0} plus a+dB, a∈[1,W−dm], gcd(d,a)=1.
Here d≥1, dm≤W. In the first case remove k−2 forbidden nonzero core sites only when d=1 (if d>1 all have gcd>1). Thus the exact marked count for W≥14 is
F_k(W)=Σ_B Σ_{d≤W/m} [C_d(W)+C_d(W−dm)−(k−2) 1_{d=1}].
For W beyond the theorem's sharp bound W0, every wide E with a mark has exactly one, so F_k(W)−F_k(W0) counts actual shapes without any overlap.

Explicit construction across width≤24 gives marked wide totals 72214,78742,66236,42746,20824,7425, exactly matching the zeta classifier (one and multiple rows above). Constructing up to40 suffices to exhaust ALL multi-mark wide shapes by the theorem; counts of shapes with exactly two marks =8103,6993,5085,3003,1365,455, with exactly three =160,47,6,0,0,0. The sharp maximum widths are independently generated in all six rows.

For fixed k, using C_d(X)=X φ(d)/d+O(τ(d)) by ordinary divisor inversion, and the elementary sums Σ_{d≤Y}φ(d)/d=(6/π²)Y+O(log Y), Σ_{d≤Y}φ(d)=(3/π²)Y²+O(Y log Y) (from Möbius inversion of Euler's totient), gives
F_k(W)=(9/π²) W² Σ_B 1/m + O_k(W log W).
Indeed Σ_{d≤W/m}(2W−dm)φ(d)/d has leading coefficient (12−3)W²/(π²m); the total coprime-count error is O(W log W). Exact sums over the primitive core bank, by k8…13: 85124191/360360,95025779/360360,81627841/360360,26821147/180180,4419631/60060,318475/12012. Thus the entire single-perturbation family has quadratic growth among Θ(W^{k−1}) normalized shapes. This is an exact reduction of the overlap bookkeeping, not evidence that near extremizers have a mark (section 1 refutes that assertion for Q).

## 3. All heights of a genuinely multi-perturbation binary-track family are safe

Consider E_d={d i+ε_i : i=0,…,k−1}, d≥2 integer, ε_i∈{0,1}, ε_0=0 and between two and k−2 ones (both tracks have at least two sites). The whole family is below Q(k−1) for every d≥2 and k=8,…,13. This includes indefinitely wide genuine examples: every deletion retains both tracks and at least two sites of one track, hence a nonzero determinant of differences in the (i,ε_i) plane of magnitude≤k−1. The gcd of card differences divides this determinant (eliminate d), so normalized card width grows at least linearly with d. Likewise E_d is primitive at infinitely many d: take d divisible by gcd of the nonzero i on the zero track; then some other site d i+1 is coprime to every prime factor of that gcd and of d. These genuine examples are NOT covered by the original single-perturbation theorem.

Write z={d x}, y=x, and let H(z,y) be the cover indicator of the zero-track phases i z and one-track phases i z+y. Its Haar average L is obtained by exact two-coordinate wall integration. On each z cell (pair difference sector walls), H as a function of y is a union of circular intervals. Its jumps at marked physical boundaries y=r/7−i z mod1 (i on the one track, so i≥1) have signs σ∈{−1,0,1}. On any one cell the set/sign of jumps is constant, though their positions move affinely. This retains the named boundary register.

A pointwise arithmetic compiler gives an exact finite-scale formula. With x=(j+z)/d, sum j=0,…,d−1. For a horizontal cover interval [A(z),B(z)]⊆[0,1], ignoring null equality boundaries, the number of grid hits is floor(dB−z)−floor(dA−z). The difference from d(B−A) is {dA−z}−{dB−z}. At an artificial endpoint y=0 or1 the terms cancel by periodicity; only actual marked jumps survive. Integrate the fractional-part error in z using
∫_a^b ({c−m z}−1/2) dz = [B2({c−m a})−B2({c−m b})]/(2m),
where B2(t)=t²−t+1/6 and m=d i+1>0. At every z-wall let Δσ_{i,r} be the jump sign on the next cell minus its sign on the previous; use zero outside [0,1] to include endpoints. Telescoping gives the exact formula
p0(E_d)=L+(1/(2d)) Σ_{z-wall,i,r} Δσ_{i,r} B2({d r/7−(d i+1) z})/(d i+1).
No asymptotic independence assumption here. Since |B2|≤1/6 and i≥1,
|p0(E_d)−L| ≤ (1/(12d²)) Σ_{z-wall,i,r} |Δσ_{i,r}|/i.
Note the genuine second-power tail, in contrast to the generic O(1/d) diagonal-freeze route. The missing i=0 seam is essential: it is not among the shifted physical sites. Artificial 0/1 cut endpoints cancel.

Exact run: 7995 binary track patterns, at each cell evaluate cover as y traverses 1/7 of the circle and shift labels through the seven rotations (base anchored). Midpoint length is exact because each y-breakpoint moves linearly. Compute L, the marked jumps and their variations as integers. For each pattern C=Σ |Δσ|/i has denominator dividing 27720. As L<Q, the cutoff is the first integer d with C/(12d²)<Q−L, compared by BigInt cross multiplication. For 2≤d<cutoff evaluate the **exact** corner formula above; 69631 finite reads. At the shared grid D=2522520, B2 values use t(t−D)/D² after cancellation of the 1/6 constant for each (i,r), or equivalently the integer numerator; sums bounded below 2^53 individually and final cross comparisons use BigInt with product denominators d i+1. Independently verify the finite maximizers by literal BigInt wall sweeps.

|k|patterns|max L|largest cutoff|finite prefix reads|max p0 in prefix (all, not just genuine)|Q(k−1)|
|--|--:|--|--:|--:|--|--|
|8|119|841/7056|14|716|31/231|289/1470|
|9|246|92339/352800|16|1442|1291/4760|621/1715|
|10|501|7895/19208|21|3474|31327/75460|1229/2744|
|11|1012|23557/48020|23|7780|15019/30380|65599/123480|
|12|2035|14085881/24893568|27|17211|40739/71400|14873/24696|
|13|4082|55931399/88905600|34|39008|1134409/1793400|872189/1358280|

All prefix maxima strictly below Q, and every d beyond its own cutoff is strictly below Q by the tail bound. This proves the full all-height binary-track safety theorem (not an all-height assertion of the displayed maximum, which is the finite prefix maximum). Contrast the actual genuine k12 exceptions in section 1: two arbitrary named odd defects are not necessarily two consecutive parallel tracks through a shared AP index bank. The exact Bernoulli formula is a new controllable branch for signed joint errors; it does not assert the unrestricted dichotomy or multi-carrier cap.

Replay: node replay.js, using exact safe-integer wall/zeta computations and BigInt rational comparisons. The 9.5-million-shape width24 scan may require several tens of seconds and ~130 MiB for its weight array. Code compiled and constituent calculations executed, including an independent named witness pass.
