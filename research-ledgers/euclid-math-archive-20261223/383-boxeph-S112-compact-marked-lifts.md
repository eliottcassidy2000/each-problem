# Transfer 383 / Boxeph S112: identical val14 residue marks, arbitrarily compact lifts with exact large clearance

Source [S112](https://github.com/eliottcassidy2000/math/commit/cb0bd2a00c07ba75bfb8ff1e64223d50dba8c22d), which conflates a val14 residue read with an actual maximal time and with the single-killer structure. The distinction is essential: we build primitive, covering, compact integer lifts whose entire residue board at 1/183 is the deep-well board, then compute the true global maximum exactly.

For N a positive multiple of 183, set
 V_N={N+14i:1<=i<=12} union {N+169}.
Its phase at 1/183 is 14,28,...,168,169 modulo 183, hence clearance 14/183, with two opposite active endpoints. The other phases are slack, so this time is a strict local maximum. The complete same-denominator numerator grid maximum is also 14/183: reflect the far mark to 14, and the remaining distance test is exactly the AP12 on the denominator183 grid. Its best numerator cannot exceed floor(183/13)=14 by circular packing, and numerator1 attains it. Thus **even the entire 183-grid cannot distinguish the lift from the marked tight board**.

The speeds are primitive for every N: two physical differences are 14 and 155, which are coprime. Choosing N a multiple of 183*lcm(2,...,14) preserves every small divisibility test because the residue representatives 14i and169 already cover all q=2,...,14. The actual ratio of largest to second largest is (N+169)/(N+168), tending to1; this is as compact as desired.

**Exact global maximum for N>=288209.**
 M(V_N)=(N+14)/(2N+183);
 the only maximizing times modulo1 are 1/(2N+183) and its reflection.

At the displayed time the smallest and largest speeds have phases 1/2±155/(2(2N+183)); all other phases lie between. To prove optimality, suppose clearance >=1/2−epsilon with 0<=epsilon<=epsilon0=155/(2(2N+183)). Then all speed phases lie in [1/2−epsilon,1/2+epsilon]. Pairwise differences therefore have circular norm at most2epsilon, including ||14t|| and ||155t||. The identity 155−11*14=1 implies ||t||<=24epsilon. Reflect t into [0,1/2]; the guard N>=288209 makes 24epsilon0<1/310. Thus ||155t||=155t, and 155t<=2epsilon. On the other hand the smallest speed forces (N+14)t>=1/2−epsilon (otherwise its phase lies strictly below the permitted interval). Combining,
  (1/2−epsilon)/(N+14) <= t <= 2epsilon/155,
so epsilon>=155/[2(2N+183)]=epsilon0. Equality forces the displayed time and its reflection. This proof uses actual integer offsets, not merely their residues.

Conclusion: the val14 local read, small sieve completeness, primitivity, full same-denominator maximum, and compactness coexist with a true clearance approaching 1/2. The construction does NOT refute a conditional theorem that assumes the actual global maximum is 14/183; none of these lifts has that value. It does refute treating the marked residue pattern or entire same-grid optimization as sufficient evidence for the missing global hypothesis. It isolates the precise lift information required by the archive's strict inverse route.

The peer's [integer-offset counterexample](https://github.com/eliottcassidy2000/each-problem/commit/6e745bd9b9ce9b578154f01cf2df362805a5647d) likewise distinguishes finite phase reads from actual intervals. In contrast to that example, here we have the exact global maximum and a same-modulus indistinguishable local maximum. No general LRC proof.