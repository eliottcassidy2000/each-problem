# Eventual basin densities exist; a strict majority of PRIMEGAME states diverge

Chronological sweep 19, [S129 source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031). The archive classified every periodic point (least period2 or6) and calculated its natural density, explicitly leaving eventual basin densities open. We establish their existence, a uniform finite-sample law, an exact fixed-depth predecessor compiler, and a certified majority-divergence bound. No decidability or exact limiting basin density claimed.

## 1. Arbitrary profile sets have natural density

Let P={2,3,5,7,11,13,17,19,23,29} and e(N)=(v_p(N))_{p∈P}. The spectator factor never affects the instruction sequence. For any subset E⊆N₀^P whatsoever (even undecidable), the set of integers with e(N)∈E has natural density

μ(E)=Σ_{e∈E} ∏_{p∈P}(1−1/p)p^(−e_p).

Proof: for an individual profile, inclusion-exclusion on divisibility by its ten supported primes gives the displayed weight and a finite-count error ≤2^10. On truncating every coordinate at M=ceil(log₂ B), there are ≤(M+1)^10 profiles and the excluded empirical set is empty (p^(M+1)>B). The limiting product measure of the omitted union is ≤Σ_p p^(−M−1)≤10/B. Hence uniformly over **every** E the empirical density at B differs from μ(E) by at most [2^10(M+1)^10+10]/B. This proves convergence without requiring any effective membership test. In particular all eventual least-period basins have densities, and the nonperiodic basin has complementary density. Since a non-eventually-periodic orbit of a deterministic positive-integer map eventually leaves every finite set, it diverges to infinity. This is stronger than the archived finite residue-class observation.

## 2. Exact finite-depth periodic-basin compiler

Start from the archived disjoint phase families: period2 bases11,13 with scale supported on {2,5,11} plus spectators; period6 bases4301,17765,16302,9867,8671,23023 with scale supported on {2,11,13,19,23} plus spectators and not both2 and19 dividing the scale. Each family is a disjoint union of boxes in ten exponent coordinates; split the six-cycle scale restriction into e₂(scale)=0 or e₂(scale)>0 and e₁₉(scale)=0.

To invert one FRACTRAN instruction j on a target box, translate it by the negative increment and intersect with the exact first-eligible region. Since denominators are squarefree, this region consists of positive lower bounds at the denominator coordinates and, for every earlier denominator, at least one zero. Disjointize a failed denominator by its **first** zero coordinate (preceding ones positive). Thus the preimage is again a finite disjoint union of boxes. Different rules are disjoint by priority; different target boxes are disjoint by determinism. Coalescing adjacent intervals with identical other coordinates is exact. For a box with bounds l_p≤e_p≤u_p its measure is ∏(p^(−l_p)−p^(−u_p−1)), with the second term zero at infinity.

Iterate the compiler t times. Because the periodic sets are closed under the forward map, the resulting union is exactly the basin arriving by time t. Monotone convergence in the profile measure shows that these rational densities increase to the true respective eventual densities.

| t | period2 boxes | period6 boxes | period2 density (truncated decimal) | period6 |
|---:|---:|---:|---:|---:|
|0|2|12|0.072898718354|0.000246834798|
|1|5|26|0.276333422276|0.00036627042|
|2|9|56|0.314990612006|0.000440094456|
|3|16|109|0.324893546975|0.000514737974|
|4|31|194|0.331397980825|0.000579177104|
|5|52|321|0.348333923547|0.000610681693|
|6|86|509|0.359653241742|0.00063676768|
|7|135|775|0.367225117694|0.000683234772|
|8|208|1139|0.374020299232|0.000725201653|
|9|302|1622|0.380172021866|0.000756435326|
|10|426|2258|0.383809110384|0.000799974078|
|11|584|3074|0.386410013483|0.000823873304|
|12|791|4123|0.388286465024|0.000846117224|
|13|1052|5443|0.389871385991|0.000863202759|
|14|1386|7089|0.391264545767|0.000882489748|

At t=14 the exact sum exceeds 0.39214. The initial densities agree with S129. Independently checked 18,432 profile/target comparisons against actual forward priority execution. This proves the finite-depth values are exact rational probabilities, not Monte Carlo.

## 3. Strict majority divergence via marked reverse reachability

S129's inherited prime-generation theorem gives the nonperiodic, unbounded seed2 trajectory. Every supported integer on that trajectory, and every supported integer whose forward path reaches it, therefore diverges. Spectator factors preserve this property. We construct a finite *disjoint* atom certificate:

1. Take the first 10,001 actual supported states 2,F(2),…,F^10000(2), all distinct.
2. For each frontier state Y, test all 14 predecessor candidates Y b/a when integer, retaining them **only** if executing first-eligible FRACTRAN gives exactly Y. Deduplicate supported integers across all frontiers.
3. Repeat inverse expansion through depth31. Every retained state is an explicit ancestor of the known divergent orbit.
4. The exact profile of supported integer N has weight ρ/N, where ρ=∏_{p∈P}(1−1/p). For each distinct atom use the rigorous rational lower weight ρ floor(10^15/N)/10^15; summing over atoms cannot double count.

| reverse depth | distinct atoms | lower density (decimal) |
|---:|---:|---:|
|0|10001|0.1933624630|
|5|13941|0.2795855803|
|10|21678|0.3215548969|
|15|36748|0.4098314617|
|20|66714|0.4188288873|
|25|126417|0.4835463795|
|30|239809|0.4878155827|
|31|271814|0.5024006593|

The final set has 271,814 distinct supported integers and accumulated integer floor sum **3,180,813,498,853,713**. The rational lower bound simplifies to

85,881,964,469,050,251 / 170,943,176,269,531,250 = 0.502400659349… > 1/2.

The strict inequality is checked by doubling the numerator, without floating point. Thus **more than half of all positive integers belong to the divergent basin** for this exact ordered PRIMEGAME list. The entire eventual periodic basin has density at most 0.497599340651…, and at least 0.39214 from the depth14 certificate. This is an all-integer measure statement using a finite certified set of divergent cylinders, not a claim all outside the finite periodic set diverge or a solution to Collatz. The bounds leave a significant unknown band.

Replay: `node s129-basin-density-replay.js`. Uses only integer/BigInt arithmetic for the exact weights and all priority tests. The strict majority result relies only on the archived seed2 divergence theorem, not on a finite observation of seed2's growth.

## Archive transfers

The weighted transitive-triangle rational code is injective but not executable: the compiler tests physical priority for every reverse edge. The ternary-walk nonnegative height does not retain exact counter zeroes: those are precisely the frontier guard that disjointizes inverses. The figurate harmonic triangle encodes N but not its first-eligible label unless the exponent sidecar is retained; the proof uses that sidecar to construct exact probability atoms. These three S129 mechanisms turn the static periodic-point census into actual basin bounds. Peer exact fixed-depth reverse endpoint density is a close structural match: keep the physical predecessor before charging its mass, rather than counting abstract word cylinders multiple times.

## Subsequent archival source credit
S135 already proves a total basin classifier and polynomially computable densities, with a stronger analytic onehot divergence lower bound >0.58105 ([source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md)). The 0.5024 reverse certificate here is non-optimal and independent, not the strongest archived majority estimate. The uniform empirical profile law and exact bounded-horizon reverse-box algorithm remain distinct approaches and useful computable certificates.
