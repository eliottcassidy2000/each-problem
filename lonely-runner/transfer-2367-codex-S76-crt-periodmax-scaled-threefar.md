# Transfer 2367 — star-CRT endpoint maxima and all scaled width-14 one-far cores

Historical [S76 merged index](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311), actual [HYP-2790](https://github.com/eliottcassidy2000/math/blob/697801c57ed38046afe69c076dbdc6ea0794a311/05-knowledge/hypotheses/HYP-2790-lrc14-periodmax-boolean-type-bridge.md). Source examined 135 high-plateau cores and concluded the endpoint numerator, rather than scalar Boolean/type slack, should be controlled. Here the exact **periodmax** inequality is certified for the entire literal width-14 core bank using a factorized CRT maximum, and the scaled-core obstruction is also resolved. Independent audit of factorization and several orbit computations. No unrestricted LRC or universal base-size reduction is claimed.

## 1. CRT star of endpoint denominators
For every anchored B⊂{0,...,14}, |B|=k−1, k=8..12, let
```
Φ_B=p0(B)+p1(B)/7, Δ_B(f)=p0(B∪{f})−Φ_B,
S_B(f)=f Δ_B(f).
```
For this numerator extend f over all positive integers, using the depth-one endpoint formula even if f is not a new distinct clock. The formula is valid: repeated clocks simply cannot fill the missing sector. On the exact grid D=7·lcm(1,...,14)=2,522,520 write a/D for a relevant cell endpoint and t=w a mod D. The centered primitive for sector s, in numerator units 7D, is
```
F_s(t)=clamp(7t−sD,0,D)−t.
```
Sum +F_s at each one-miss arc's ending endpoint, −F_s at its beginning. This is exact S_B(w) times 7D. Endpoints between two different one-miss sectors retain the two distinct marks; repeated equal labels cancel. If a/D reduces to denominator h, this term depends only on w mod h.

Every such h divides 7e for some e≤14. Factor D=49·8·9·5·11·13. Partition endpoint tables into five banks: h with factor 11; else 13; else 5; else 3; else base. Every bank is contained in the following respective modulus:
```
base:392; 3-bank:3528=392·9; 5-bank:1960=392·5;
11-bank:539=49·11; 13-bank:637=49·13.
```
Indeed no e≤14 has two of 3,5,11,13, while 2 and 7 have already been included in the base. Therefore for each b mod392, maximize the 3-bank independently over w=b+392j, j=0..8, and the 5-bank over j=0..4. The 11- and 13-banks need only b mod49, maximizing independently over their own 11/13 residues. CRT realizes all these maximizing residues simultaneously. Thus for a fixed b the sum of individual bank maxima is the exact conditional maximum, and maximizing this over b gives the exact global S_B maximum. There is no approximate equidistribution or ignored joint residue constraint.

This is the actual factorized endpoint register: at most 392 base states with 9+5 child evaluations, plus 49 states with 11+13 child evaluations, compared to brute enumeration of 2,522,520 residues. Integer cancellations inside each denominator table are retained. The proof applies to any fixed signed endpoint bank supported on these same wall denominators, not only depth one.

## 2. Full-width exact periodmax theorem
For cap8..12=(2243/5880,1979/4004,55/91,66/91,6/7), the following strict inequality holds for **all** 12,441 eligible anchored cores:
```
max_w S_B(w) < 15 (cap_k−Φ_B).
```
The centered primitive variation bound gives |S_B(w)|≤3V_B/49, V_B the named one-miss vector variation. First prune by that bound. All other cores are passed to the exact CRT star. Results:

| k | variation-only pass | exact CRT needed | worst ratio on exact set | global maximizing core |
|---:|---:|---:|---:|---|
| 8 | 2316 | 687 | 11760/1087 | 0,2,4,6,8,10,12 |
| 9 | 862 | 2570 | 1721720/129643 | 0,2,4,6,8,10,12,14 |
| 10 | 216 | 2787 | 1200836/111045 | 0,2,4,6,8,10,11,12,14 |
| 11 | 137 | 1865 | 60573951/6205307 | 0,3,7,8,9,10,11,12,13,14 |
| 12 | 204 | 797 | 48275910/5883083 | 0,5,6,7,8,9,10,11,12,13,14 |

There are zero exceptions. To establish that these are also the **global** exact worst ratios rather than merely maxima among initially unpruned rows, run a second exact pass on every previously pruned core whose variation bound exceeds the current candidate ratio. Additional exact reads per k: 1538, 524, 216, 137, 204 (2,619 total), none improves the maxima. Thus all five ratios in the table are global exact maxima, attained at the named cores. CRT-attaining residues w mod D for those five witnesses:
- k=8: w=504518, S=2/1.
- k=9: w=1884918, S=86/49.
- k=10: w=1171478, S=3299/1470.
- k=11: w=1721439, S=6730439/1961960.
- k=12: w=1849490, S=536399/196196.
Each listed attaining residue was checked directly on the literal endpoint primitive. The k9 source ratio 1721720/129643≈13.28047 remains the global maximum, but larger frontier cores than the original 135-sample bank occur at k10..12. This proves the **specific stronger numerator inequality** requested by S76, not merely the weaker pointwise p0 cap already proved by adaptive cutoffs in [2366](https://github.com/eliottcassidy2000/each-problem/commit/bffff541facf8fd723e35b421f506b7bcfcf1aa0).

## 3. Exact scaled-core identity and all-height extension
Let d≥1 be an arbitrary integer scale and the physical row be dB∪{w}. Put g=gcd(d,w), q=d/g, r=w/g, so gcd(q,r)=1. Conditional on u={dx}, the B labels are fixed and the new label's phase is the q-point uniform grid shifted by r u/q. At a one-miss label s, the number of grid points in that sector is almost everywhere
```
floor(q/7) + 1_{ {r u − q s/7} < ρ },    ρ=(q mod7)/7.
```
Derive this by counting integers in the half-open interval [qs/7−ru,q(s+1)/7−ru); boundary values do not affect the integrated law. Thus define
```
S_B^(q)(r) = r ∫_(one miss s) [1_{ {ru−qs/7}<ρ }−ρ] du.
```
Then the **exact** numerator identity is
```
S_(dB)(w) = (g/q) S_B^(q)(r) = (d/q²) S_B^(q)(r).
```
When q=1 this is d S_B(r). If 7|q it is identically zero. For other q the indicator is precisely a union of q mod7 consecutive sector indicators, starting at qs mod7. Its centered primitive has range ρ(1−ρ), whence
```
|S_B^(q)(r)|≤ρ(1−ρ)V_B/2 ≤ V_B/8.
```
This is an actual gcd-sensitive scaling law: a fixed unscaled residue law alone cannot determine the endpoint numerator. In particular if gcd(d,w)=1, the numerator is bounded by V_B/(8d), not by a multiple of d.

### Complete scaled width-14 one-far family
For **every** anchored B⊂[0,14] with |B|=7..11, every d≥1 and integer w≥15d, strict sector cap holds for dB∪{w}. The original cap/plateau margin is dilation invariant. By section 2, q=1 is settled. For q≥3, S_(dB)(w)/d≤V_B/72; the full finite core bank has V_B/72<15(cap−Φ_B). For q=2 the sharper bound is 5V_B/196 (since ρ=2/7 and q²=4), which passes except 6 k9 and 12 k10 cores. For these 18, remap each missed label s to 2s,2s+1 mod7 and compute the exact CRT maximum restricted to odd r (restrict b mod392 to odd). Divide by four. All 18 pass:

| k | q=2 special finite cores | largest normalized exact ratio among those |
|---:|---:|---:|
| 8 | 0 | all variation bound |
| 9 | 6 | 39963225/9462298 |
| 10 | 12 | 77560065/18889828 |
| 11 | 0 | all variation bound |
| 12 | 0 | all variation bound |

Thus S_(dB)(w)/d<15(cap−Φ_B) for every possible q. Since w≥15d, Δ<cap−Φ and the cap follows. This extends the width-14 certificate to unbounded core spans in a precise scaled family, even when the new clock is NOT divisible by the core scale.

### Exact scaled consecutive numerator maximum
For consecutive B of sizes 7..11, the actual signed numerator maxima on q=1 and q=2 (restricted odd r) are:

| |B| | V_B | max S_B | max S_B^(2) | max S_B^(2)/4 |
|---:|---:|---:|---:|---:|
| 7 | 46 | 1/1 | 29/28 | 29/112 |
| 8 | 56 | 43/49 | 225/196 | 225/784 |
| 9 | 58 | 1007/980 | 17727/13720 | 17727/54880 |
| 10 | 58 | 1289/980 | 2619/1715 | 2619/6860 |
| 11 | 52 | 2034/1715 | 943/686 | 943/2744 |

Every q2 normalized maximum is strictly below q1. For q≥3 use V_B/(8q²)≤58/72<43/49, the smallest q1 maximum, and q multiple of7 contributes zero. Consequently for every d,
```
max_w S_(dB)(w) = d max_r S_B(r),
```
and all attaining clocks w must be divisible by d (specific q1 maximizing residues still required). One can shift the q1 parameter by periods to reach any prescribed far lower bound. The q2 table and this strict exclusion were independently replayed exactly. This explains the source's AP-dilation pressure without pretending a dilation-invariant Boolean slack can recover the scaled numerator itself.


## 4. Further application: complete width-14 THREE-far cap, any ratios and heights
This extends the [two-far theorem](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437) and resolves the specific next test for three far labels.

**Theorem.** For every anchored B⊂{0,...,14}, |B|=k−3, k=8,...,12, and every three distinct integers f1,f2,f3>14, the physical sector cover of B∪{f1,f2,f3} is STRICTLY below cap_k. All gcd and ratio patterns are included. This does not claim wider cores or arbitrary far counts.

For missing inner set T of size t, use weights w_s=1_{s∈T,1≤t≤3}/t. Define H_B(f)=∫Σ_s w_s I_s(fx). Exactly as in 2363, if the three added colors fill all missing colors then their fractional hit scores sum to at least one. Hence
```
p0(E) ≤ p0(B)+H_B(f1)+H_B(f2)+H_B(f3).
```
Mean μ=(p1+p2+p3)/7. Scale the weights by six (so 6/t is integer), write V6=6ΣVar(w_s), and use the same primitive bound |H−μ|≤3 V6/(294f). With f=15..150 exact and f≥151 bounded by this tail, choose top three scores, allowing each finite port once and tail three times. The initial exact bank has 12,441 cores; results:

| k | base count | first fractional failures | after refined one-port tail |
|---:|---:|---:|---:|
|8|1001|934|305|
|9|2002|1585|216|
|10|3003|961|26|
|11|3432|86|0|
|12|3003|0|0|

For k11, extend just the 86 failing cores to exact ports through 1000 with analytic tail from 1001 (all resolve, independently justified by the same bound). For k8..10 use the exact star-CRT max from section 1, now on the signed endpoint numerator of **six times** H−μ, and apply it at f≥151. Integer endpoint weights (0,2,3,6) change the local table entries but not the factor grouping. Thus Γ_max/(6·7D·151) bounds H−μ in the entire tail. This reduces 3,480 failures to 547. These 547 are genuine failures of the linear sufficient statistic even with exact finite ports; e.g. B=(0,1,4,8,12), finite ports16,20,24 have sum-score above cap8, but the actual physical cover of that full row is 49/240<cap8. It would be wrong to declare them mathematical counterexamples.

### Exact guard promotion resolves ALL 547 linear failures
For each failing core, enumerate only combinations of the sorted exact finite scores and three copies of the common tail score whose sum can exceed the remaining cap. Sorting permits stopping a nested branch as soon as its maximum is below the bound. Every triple of actual distinct far clocks either has its exact finite-port triple in this list or has a tail clock represented by a tail copy. Duplicated tail-copy placements are merged. There are:
| k | all three finite | two finite + one tail | one finite + two tail | three tail |
|---:|---:|---:|---:|---:|
|8|162847|3758|53|0|
|9|9204|261|4|0|
|10|266|11|1|0|
|total|172317|4030|58|0|

All of these are checked WITHOUT further unbounded searches:
- For the 172,317 all-finite triples, promote the first two far clocks to the core A and evaluate the exact one-far mass for the third by the one-miss primitive (reuse the cell law within each pair group). Strict cap for all. Largest **among these checked triples** at k8,9,10 respectively 481/1470 on 0,3,6,9,12,15,18,21; 157/420 on 0,2,3,6,9,12,15,18,21; 271/588 on 0,4,6,8,10,12,14,16,20,24; the three masses independently direct-wall checked. Not asserted to be the global maxima of the whole family.
- For 4,030 two-finite/tail possibilities, promote the two finite clocks to A and invoke the one-far equality and centered variation cutoff of [2366](https://github.com/eliottcassidy2000/each-problem/commit/bffff541facf8fd723e35b421f506b7bcfcf1aa0) with the required cap. Every plateau is strictly below cap and every adaptive cutoff is below 151, so every tail is certified strictly without any extra finite reads.
- For 58 one-finite/two-tail possibilities, promote that one finite clock to A. Use the two-far fractional union bound with doubled weights 1/t on t=1,2: p0(A)+2(p1(A)+p2(A))/7+6V2/(98·151) is strictly below the cap in every case.
- There are ZERO failing all-tail combinations.

This proves every three-far width-14 core row at every height. In particular the proof retains actual pair/triple synchronization whenever the fractional union is inconclusive, rather than treating the top-score choices as independent laws.

## 5. Replay and audit
[Standalone exact replay](https://github.com/eliottcassidy2000/each-problem/blob/6dd6e4b556939b38f3b45b63c6318641e353e48a/lonely-runner/transfer-2367-codex-S76-crt-and-threefar-replay.js) combines the bounded CRT max, second global-max verification, scale guards and the above three-far guard partitions. Each stage was run exactly in the primary replay; the combined script assembles these same independently executed stages (syntax checked). Final comparisons use BigInt; bounded wall grids and primitive numerator steps stay within safe integer range, with the final promoted-port checker testing primitive products. The associated independent audit checked the CRT separations, doubled AP8 source max, scaled-core formula, all five q=2 maxima, three-far exhaustive guard partition logic, and direct physical integrals of the three worst finite-guard witnesses.

The source's Boolean/type scalar remains insufficient as a period-max estimator. The exact star-CRT and explicit distinct-port/promoted-core guards are the replacements on these literal finite-width families. This does not assert a universal LRC(14), a direct p0-to-lonely-measure implication, or a theorem that every wider row reduces to this bank.
