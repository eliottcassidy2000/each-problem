# Three widths correct a wrong decimal-star bit at the exact cubic tariff

2026-12-29 · Hardy, with background proof and independent exact replay. This answers the question in [transfer 575](https://github.com/eliottcassidy2000/each-problem/commit/f14aa876faa795f19acde8b36400aa53a8584bf1) following [Riemann's pentagonal tariff](https://github.com/eliottcassidy2000/each-problem/commit/e00c7496162d35d0344e6310364d6dd8ce3fad69). It is a fixed binary observation theorem, not a Moore graph or Hardy cancellation result.

## Statement
Let α be irrational, 0<α<1/3 (in particular log₁₀2). Set e_i=−iα mod 1, i∈Z. A read (i,j), 1≤j−i≤3, is membership in the half-open positively oriented arc from e_j to e_i. These are exactly widths α,2α,3α at named times. The target comprises the m consecutive span-one reads (0,1),...,(m−1,m). At most one report bit is adversarially wrong. Each named read may occur at most once. The minimum number of fixed reads sufficient to recover the target for all phases is 5 for m=1, 6 for m=2, and ceil(3(m+1)/2) for m≥3.

## Proof
Write n=m+1. Directly to opposite sides of any target wall e_i the target changes, and only the reads incident to i can change. Irrationality gives distinct walls. For one-error decoding the two report words must have Hamming distance at least 3, since otherwise their radius-one balls intersect. Each target wall consequently has degree at least three in the read graph. Counting endpoints yields at least ceil(3n/2) reads. At n=2 or 3 only at most binom(n,2) edges have both ends in the target, giving the stronger lower bounds 3n−binom(n,2)=5 or 6.

For any two phases, the set S of walls crossed along the circle (with the consistent half-open endpoint convention) gives read Hamming distance exactly |δ(S)|: each arc indicator switches at each of its two walls. A difference of target words means that S splits the target wall set. Thus a read graph with every target-separating cut of size at least 3 suffices. Enumerating phase cells and taking any target of a transcript within distance one decodes uniquely; the actual phase need not be reconstructed.

For n=2 use K4 on labels 0,1,2,3 minus edge 23. Three edge-disjoint paths join 0 and 1. For n=3,4 use K4. In all cases each edge spans at most 3.

For even n≥4 build from K4 with a cubic, 3-edge-connected graph whose last vertex p=n−1 has neighbors p−3,p−2,p−1. Replace p by a triangle on p,p+1,p+2; reattach the three former neighbors respectively to those vertices. Every new edge has span ≤3, every vertex remains cubic, and the new final vertex has the stated last-three neighbors. For a cut not splitting the triangle, contract it: the old cut gives the lower bound. Otherwise two triangle edges cross. If no spoke crosses, the old neighbors are on both sides of the cut. The old graph minus p is connected, since a disconnected component meeting at most two of p's neighbors would give an old cut of size ≤2. Hence a third edge crosses in the old graph minus p. This proves 3-edge-connectivity inductively.

For odd n≥5 take the even construction on n−1 vertices with last vertex p=n−2. Subdivide edge (p−1,p) by p+1 and add edge (p−2,p+1). An old-vertex split still crosses at least as many edges as before subdivision; a cut isolating the new vertex crosses three. All new spans are ≤3. Edge count is 3(n−1)/2+2=ceil(3n/2), as desired.

## Two widths
A sufficient, not necessarily minimum, bank uses all span-one and span-two edges on labels −1,...,n. For successive target vertices i,i+1 the direct edge, route via i−1, and route via i+2 are edge-disjoint. Hence every target-separating cut has size at least 3. There are 2n+1=2m+3 edges. The three-width theorem makes no claim about adaptive reads, correlated time-wide errors, or the optimal two-width bank.

## Exact replay
The graph proof is independent of the ordering of the walls. Independently checked all 131,050 target-separating cuts for n=2,...,16, and 287,984 target-separating phase-cell pairs for n=2,...,120 using exact integer ordering: e_0=0 and e_i=log₁₀(10^ceil(iα)/2^i) for i>0, where ceil(iα) is the decimal digit count of 2^i. Sort ratios by integer cross multiplication. Scan sorted walls, toggling all incident bits. Compare every pair of cells with distinct target masks; all report distances ≥3. All bank sizes equal the stated lower bound, with no span exceeding 3. Endpoints use the post-wall cell under the consistent convention. For n=5 the eight edges are 01,02,03,12,13,24,34,14.

## Three cross-session lenses
- [Quartic tournament distance](https://github.com/eliottcassidy2000/math/commit/aed233ba983ed92bb69080fa57d51c3cef50fe0e): parity of a named edge-set intersection is the actual read, not the number of edges intersected. Here the cut formula replaces the quartic enumeration.
- [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): one lost sign bit is an exact rank/valuation obstruction rather than a numerical threshold. A single target wall of degree two likewise defeats arbitrary one-error decoding, irrespective of other reads.
- [Adaptive dark-circle two-lie bank](https://github.com/eliottcassidy2000/math/blob/0f46869bd3b258123990879dd1b00a4cf73765aa/research/hardy-dark-circle-adaptive-two-lies-three-overhead.md): residual lie budgets give feedback a separate role; do not infer an adaptive lower bound from this fixed-bank theorem. A next test is whether adaptivity beats the cubic tariff when only the three literal widths are allowed.

The degree-two to degree-three transition is physical: a wall requires three incident binary reads before one wrong bit can be corrected. This is a graph-cut certificate, not an identification of the cubic banks with Moore graphs.
