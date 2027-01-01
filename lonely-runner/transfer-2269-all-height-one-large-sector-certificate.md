# Transfer 2269: the entire one-large sector stratum and the exact six-support limits

Sources: [codex S12, HYP-2614 and HYP-2616](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54356-L54364), [actual signed reciprocal-shell code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_support6_residue_cusp_codex_s12.py) and [actual one-large height-one wall ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_height1_typeII_wall_ledger_codex_s12.py). The first explores cancellation in truncated six-support sums; the second proves a finite slice of one-large offsets at height one. We remove this restriction completely for the same core ceilings.

## 1. Closed law for one outsider at every positive integer height

Fix anchored core F={0}∪C, and outsider M not in F. For q≥2 let N(t) be the number of unhit sectors of the core; sector zero is hit. Write L0=meas{N=0}, L1=meas{N=1}. Partition the N=1 event into maximal consecutive runs (a,b) with a fixed sole missing label j∈{1,...,q−1}; let R count these runs. Endpoints have a common integer denominator D. On N≥2 no outsider can complete the cover, and on N=0 every outsider completes it. On a sole-missing run the outsider completes exactly when {M t} belongs to [j/q,(j+1)/q).

Define the periodic continuous primitive
P_j(z)=length([0,z]∩[j/q,(j+1)/q])−z/q, 0≤z≤1.
Its derivative away from the two corners is the sector indicator minus 1/q. Integration gives the exact identity
S_q(F∪{M}) = T(F) + M^−1 Σ_(a,b,j) [P_j({Mb})−P_j({Ma})],
T(F)=L0+L1/q.
The numerator of the correction is periodic in integer M with period dividing D. It can have either sign. The oscillation of P_j is (q−1)/q² (independent of j), so
|S_q−T|≤R(q−1)/(q²M).
This is exact for arbitrary fixed integer core, and has no restriction on Fourier relation height. It is distinct from the anchored empty-window functional in [transfer 2252](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047) or the translated whole-core second-order law in [transfer 2266](https://github.com/eliottcassidy2000/each-problem/commit/4a6e1649085ca8c907ce0d8d0b7ba4f1fedc8425).

If an incumbent verified value V exceeds T, then all M>R(q−1)/[q²(V−T)] give strictly smaller value. It follows that exact all-height maximization over any finite bank of cores can be certified by a finite search so long as one observed value beats every core limit. Primitive restriction is just gcd(C,M)=1; the bound does not change.

## 2. Full one-large stratum at the archived ceilings

Set q=7, k=|F|+1, |C|=k−2, C⊂[1,B], M>B. The archived B values are 16,15,13 for k8,9,10. The following lists exact maxima over ALL M>B, first even admitting nonprimitive configurations, then requiring primitive. Every maximum is unique in its specified bank.

| k | B | cores | max T(F) | all-row max | primitive max | primitive maximizing positive offsets (include 0) | largest dynamic primitive tail cutoff |
|---:|---:|---:|---:|---:|---:|---|---:|
| 8 | 16 | 8008 | 289/1470 | 697/2940 | 391/1764 | 3,6,9,12,14,15,18 | 225 |
| 9 | 15 | 6435 | 621/1715 | 2447/5880 | 1331/3570 | 1,2,3,4,5,6,7,68 | 640 |
| 10 | 13 | 1287 | 1229/2744 | 403/840 | 403/840 | 2,4,5,6,7,8,10,12,14 | 112 |

The all-row maximizers are respectively {0,2,6,8,10,12,14,18}, the doubled AP {0,2,4,6,8,10,12,14,16}, and the primitive k10 winner shown. In particular the primitive k9 witness at M=68 is missed by a first-ten-stranger scan, and beats the archive's height-one maximum 547/1470 at M=21. All maxima are strictly below their required caps 2243/5880,1979/4004,55/91. The finite core plus one larger offset regime is thereby certified at EVERY height, including all resonant and dissociated offsets, not just height-one relations.

Exact replay: common denominator D=7·lcm(1,...,B) is 5,045,040, 2,522,520, 2,522,520 respectively. The full core grids have 560,504,406 cells. Test core labels at midpoint, coalesce identical one-missing-label runs. For integer endpoints a/D,b/D, compute
qD P_j(y/D)=q max(0,min(y−jD/q,D/q))−y, 0≤y<D.
Thus all numerator arithmetic is integral and S_q=(N M+A)/(q D M) with N=qDL0+DL1, A=sum primitive endpoint numerators. Start with M=B+1,...,B+10 on every core, retain the largest tested value, then for each core scan through the last M not excluded by the strict incumbent inequality. All M at or beyond the first excluded integer have smaller value, even if the incumbent later increases. Primitive-only scan used 101178,82526,20788 eligible rows with dynamic cutoffs, all-row scan 93480,70672,20788. Independent audit used a slightly more conservative cutoff and different order (hence slightly larger row counts), and confirmed all six unique maxima, all core limits and strict tail certification; direct rational phase-breakpoint computation agreed for the three primitive winners. The source's cutoffs restricted to height-one relations are not needed.

## 3. Exact named six-support sums replace the archived shell approximations

Using the conditional completion Möbius formula from [transfer 2268](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), take the literal support J of six offsets and retain the original ambient dimension d (number of all positive offsets). Exactly integrate A_I for its 64 subsets, then alternate by (−1)^(6−|I|). The d−|I| omitted coordinates are independent uniform in A_I; the zero-coordinate factors cannot be discarded. The full exact signed sums are:

| support | d | breakpoint cells | exact signed contribution | last archived truncated signed sum |
|---|---:|---:|---:|---:|
| 1,2,3,4,5,6 | 7 | 84 | 4166/117649 | +.031660778 |
| 1,2,3,4,5,21 | 7 | 196 | -1213/1411788 | −.0023428527 |
| 2,3,4,5,6,211 | 7 | 1554 | 10999/49647878 | −.0004550174 |
| 2,3,4,5,6,68 | 8 | 532 | -97939/840013860 | +.000089412031 |
| 1,2,4,7,8,22 | 9 | 238 | 8241/36235892 | +.00026263531 |

Independent exact replay confirmed every one of the five six-support limits. The two dissociated cases at M=211 and 68 even change sign between the last archived height box and the true sum. Thus the dramatic cancellation ratios measured at finite shells do not certify even the ultimate sign. The source is an informative numerical scout, not a convergence estimate. The residue-coefficient factorization is true by the sector step transform, and extends to every support; the finite conditional sum removes the need to infer the limit from ratios.

The later pinned canonical [THM-538 correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-538-lrc-seven-sector-support-6-floor.md) explicitly distinguishes active-coordinate Q from the actual zero-padded K. The former has the support floor, the latter does not. The exact nonzero support-two and support-three totals in transfer 2268 are consistent with that correction, not the discarded blanket floor.

Archive lenses: [whole-support rational compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [one-stranger empty-window primitive](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047), [uniform full Fourier tail](https://github.com/eliottcassidy2000/each-problem/commit/7a43c6cbfa720f27a30d7d0996d03f4400e8d0c5). This proves the specified complete one-large sector strata; multi-large cores, arbitrary spread, the physical slow-fast joint witness and unrestricted LRC remain separate.
