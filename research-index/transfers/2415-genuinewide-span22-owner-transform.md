# Transfer 2415 — Full span-22 generalized-wide audit and three-far gK8 obstruction

Source: [codex June 22 S78, actual session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51008-L51018); [actual source program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_genuinewide_generalized_doublet_exact_codex_s78.py). Source completed span≤20 but left span≤22 and the weighted gK8 extension open. We replace per-row endpoint integration by one full subset transform and complete both at span≤22.

Definitions: anchor 0 in E⊂{0,...,22}; primitive means gcd(E)=1. Genuine-wide uses the source's precise deletion convention: after removing any one vertex, divide by the gcd of the remaining **absolute speeds**; the resulting spread must exceed 14. Far count r=|E∩[15,22]|. Define p0 as anchored full seven-sector coverage and U=p0+p3/10+p6 for the missing count N of the six inner sectors. This is gK8/10 in the source's convention.

## Exact finite result

|k|genuine-wide count, span≤22|number p0>source Q(k−1)|maximum p0|maximum U|far count of p0 / U maximizing witness|
|---|---:|---:|---|---|---|
|10|450555|0|1301/2940|393157/850850|2 / 2|
|11|616000|0|463/882|2888209/5360355|2 / 3|
|12|690295|7|238949/388080|15247/24255|2 / 2|

Every one of these 1,756,850 distinct genuine-wide rows satisfies both corresponding old caps, 55/91,66/91,6/7. The seven k12 rows exceeding Q all have r2, exactly as at span20. Counts and unweighted maxima at spans18,20 independently reproduce the source.

The new obstruction is at **k=11**: the best r2 weighted value is 3383/6300 (E={0,2,4,6,7,8,10,12,14,18,21}); a genuine-wide three-far E={0,1,3,5,7,9,11,13,15,17,21} gives U=2888209/5360355, a strict excess 21741/11911900. It is the global span22 weighted maximum. Thus even though the unweighted p0 extremum is still a doublet throughout this finite box, the stronger gK8 objective is NOT doublet-maximal. We make no unbounded extremality claim.

Far-count monotone decrease fails in more than one row: at k10 the span22 r5 maximum p0=36907/83790 exceeds both r3=137/315 and r4=271/630. All remain below the r2 maximum and cap. This is a physical finite comparison rather than an iid-mixing statement.

The unweighted maxima occur at E={0,1,2,3,4,5,6,7,21,22} for k10, the r2 set above for k11, and the known k12 E*={0,2,4,6,8,9,10,11,12,14,16,18}. The k10 weighted maximum uses {0,1,3,5,7,9,11,13,15,17}; k12 uses E*. Full per-r tables are in the replay output.

## Integer subset-transform proof

Use a single grid D=7 lcm(1,...,22)=1629547920 containing every j/(7e). There are 1050 open cells. At their exact midpoints form the six sector-owner masks M_1,...,M_6 on the 22 potential nonzero sites, retaining the cell length w in integer ticks. The anchored sector zero is always hit. For a set E and a subset J⊂{1,...,6}, indicator that every sector in J is missing is exactly indicator{E\{0}⊂[22]\∪_{j∈J}M_j}. This equality holds pointwise on the entire cell.

For *every* cell and J deposit w(-1)^|J| at the complement-owner mask C=[22]\∪M_j in a length-2^22 array A. For the U objective use the exact scaled Newton polynomial
10g(N)=10−10 binom(N,1)+10 binom(N,2)−9 binom(N,3)+6 binom(N,4),
where g(0)=g(6)=1, g(3)=1/10, others zero. Deposit the corresponding signed coefficient times w at C in array B (zero for degrees 5,6). Thus two superset zeta transforms produce p0(E)=A[E]/D and U(E)=B[E]/(10D) simultaneously for ALL 2^22 anchored supports. This is the literal inclusion–exclusion identity for p0 and Newton expansion for U; no independence assumptions.

Each transform performs 22·2^21 exact integer additions, after only 1050·64 primitive owner-mask deposits. All tick entries and partial sums are bounded by D times the sum of the absolute coefficients over the 64 J's, below 2^53; the cap and Q cross products are also exact integers in Number. The exhaustive scan checks the source's full primitivity and deletion conditions, stratifies by r and span, and evaluates both caps. There are 477 independent literal per-board endpoint checks and 90 additional direct checks of every reported per-r maximum at the three span budgets. They all match. This replaces the source's minutes-per-rowbank method by a single all-support lattice calculation. It is related to [transfer 2414](https://github.com/eliottcassidy2000/each-problem/commit/df6053b39df94846b7a986855cda47beb7c7805e), which used the same exact named-owner transform in the P coordinate, but this time simultaneously recovers all E.

Scope: the finite span22 box is completely tested for k=10,11,12 only. The result agrees with the prior [full-height bounded-gap p0 certificate](https://github.com/eliottcassidy2000/each-problem/commit/10fc73d2407c02164ee68cbf18ab58e347758e62) and gives a hostile example for the proposed weighted reduction. It does not close arbitrary gap, far count, or LRC(14), and no Lean proof is claimed.
