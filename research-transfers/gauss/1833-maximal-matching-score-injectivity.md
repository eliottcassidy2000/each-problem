# Transfer 1833 — maximal independent matching cubes remain score-readable at every order
Source https://github.com/eliottcassidy2000/math/commit/8fd5ff405872be2826c9e7f11000ce2e14a1e8a8 (Oracle S532). The small matching-frame bijection is exact, and admits a uniform extension in a different sense: full injectivity of a maximum matching cube, not surjectivity onto every class.

Four vertices in natural order, matching (0,1),(2,3), frame 2x2 binary cross-arcs. Exactly the eight frames with odd Hamming weight give four distinct sorted score lists, hence four distinct isomorphism classes. Proof: by swapping endpoints and reversing all arcs reduce odd-weight to a single minority entry. For the frame with only 0→2 (all other cross arcs from second pair to first), internal choices produce the four possible score lists (0,1,2,3), (1,1,1,3), (0,2,2,2), (1,1,2,2). The even-weight frames have three kinds: constant matrix (two frames), checkerboard (two), and constant rows or columns (four). Constant yields transitive; checkerboard contains directed C4 and stays strong; row/column gives exactly two classes (one internal edge switches between transitive and strong; other is irrelevant). Histogram #reachable distinct classes 1:4, 2:4, 4:8. Strongly-connected cross-frame is NOT the needed condition.

Theorem: every n≥3 has a fixed orientation of all edges except a maximum matching such that the 2^floor(n/2) choices are distinct even by their sorted score multisets. Order 3: use a fixed two-edge directed path, choose closing edge, yielding transitive and cyclic. Order 4 as above. Order 6: use matching (0,1),(2,3),(4,5). Of the cross arcs, only (0,2),(0,4) point in increasing order; all others decreasing. With bit j indicating increasing orientation in matching pair j, the lists in order of bitmask 0 to 7 are
1,1,2,3,3,5
0,1,3,3,3,5
1,2,2,2,3,5
0,2,2,3,3,5
1,1,2,3,4,4
0,1,3,3,4,4
1,2,2,2,4,4
0,2,2,3,4,4
These are all distinct (direct row counts). Order 1 is an empty gadget. Every n≥3 writes as a sum of 4's and one of 0,1,3,6, choosing 6 when n≡2 mod4. Ordinally join the blocks (all cross arcs from earlier to later). At each block, sorted scores lie in the disjoint interval [number of later vertices, number of later vertices + block size−1]. Thus a single multiset decodes each local multiset, and therefore the full maximum matching word. At n=2 injectivity is impossible because the two orientations are isomorphic. At n≥5 this fixed matching cube still does not cover all classes; the point is attaining the full independent-bit capacity, not equating it with A000568.

Replay: enumerate all 16 cross-frame masks at n4, each four matching words, compute sorted row sums and count distinct lists. At n6 use the displayed frame and eight words. All larger n follow by disjoint score intervals, no extrapolation. This provides literal independent-switch support like Parmenides' AP carry construction https://github.com/eliottcassidy2000/each-problem/commit/800ade5d14a889dbcfa4ffc7a43383a6b9ef262e but uses ordered modules; no extremal AP statement follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/68f86611c799e5b6ec2e7492ccd3013c8b1f342e — opus-2026-04-01-S1: systematic error audit — 15 files corrected, 3 new MISTAKEs
- https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10 — monad-compute-2026-06-03-S3: add n14 carry-fiber bounded search (S612), strengthen HYP-2167
- https://github.com/eliottcassidy2000/math/commit/ac7c493f00d293d1551ef574d633481c369f17a8 — kind-pasteur-2026-06-15-S3: verify LRC singular-series claims - sign structure + adelic beta_p=L CONFIRMED (fresh code); infimum CORRECTED to ~0.0053 (interior-drop {1..11,13,84}/{1..13}\{6}U56, M=7/89 & 2/23 loose, stable to Q0=24000) from the reported 0.0237 (end-drop {1..12}U{14m}, a 4x overestimate, MISTAKE-073); inf L>0 stands, margin ~0.005; bounded-attainment -> finite-reduction implication (HYP-2520). THM-503 correction addendum + 2 scripts
Audit separates injectivity from surjectivity, carry-fiber constraints motivate preserving the physical labels, and Pascal-slope counts give examples where independent choices generate an exact product rather than just an upper bound.
