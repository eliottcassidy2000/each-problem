# Transfer 2064 — adjacent gauge deformation is a physical diamond
Source: https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034 (S626). Moser beam witnesses have unit spines but lexicographic gauges may fail. We now characterize the elementary moves between successful gauges, for every planar unit-distance set.

## Theorem
A good gauge is an ordered Hamilton path of the underlying unit graph (reverse it to obtain the directed spine under unit-flip). In the graph of good gauges joined by one adjacent rank swap, the swap of consecutive a,b is legal precisely when each existing neighbor of the pair remains adjacent to its new endpoint: writing the local word x,a,b,y, require x~b if x exists and a~y if y exists. This follows because all other consecutive pairs remain unchanged.

For interior swaps in a planar unit-distance graph, this is equivalent to an equilateral diamond with opposite tips x,y: x,a,b,y are distinct; x,y lie in the intersection of the two unit circles about a,b. They must be the two distinct circle intersections, so x+y=a+b, |x−y|=sqrt(3), and exactly the five diamond edges are unit. Conversely every occurrence of such a diamond permits the swap. End swaps require precisely the corresponding equilateral triangle (unless n=2, when the single swap is always legal). The rank swap toggles exactly one tournament arc, namely ab, despite exchanging two unit-spine contacts. This distinguishes rank-gauge geometry from the global Hamilton count.

Corollary: if n≥4 and the point set contains no unit diamond then successful gauges have connected components of size 1,2 or 4 under adjacent swaps. Only the first and last swap can occur; they are disjoint and commute, although at n=4 feasibility of an end swap can change when the other end swaps. In that case both end swaps cannot be legal in the same gauge without a diamond: the triangles on the first and last three sites share an edge. For n≥5, feasibility at either end is unaffected by the other, so each component is a cube of dimension 0,1,2. For n=4 it is an isolated vertex or edge. If the graph is triangle-free and n≥3, every successful gauge is isolated.

This provides a testable geometric invariant beyond traceability: count the connected components of the named good-gauge graph, then compare diamond-support availability with the Moser direction dropout bank. It does not depend on the tie order or on a Rédei insertion algorithm.

## Replay
1122 literal adjacent-swap checks on successful permutations of sampled small graphs verified the general contact criterion. Planar rigidity follows analytically from the intersection of two radius-one circles. No assumption about the optimum u(n).

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0 — kind-pasteur-2026-03-14-S92: session close — extended archaeology, irrational network, phi≈4^{1/3} resonance
- https://github.com/eliottcassidy2000/math/commit/51ea4d3746a07d7832cd87ab5d927e339c003d99 — opus-2026-07-17-S378: close-out -- THM-1125 essential-region criterion proved + swap bound (makes the S377 single-substitution search exhaustive) + LRCEssentialRegion.lean (8 theorems, kernel-pure, 0 sorries) + root import + THM-1120 amended + 2 scripts + HYP-7610 + session log
- https://github.com/eliottcassidy2000/math/commit/d38f682503e0c75c42b4b779c3cebb503a9c88e5 — death-star-2026-07-20-S60: checkpoint - two-arithmetics computation (H multiplicative norm, strong=primes, {odds}\{7,21} monoid) + VC-verification machinery + witness assessment draft
