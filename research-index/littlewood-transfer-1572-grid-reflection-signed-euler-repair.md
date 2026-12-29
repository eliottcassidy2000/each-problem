# Exact regular reflection repair: a signed Euler defect

Transfer 1572, immutable archive index 1308 / raw 1309. [Oracle S3-final2](https://github.com/eliottcassidy2000/math/commit/a19f6516b2f33a208188852fb944cf9029504968) removed the false identification of Boolean tile-complement and grid reflection. Here the corrected tile model produces an exact constrained nearest-point theorem.

## The chart and two different involutions

Use vertices 0,...,2m (odd order), fixed path i→i+1, and bit b(i,j)=1 for i→j on each nonconsecutive upper pair i<j. Write bar(i)=2m−i. Reflection R sends b(i,j) to b(bar(j),bar(i)); it is exactly converse followed by vertex reversal, on all pairs including the fixed spine. Tile complement instead replaces each chord bit by 1−b(i,j). These commute, but differ; the latter has no fixed point for n≥3. Reflection-fixed tournaments have the prescribed reversing anti-automorphism, not necessarily all possible anti-automorphisms.

Assume T is regular (each skew row sum zero). Let D be the number of size-two reflected chord orbits with opposite bits. The unrestricted distance to the R-fixed locus in the fixed-spine cube is D: one flip per discord orbit, zero elsewhere.

Build a signed multigraph G from these orbits. Its vertices are the m paired vertices {i,bar(i)} with i<m, plus a dummy midpoint m. Each discord orbit is one edge between its endpoint pairs (a halfedge if one endpoint is midpoint; represent this as an edge to the dummy). No loop arises since a chord joining mirror mates is fixed by R. Between two non-midpoint pairs call the edge crossed if the original endpoints lie on different halves, ordinary otherwise; parallel edges are allowed. Let B count components not containing the midpoint with an odd number of crossed edges.

**Theorem. The arc-flip distance to the nearest regular R-fixed tournament retaining the specified path is exactly D+B.** The entire extra penalty is a parity of signed components, not the number of local mismatches or the number of vertices. In particular the unconstrained minimum is regular exactly when B=0.

## Proof

Use skew entries S_ij=+1 for i→j, −1 otherwise. The average A=(S+R(S))/2 has zero row sums, because both S and R(S) are regular. All agreeing coordinates remain ±1; discord coordinates become 0. In S−A every paired representative has as many +1 as −1 incident discord entries. Hence G has even degree at every paired vertex, and the dummy also has even degree by handshake.

Making a discord orbit agree changes its two original entries to the same upper bit; in the skew row sums relative to the average, an ordinary edge contributes opposite signs ±1 at its two representatives, while a crossed edge contributes the same sign at both. A dummy edge contributes a free sign at its sole representative. These signs can be independently chosen orbit by orbit. Reflection forces opposite skew row sums at mirror vertices and zero at the midpoint. Thus regularity is precisely balance at every representative.

In a midpoint-free component, summing the representative deviations cancels the ordinary edges; each crossed edge contributes ±2. Balance demands an even number of crossed edges. Conversely take an Euler circuit (all degrees even). Assign one incident sign and, along successive edges, enforce opposite incident signs at each junction. Across an ordinary edge the sign changes; across a crossed edge it remains unchanged. Returning to the starting junction is consistent exactly when the number of crossed edges is even. For a component containing the dummy, start and end at the dummy; no balancing condition there is required. This balances every paired representative.

For an odd crossed component choose an arbitrary representative v and start the Euler circuit there. The same propagation balances all other vertices, and the two incident signs at v are equal, giving residual +2 or −2. Simultaneously negate all choices in this component to select the needed sign. The mirror chord v→bar(v) is a fixed reflection coordinate, and is never a spine edge (its length is even and at least 2). Flipping it changes the skew row sum at v by exactly ±2, with opposite change at bar(v). Choose the residual to cancel. This repairs each bad component with one additional flip and establishes the upper bound.

For the lower bound every R-fixed target must flip exactly one arc of each discord orbit. Any further flip is either one on a fixed chord or two on an agreeing size-two orbit. Each bad component must be incident to some such extra operation, otherwise the parity necessity just proved is violated. A fixed chord costs one and touches at most one bad component; an agreeing orbit costs two and touches at most two. Thus total extra cost is at least B, completing the proof.

## Exact small census and an all-order obstruction

Enumerate every chord bit vector at n=3,5,7, in lexicographic (i,j) order, bit 1 = forward. There are 1,3,91 regular charts respectively. At n=7 there are 21 regular R-fixed charts. Joint counts (D, actual nearest regular reflection distance): (0,0):21; (2,3):18; (3,3):20; (3,4):12; (4,4):12; (5,5):8. Thus 30/91 fail the naive closest-chart regularity. n=3,5 have no failures. Independently enumerate all 2^D closest unrestricted choices; at n=7 exactly 30 have no regular choice, 21 have one and 40 have two.

First explicit n=7 witness mask 1428, with discord graph consisting of a crossed triangle on representatives 0,1,2, plus isolated midpoint. D=3, B=1; nearest regular R-fixed masks 920,1368,2444 (distance 4). Its skew matrix rows:
```
0 1 -1 -1 1 -1 1
-1 0 1 -1 -1 1 1
1 -1 0 1 -1 1 -1
1 1 -1 0 1 -1 -1
-1 1 1 -1 0 1 -1
1 -1 -1 1 -1 0 1
-1 -1 1 1 1 -1 0
```

The obstruction persists at **every odd n≥7**. From n=2m+1 prepend a and append b. Choose a mirror-invariant subset U of the old vertices of size m containing the first and last old vertices (floor(m/2) pairs including these endpoints, plus midpoint iff m odd). Orient a→U, outside U→a, make b's relations to old vertices opposite to a's, and set a→b. All old degrees increase exactly one, new degrees are m+1; the spine holds. Reflection agrees on every new orbit. Therefore G, D and B are unchanged, apart from an isolated new pair. This is an infinite family with a genuine extra unit of repair cost.

## Replay

For n=3,5,7 generate E=[(i,j):j≥i+2] lexicographically; for b=0,...,2^|E|−1 set spine forward, other bits from b. Retain if every row sum is zero. R-index of (i,j) is index(bar(j),bar(i)). Compute D from differing reflected orbit pairs and B by connected components as above; compare D+B with minimum popcount(b XOR c) over every retained reflection-fixed c. All 95 regular charts checked, plus the full mask enumeration of 2+64+32768=32834 chart candidates. Independent reviewer confirms the signed Euler criterion and small-chart census. This is an elementary proof, not a claim of a new Lean build.

## Historical crosswalk

- [Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the even-degree discord graph is the literal cycle condition, but signed incidence and the integral score constraints retain the additional crossed component bit. The archive's general score-space interpretation is not assumed.
- [Local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76): a single mirror chord neutralizes the residual of a whole Euler circuit, rather than charging every crossing.
- [Zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): preserving a named path is not enough to preserve a global invariant; here exact regularity imposes an additional one-bit component tariff.
- [Peer's many-cycle anti-score diamond](https://github.com/eliottcassidy2000/each-problem/commit/eaa00d8286618363c64245ada5ebd41846e6830f): complements the prescribed-involution feasibility calculation with a distance and repair law for a particular input chart. It does not follow merely from existence of a regular self-converse tournament.

Next: characterize the number of minimum repairs by signed Euler orientations and evaluate the typical number B under regular fixed-spine sampling. This theorem concerns the prescribed grid reflection, not arbitrary self-converse isomorphism or Chan–Pak.
