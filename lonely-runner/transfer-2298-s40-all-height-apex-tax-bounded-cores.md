# Transfer 2298 — all-height apex tax on bounded and shell-full cores

## Source and exact scope
[S40](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53945) / HYP-2665 refutes a p1/3 tax and tests a coarse interval envelope. Later HYP-2667, HYP-2668 and HYP-2669 (already explicitly noted in the pinned S40 hypothesis) found the finite maxima 997/2562 and 7071/17584, refuted global 3/8 and 2/5, and tested a shell-full gate through B=24. The new theorem removes the apex height bound entirely in the following *bounded-core* banks, extends the shell-full core range through B=40, and proves a uniform joint plateau bound. None of these results is a global tax for arbitrary cores.

For seven-element S subset [1,B] with gcd(S)=1, put E'={0} union S. The nonzero sectors are 1,...,6 of unit circle partitioned into seven equal half-open arcs. Let p_j be the mass on which E' misses exactly j of those sectors. For integer w>max S, let m_w be the mass where exactly one sector is missed and w hits that sector. Then p0(E' union {w})=p0(E')+m_w and Delta_w=m_w-p1(E')/7. The theorem concerns the positive part Delta_w^+/p1, with value zero when p1=0. Every tested core has p1>0.

All-height maxima:
- All primitive cores S subset [1,13]: 997/2562, attained at S={1,2,4,6,7,8,10}, w=12.
- All primitive cores S subset [1,14] or [1,16]: 7071/17584, attained at S={1,4,6,8,10,12,14}, w=16.
- Shell-full S containing {1,2,4,8} in [1,24], [1,32] or [1,40]: 997/2562, attained at the first core above and w=12.

The full shell-through-40 bank therefore satisfies Delta_w^+ < 2p1/5 for every arbitrarily large integer apex, and its only (S,w) above p1/3 is the archived B13 leader. The two finite leader fractions are not claimed as new discoveries. The status of shell-full with unbounded core height is still open.

## Finite compiler for the unbounded apex
Partition [0,1] at the rational walls k/(7v) for v in S. Retain cells where a unique nonzero sector s is missed, merging consecutive cells with the same s. Let c be their number and M=p1 the sum of their lengths. On each such interval the centered indicator of the apex hit sector has a periodic primitive of oscillation 6/49 (one positive segment of length 1/7 and slope 6/7). Consequently

    |Delta_w| <= 6c/(49w).

In particular every integer w>floor(18c/(49M)) is certified to satisfy Delta_w^+/p1 < 1/3. All counterexamples to 1/3 (and in particular larger ratios) are captured by the finite bank w=max S+1,...,floor(18c/(49M)). Since each bank has a known value above 1/3, scanning this interval certifies its exact global maximum, not merely an upper bound. No independence assumption or asymptotic limiting step is used.

### Exact primitive arithmetic
Let D=7*lcm(S), an integer grid covering all core sector walls. For each single-missed interval [a,b]/D labelled s, use the integer primitive

    P_s(z) = floor(z/D)*(D/7) + max(0,min(D/7,(z mod D)-s*(D/7))).

Then m_w = (sum(P_s(w*b)-P_s(w*a)))/(wD). If U is this integer numerator and M_1 is the sum of the cell lengths in D ticks, the exact signed tax ratio is

    Delta_w/p1 = (7U-w M_1)/(7w M_1).

This avoids enumerating the large number of apex walls; every ratio and threshold comparison uses integer cross-products. The cutoff is exactly floor(18cD/(49 M_1)). Full core p0 and p1 are counted at midpoints of the common wall grid, using the sector of v*(a+b)/(2D). Counts below give the exact finite compiler outputs.

| core family | bases | apex checks | >1/3 | >3/8 | >2/5 | max scanned w (cutoff) |
|---|---:|---:|---:|---:|---:|---:|
| all B13 |1716|73685|17|2|0|117|
| all B14 |3431|160673|32|5|1|132|
| all B16 |11432|607517|46|7|1|152|
| full B24 |1140|51650|1|1|0|129|
| full B32 |3276|183246|1|1|0|155|
| full B40 |7140|478578|1|1|0|205|

The full B40 count is C(36,3); the unrestricted B16 count excludes the eight seven-element all-even speed banks, as the source requires a primitive base, not merely primitive union with apex. Thus the global 2/5 failure persists in the all B16 bank exactly once, but it is absent from the much larger shell-full B40 bank even when the apex is unrestricted. The listed B banks are nested, so rows should not be added as if disjoint.

## Joint plateau: no loss of cap through a crude scalar tax
For each bank let c_* denote its exact maximum positive tax ratio above (not the cell count c). The inequality

    p0(E' union {w}) <= p0(E')+(1/7+c_*)p1(E')

is then uniform in all apex heights. Exhaustively maximizing this last linear expression on the same finite core banks gives:
| family | exact upper bound | maximizing core S | gap below cap9=1979/4004 |
|---|---|---|---|
| all B13 |1721639/3766140|1,2,3,4,5,6,7|9995509/269279010|
| all B14, B16 |566581/1230880|1,2,3,4,5,6,7|5975757/176015840|
| shell-full B24, B32, B40 |888599/2152080|1,2,3,4,5,6,8|25036283/307747440|

These are upper bounds for the actual final cover, not assertions that simultaneous core and tax maxima occur on the same row. The exact cap gap therefore survives every apex in the specified banks, not just the finite apex ranges in S40. For the first core p0=481/1470 and p1=359/1470; for the shell-full maximizing core p0=5/24 and p1=323/840.

## Replay recipe
Enumerate all seven-subsets of [1,16], reject gcd>1, accumulate the appropriate nested B13/B14/B16 counts; separately enumerate all triples disjoint from {1,2,4,8} from [1,40] and union the fixed four. For each core build the sorted integer wall set {0,D} union {kD/(7v):0<=k<=7v,v in S}. On each open interval read occupied sector mask (including sector 0). This gives p0 and p1; merge the adjacent intervals with identical single missing labels. Apply the exact cutoff above and the integer P_s formula for each allowed w. Compare 3a>d, 8a>3d, 5a>2d for signed numerator a=7U-wM_1 and denominator d=7wM_1. Compare the positive tax ratios directly by cross-products. Repeat using the appropriate c_* to maximize the linear bound over the core bank. All loops are finite with the testable stated bounds.

This extends the [exact S39 centered packet norm](https://github.com/eliottcassidy2000/each-problem/commit/e9baef6e554f88b2da55247b1983fc74b84fcd36) and differs from the [S38 two-clock limit](https://github.com/eliottcassidy2000/each-problem/commit/04c75e2034ff4ea67f11cadc91922bdb9552a473): here the core is bounded, the apex is not. The next unresolved step is a height-independent structural bound on the core miss packets themselves, especially outside the shell-full gate.

Independent full-bank replay confirms all six base/row/exception counts, all maxima, the primitive oscillation cutoff, and each of the three distinct joint cap bounds.
