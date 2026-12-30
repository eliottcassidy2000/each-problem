# S362: the minimal interval core is a one-winding circle, with exact gap-capacity fences

**Proved sufficient no-cover certificates, not unrestricted Lonely Runner.** Source [S362 Bohr-descent formalization](https://github.com/eliottcassidy2000/math/commit/03258a3e5af4c867d4d898abf64870be8128fb80), especially THM-359 on endpoint-interval peeling and THM-360 on unit divisibility. Let n=k+1≥4, V a set of k distinct positive integer speeds, and let forbidden arcs have center a/v and radius 1/(nv).

## Core means full cover for genuine circular arcs
S362's abstract finite protection core can exist on arbitrary incidence data. For a nonempty finite family of physical open circular arcs, however, if every boundary endpoint of every selected arc is strictly covered by another selected arc, their union is the whole circle. Indeed any boundary point of the union is a boundary point of a constituent (finiteness), which would lie inside the union, a contradiction. An empty boundary makes the nonempty union clopen in the connected circle. Thus any nonempty physical protection core is already an open cover. Conversely an open cover is itself a protection core. This sharpens the exact relation of the archived peeling to the original problem: no nonempty physical core can persist on merely a proper subarc. It does not by itself prove impossibility of an all-protected core.

Suppose the circle is covered. Remove redundant intervals until the cover is inclusion-minimal. Each selected arc has a private point and no selected arc is contained in another. Three selected arcs cannot contain a common point: lift all three across that point, and the two extreme left and right extents cover the union of all three (or a single interval does), contradicting irredundancy. Hence multiplicity is at most two. Sorting centers around the circle gives a literal cyclic order. On the periodic real-line lift the left and right endpoints follow the center order strictly (any failure implies containment). Consecutive centers must therefore have strictly overlapping arcs; a gap or equal touching endpoints would leave an uncovered point. Their center differences δ satisfy
    |1/(nv)−1/(nw)| < δ < 1/(nv)+1/(nw)
and the clockwise differences sum to exactly 1. Equal centers or consecutive same-speed arcs are impossible. All selected arcs lie in a single connected component of the speed compatibility graph below.

## Arithmetic capacity
Write g=gcd(v,w). For adjacent center labels a/v,b/w, the clockwise gap is h/(vw), h a positive multiple of g. The strict bounds above give
    |v−w| < n h < v+w .
For each such h, there are exactly g directed ordered center pairs: the map from Z/v × Z/w to Z/(vw), (a,b)↦bv−aw, has image gZ/(vw) and kernel cardinality g. All candidate h are below vw/2, since n≥4 and v,w distinct. The candidate adjacency count is
    C_vw = g max(0, floor((v+w−1)/(ng)) − floor(|v−w|/(ng))).
Connect v,w when C_vw>0. A hypothetical minimal cover induces a balanced directed integer flow f_vw with 0≤f_vw≤C_vw and row sum m_v≤v, the number of selected centers at that speed. The total length of selected arcs is >1 (overlap is positive), giving sum m_v/v>n/2. Thus a necessary condition is one component S with
    A(S)=sum_(v∈S) min(v,sum_w C_vw)/v > n/2.
This is a no-cover test computable from the speed pair table, without expanding the common denominator or constructing any physical interval. The stronger max-cost circulation with row capacities is another valid finite relaxation; it can preserve the actual directed transition labels.

## One-winding budget (stronger than row mass)
For each speed v build the multiset G_v consisting of every admissible numerical gap h/(vw) to each w≠v, with multiplicity g. A simple row bound on the winding is
    B(S)=sum_(v∈S) sum of largest min(v,|G_v|) members of G_v.
Indeed in a simple center cycle every chosen center has exactly one outgoing edge, at most v such edges at speed v; all directed pairs are used at most once. The actual gaps sum to 1, so a necessary condition is B(S)≥1 in the SAME component that satisfies A(S)>n/2. If every component fails either condition, the circle cannot be covered, hence an LRC witness exists. Weight inequalities alone do not construct a cover; the cycle must still concatenate actual center labels and wind exactly once.

## Exact finite replay
For each k-subset of [1,M] set n=k+1. Keep only candidates containing an n-multiple (S362 unit test). Compute above capacities by integers and compare all rational sums using the product of speeds as common denominator: each v and each distinct product vw divides it. Then search actual +endpoint times (nm+1)/(nv) for safety. Reflection means + suffices whenever either sign of a boundary is safe.

| n,M | all sets | n-multiple sets | A rejects | B rejects | rejects by joint component test |
|---|---:|---:|---:|---:|---:|
|4,24|2024|1208|500|1192|1193|
|5,24|10626|5781|874|5515|5518|
|6,24|42504|27000|2316|18446|18485|
|7,18|18564|10556|473|6675|6675|
|8,16|11440|8008|527|4441|4441|

All 36,312 rejected candidates had an actual safe endpoint (zero false rejections). Of these, 219 had no safe maximum-speed endpoint at all, demonstrating that this is not a restatement of the prior [S361 maximum-speed digit peel](https://github.com/eliottcassidy2000/each-problem/commit/2119d257fcf5e438e6c61c14107f36646c74d677).

Three archive lenses: [two-gap race flow](https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434) tracks actual oriented clock gaps, [binding-speed interval cover](https://github.com/eliottcassidy2000/math/commit/6ed3e871501b02b273ddfe6922e3ad7e02fbd2a6) keeps the first physical interval failure, and [chart-cycle force–moment flow](https://github.com/eliottcassidy2000/math/commit/aaeda538554ab09d6a116aa7f86ebacf4b1f410b) separates a circulation from local seam capacities. Here the additional total gap is a marked winding constraint, not just another overlap statistic. No unbounded claim from the finite replay.
