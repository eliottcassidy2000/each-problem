# Transfer 1791 — Exact common-rotation capacity from Farey three-gap multiplicities

Source https://github.com/eliottcassidy2000/math/commit/67fc0e0e2a48d8cc615932b3094daf7eea878a78 (S537 apex-reduced class dichotomy). This transfer turns the missing phase in 1790 into a literal shape capacity.

For m>=2 distinct circular points P, sorted circular gaps g_i summing to1, define A_lambda(P)=measure of shifts y with every point of P+y in [lambda,1-lambda]. Then exactly
A_lambda(P)=sum_i (g_i-2lambda)_+.
The number of connected closed rotation windows (including point windows) is #{g_i>=2lambda} (for lambda>0). Proof: the bad y intervals of radius lambda centered at -P cover the circle except the gaps between their outer endpoints; each original gap gives precisely the displayed leftover. This works with lengths irrespective of any tournament gauge. At rational phase t=a/Q, actual common translations K run through the Q equally spaced shifts if gcd(a,Q)=1, and the number of physical allowed K residues is obtained by integer floor/ceiling on those windows; its difference from Q times A is at most one per window for closed endpoints. No random shift assumption is needed.

For generic half-turn tournaments, transitive iff all points fit in an open semicircle (equivalently one gap>1/2); else all gaps<1/2 and the consecutive circular arcs form a Hamilton cycle, hence strongly connected. To prove the converse, absence of a large gap gives that cycle. Consequently, at lambda=1/n, n>=5, the transitive shape always has A>=1/2-2/n (strict away from walls); strongly connected shapes have A<=1-4/n, since if at least two gaps receive positive credit subtract at least4/n, and with just one gap its credit <1/2-2/n<=1-4/n. The upper endpoints for each broad type are approached by concentrating respectively into one or two antipodal small clusters; the strong example requires points in each cluster ordered so no gap exceeds1/2. Both shape types can be compatible with a source, but strong shapes can instead have A=0 (regular polygon with m=n-2 points gives maximum gap 1/m<=2/n; perturb if antipodal ties). Thus visiting the strong reduced class does not prove any rotation window at the actually visited shape. These are static shape statements, not physical forcing.

**Exact AP relative-shape law.** For m consecutive points 0,t,...,(m-1)t, let a/q<b/r be Farey neighbors of order m-1, u=qt-a,w=b-rt. Then the circular gaps are
u repeated m-q times, w repeated m-r times, u+w repeated q+r-m times.
Direct proof: map point index j forward by +q if j<m-q, by -r if j>=r, else by q-r. Because q+r>=m, these three cases are disjoint and exhaust; their images fill [q,m-1], [0,m-r-1], [m-r,q-1]. So the map is a permutation. Its positive circular step lengths are respectively u,w,u+w; their sum is r*u+q*w=1 exactly. Any cycle winds at least once, so the permutation has one cycle and gives the actual sorted circular order. This proves the gap multiplicities, not just an invocation of three-gap for arbitrary speed sets (where it need not hold).

Therefore A_lambda(t)=(m-q)(u-2lambda)_++(m-r)(w-2lambda)_++(q+r-m)(u+w-2lambda)_+. Each term piecewise linear on that Farey cell, and the translation limit of 1790 for AP offsets 2,...,n-1 (m=n-2, apex speed1) is its integral on [1/n,1-1/n]. This is an exact finite rational sum without scanning the potentially huge translated speeds. For n=4, A on the apex interval is |t-1/2|, limit1/16. For n=5 m=3, on t in[1/5,1/2] A=2(t-2/5)_++(3/5-2t)_+, giving limit1/25 by reflection, coinciding with the double-additive comparison plane mass (different relation model, same two-dimensional strip measure).

Replay by an independent exact midpoint integration across all point collisions and crossings of 2/n gap length, using D=n*lcm(1,...,m-1) and BigInt integral numerator sum [gap credit on midpoint grid 2D]*(cell width numerator). Exact results through n=24:
[
 [
  4,
  "1/16",
  0.0625,
  2
 ],
 [
  5,
  "1/25",
  0.04,
  6
 ],
 [
  6,
  "5/108",
  0.046296296296296294,
  8
 ],
 [
  7,
  "13/294",
  0.04421768707482993,
  18
 ],
 [
  8,
  "53/960",
  0.05520833333333333,
  26
 ],
 [
  9,
  "91/1620",
  0.05617283950617284,
  42
 ],
 [
  10,
  "643/10500",
  0.06123809523809524,
  48
 ],
 [
  11,
  "6583/101640",
  0.06476780794962614,
  74
 ],
 [
  12,
  "3161/45360",
  0.06968694885361552,
  96
 ],
 [
  13,
  "1091/15210",
  0.07172912557527943,
  116
 ],
 [
  14,
  "1039/13860",
  0.07496392496392497,
  130
 ],
 [
  15,
  "158551/2079000",
  0.07626310726310727,
  176
 ],
 [
  16,
  "91445/1153152",
  0.07930004023754024,
  198
 ],
 [
  17,
  "1136/13923",
  0.08159161100337571,
  236
 ],
 [
  18,
  "27047/324324",
  0.08339500006166672,
  254
 ],
 [
  19,
  "1047491/12389520",
  0.08454653610470785,
  308
 ],
 [
  20,
  "343931/3978000",
  0.08645827048768225,
  352
 ],
 [
  21,
  "9090751/103908420",
  0.08748810731603848,
  402
 ],
 [
  22,
  "626958413/7041974940",
  0.08903161660498611,
  416
 ],
 [
  23,
  "2220539777/24629452848",
  0.09015790122111121,
  492
 ],
 [
  24,
  "89990443/985944960",
  0.09127329278096821,
  538
 ]
]
No asymptotic n->infty claim. Special attention: the result is about one common rotation variable, not independent runner offsets or arbitrary three-distance claims.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/470a20f3babf9a234192ca2a0c71a36f35b57f52 — codex-2026-06-28-S277: add HYP-3147 n3 edge flip Worpitzky kernel
- https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414 — opus-2026-03-24-S323: bit-level inductive engine — layer-by-layer construction
- https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9 — mac-mini-2026-06-15-S2: free gas (OCF lattice gas, free board = ideal gas, forbidden values = interaction obstructions, overlap defects = Mayer integrals) + B2 atom (triangular T(x)=f·g ≅ four 4-tournaments, c3=|subset|, transpose=a↔b swap) — THM-510, HYP-2529..2531, OPEN-Q-100, T821, reflection; n=4 hand-verified under full-disk constraint
Peer's named affine generation of allowed cyclic shifts, https://github.com/eliottcassidy2000/each-problem/commit/fd47128f27419846226fc3983f07052f8a1ab453, is an abstract graph analog; our window count explicitly states which rotations are physically allowed, as opposed to allowing all shifts independently in a pair menu.
