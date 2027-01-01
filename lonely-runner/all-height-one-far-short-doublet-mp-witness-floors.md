# Transfer 2420 — all-height one-far and short-doublet witness floors

Actual [codex S83](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50762-L50769) closes the concrete Mreach topology and leaves the corrected 1/7 measure floor. The [actual skeleton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean) defines witnessMP=14249/252252, a weaker sufficient requirement than its six reported rhoGlobFloorRat values. This note establishes that weaker requirement on a genuinely unbounded but restricted family; no global or Lean claim.

For integer E of size k anchored at 0 and P⊂[1,13] of size 13−k, put G_P={x:||px||≥1/14 for p∈P}, W(P,E)=meas(G_P∩{maxgap(E x)>1/7}). Let p0(E) be the anchored seven-sector coverage probability. Whenever maxgap(E x)≤1/7, each of the seven equal sectors must be occupied, except at finitely many boundary hits: an unoccupied sector has a gap at least its width, with equality possible only at those hits. Therefore

    W(P,E) >= meas(G_P)−p0(E) >= cap_k−p0(E).

The relevant exact small-part cap values are independently verified on all P in the six cardinality layers via the named 13-bit superset zeta transform (177 common cells, D=5045040). They are 2243/5880, 1979/4004, 55/91, 66/91, 6/7, 1. This is not claiming a lower bound for unrestricted P.

## One far

The prior [all-height gK8 theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe) gives primitive-shape maxima of U=p0+p3/10+p6 for E=B∪{f}, 0∈B⊂[0,14], f≥15. Since p0≤U, subtraction gives these exact uniform lower bounds for W:
|k|lower bound|
|---:|---:|
|8|1614007/12612600|
|9|850741/8408400|
|10|12323/109200|
|11|49549/305760|
|12|36413/166600|
|13|667/2205|

Each exceeds witnessMP. Primitive E is essential to this particular table at k9; the unrestricted U maximum there produces a weaker margin. This is an actual large-height measure consequence of the earlier exact theorem, not a fresh extrapolation of a sample.

## Two far, gap 1..4: exact unrestricted p0 maxima

Extend the previous [two-clock affine seam](https://github.com/eliottcassidy2000/each-problem/commit/10fc73d2407c02164ee68cbf18ab58e347758e62) to all k=8..13 and sharpen its cap-clearing windows to the global maxima in that family. For E=B∪{f,f+g}, B⊂[0,14] anchored at 0, |B|=k−2, g∈{1,2,3,4}, f≥15, no primitive or genuine-wide filter is imposed.

|k|exact maximum p0|gap from cap = W lower bound|maximum sufficient cutoff|base/gap charts|
|---:|---:|---:|---:|---:|
|8|82169/366520|86467/549780|245|8008|
|9|1271/3528|67601/504504|269|12012|
|10|8899/17640|22913/229320|343|13728|
|11|1943/3528|8005/45864|413|12012|
|12|238949/388080|93691/388080|418|8008|
|13|29231/43120|13889/43120|405|4004|

Every gap exceeds witnessMP. The smallest of these six margins is 22913/229320 (>1/10−1/10000), and the smallest in the primitive one-far table is 850741/8408400 (>1/10). Together the two tables give a common W lower bound 22913/229320 throughout these unbounded families. In the width-14 no-far family the [all-P/all-E exact witness theorem](https://github.com/eliottcassidy2000/each-problem/commit/df6053b39df94846b7a986855cda47beb7c7805e) already gives much larger margins for primitive E.

Proof of exact maxima: start with the displayed literally attained values (k9..12 from the earlier finite scan; k8 and13 from new loose cut scans). For each base/gap chart the exact frozen Phi lies strictly below that target T. Its two periodic Bernoulli numerators give p0≤Phi+TV/(16f) from the prior proof. Use cut=floor(TV/(16(T−Phi)))+1, so f≥cut is strictly below the actually attained target. Scan every 15≤f<cut, including equality, using the exact rational numerator. If a larger actual value existed it would have been included. None is larger. Hence the displayed maxima are truly attained and global over all f (previously k9..12 were merely largest scanned under a cap-tail estimate).

The k8/13 extension plus k9..12 sharper cuts uses 57,772 base/gap charts and 5,393,522 exact numerator reads. 824 independent full endpoint integrations agree. The common integer grids have D≤2522520 and TV<16·418·0.68, since all targets <0.68 and all cuts≤418; thus partial centered numerator sums bounded by TV D²/4 <2^53. Final rational products use BigInt. The exact cap replay uses separate 177-cell chart.

## Scope

The original corrected witness theorem still needs unrestricted E and an actual uniform passage to physical lonely times. This proves its weaker m_P floor only on primitive one-far, primitive bounded, and gap-1..4 doublet shapes under the stated bounded P condition. It does not claim the stronger reported six rhoGlobFloorRat values on those unbounded families, or handle arbitrary gap or more far clocks. The distinction between an attained observed maximum and an analytically excluded infinite tail is the essential transfer.
