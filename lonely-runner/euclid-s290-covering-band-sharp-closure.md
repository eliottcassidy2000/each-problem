# S290 — complete sharp-band closure of the 91 bottom cores

Archive record 3763; [source S290, THM-756](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2243-from-opus-2026-07-14-opus-2026-07-14-s290-thm-756.md). Source tested 4032 pairs in its old Fourier band and found 21 (H) failures, 19 strictly lonely and two equalities. We independently reproduce all 21 and reduce the exact covering band to one direct-witness obstruction using the sharp occupancy edge from [S289](./euclid-s289-sharp-occupancy-discrepancy-envelope.md).

## Deterministic exact enumeration

For each of the 91 cores P={1,...,14} minus two distinct omitted speeds a,b, compute positive-length components G at threshold 1/14 by intersecting exact intervals on H=14*lcm(1,...,14)=5045040. Separately retain all closed components, including singleton points, for the final witness test. This last distinction is essential: the case (a,b,v)=(12,14,24) cannot be closed using only positive core components. All 91 measures mu>0.

The [standalone replay](./euclid-s290-bottom-covering-band-replay.js) uses integer coordinates, BigInt variance, rational endpoint cross multiplications and the exact integer edge floor(r/(7mu)); no floating decisions. The new sharp envelope proves (H) for every v>edge, so no search beyond the edge is required. For v>maxP in-band, the required divisors missing in P have lcm L; only multiples of L give covering extensions (clocks 2,...,14).

| Test stage | all tails | covering tails |
|---|---:|---:|
| new sharp band |1118|374|
| not discharged by sorted nested fractional-arc bound |482|164|
| exact (H) failures |21|1|
| direct certificates strictly lonely |19|1|
| closed singleton equality certificates |2|0|

45 cores have nonempty covering bands. For the nested bound sort f_i; sum_{i,j} min(f_i,f_j)=sum_i(2(r-i)-1)f_i using zero-based ascending i. Subtract S² and compare to 6(v mu)²; if needed sweep actual fractional arcs. All results are exact. This reduces the archived 4032-pair scan to 1118 any-tail pairs and 164 covering tails requiring actual marked-phase computation. All 1118 pairs were nevertheless replayed.

## Complete (H) failure table

| omitted a,b | exceptional v | actual outcomes |
|---|---|---|
| 6,14 |14,15,16,17,18,20,21,23,24,27|all strict; only v14 covering|
| 10,14 |15,20|both strict|
| 12,14 |14,15,16,18,24,30,36|v24 is GW tight; others strict|
| 13,14 |13,26|v13 AP tight; v26 strict|

Thus **among all 91 bottom cores and every integer covering tail v>maxP, the only failure of (H) is P={1,...,13} excluding 6, v=14**. The complete speed set is {1,...,14} excluding 6. An exact strict witness is t=233/1456, minimum clearance 29/364, attained at speed12. Hence the entire covering subclass is closed without any further tail search, and the two source noncovering tight cases have verified closed witnesses. The source's 160 assembly-band sample is not an exhaustive enumeration of its infinite class, and neither this theorem nor the source proves unrestricted LRC14.

## A newly found marked dyadic echo

Source S285's stall body {1,10,21,24,56,65,77,135,219,265,335,367,390} has witness 233/2912 with *the identical* clearance 29/364, attained at speed24. The bottom exception witness is precisely twice that time, and its marked speed12 is precisely half that speed, so the product and marked clearance agree exactly. The remaining near-binding marks are different (13 at the bottom versus speed1 in the stall). This is a literal shared marked coordinate, not an equivalence of the full speed sets. A promising compiler question is whether a shared constraining speed under doubling can seed efficient search for a completely different core's witness.

Three archive lenses: S313 denominator dilation, S99 peak-direction arithmetic, S11 boundary-window independence. Peer S134's eventual translated-shape rigidity similarly turns an unbounded height into a finite exact range without conflating the residue panel and physical margin; S133's strict multi-replacement closure is a larger but different structural class. Our witness transfer preserves one named mark, not the whole orbit.
