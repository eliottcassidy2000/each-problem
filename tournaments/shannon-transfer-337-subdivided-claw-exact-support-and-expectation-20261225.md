# Transfer 337 — every subdivided-claw threshold and weighted arm expectation

[Opus S9](https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c) asks for the growth rate of subdivided claws in tournament odd-cycle conflict graphs, having only the first two thresholds (claw at 9; once-subdivided claw at 12). Apply the triangle-carrier matching principle from the earlier transfer and the [all-length induced hole support census](https://github.com/eliottcassidy2000/each-problem/commit/f02656e4f8af32b9ea16cedb498e2dafb1b4a1f4). Here are the exact all-arm thresholds and a new weighted expected-count formula.

Let S be the abstract tree of a center of degree three and three arms of lengths l1,l2,l3≥1 (length counts edges from center). Put k=1+Σl_i. If S is an induced graph of odd-cycle supports, every physical vertex occurs at most twice because S has no triangle. Each edge e must have overlap t_e≥1. At a node v with cycle size s_v≥3 the sum of t_e over incident edges is ≤s_v. Consequently union size is Σs_v−Σt_e.

At all s_v=3, an extra overlap above 1 is forbidden at the center. On each arm the remaining doubled intersections form a matching on the l_i arm vertices; no edge joins two leaves. Thus the maximum number of extra shared sites is ν=Σ floor(l_i/2). Taking longer odd cycles cannot improve the minimum union: start from the multiplicities of extra overlaps in any representation and delete extra units at any node exceeding capacity 3−deg(v), until no capacity is violated. The number removed is ≤Σ(s_v−3), by charging each deletion to one unit of excess at an overfull node. The remainder is a feasible arm matching, so original extras ≤ν+Σ(s_v−3). Substitution in the union bound proves
```
minimum physical order = 3 + 2Σ l_i − Σ floor(l_i/2).
```
It is attained with all cycle lengths three, choosing maximal arm matchings, distinct shared sites for each required intersection, and private sites to fill all triples. Shared double edges can be oriented consistently in both triangles, and all other arcs freely completed. This proves both lower and upper bounds for arbitrary l_i, not only balanced arms. For equal arm length l=2r it is 3+9r; for l=2r+1 it is 9+9r. Thus the maximum balanced depth grows as 2n/9+O(1), not one extra subdivision for every three sites indefinitely.

## Exact expected triangle-subdivided-claw count

For triangle-only carriers, define F_j(z) as the ordinary matching polynomial with positive edge fugacity z of a path on j vertices: F_0=F_1=1, F_j=F_(j−1)+zF_(j−2). Give each unmatched leaf a factor 1/2 (its two private sites are an unordered pair), and each arm matching a factor z for every doubled seam. The single-arm polynomial is
```
G_1=1/2,
G_l=(1/2)F_(l−1)+zF_(l−2) for l≥2.
```
If leaf unmatched, its edge is absent and the remaining path has l−1 vertices; otherwise that edge is selected and leaves l−2. Put a_d=[z^d] Π_i G_(l_i)(z). Let g=|Aut(S)|, the product of factorials of multiplicities of equal arm lengths. A chosen overlap matching with d double edges uses 2k+1−d sites. Apart from the leaf-private factorials already charged, each doubled edge contributes one unordered pair of shared sites (factor 1/2). Therefore the expected number of induced copies carried by directed triangles in a uniform n-site tournament is exactly
```
E N_S = 4^(−k)/g · Σ_d [ (n)_(2k+1−d) / 2^d · a_d ],
```
with terms vanishing if their physical size exceeds n. Why the orientation probability is always 4^(−k): double overlaps are disjoint matched pairs of triangles. Conditioning on the direction of their shared edge leaves each remaining triangle cyclic with probability 1/4; all remaining arc variables disjoint. The division by g removes precisely the multiple abstract labelings of the same induced carrier. Expectation is not the probability of occurrence, since multiple carriers may coexist.

For the ordinary claw at its sharp order 9, k=4,d=0,a_0=1/8,g=6, there are 9!/(8·6)=7560 possible support families, expectation 7560/256. For arms (2,2,2), n=12,k=7,d=3,a_3=1, g=6, the corresponding exact expected count is 12!/(6·8·4^7). Replay: enumerate every possible double-overlap matching separately on all 216 arm triples (1≤l_i≤6), with integer weight 2 per matched leaf; all polynomials coincide with 8ΠG. This generalizes the first-subdivision finite census with a named overlap register.

Archive lenses: [S321 dual tiling interpretations](https://github.com/eliottcassidy2000/math/commit/9015f553386dbbf3402952f012ffad0d5087acd4) warns that different carriers can have the same scalar parity; [S2 exact rational margin atom](https://github.com/eliottcassidy2000/math/commit/15d1aac3ab33ec470edf14ef4f2deeaa93a4fee2) keeps a sufficient finite certificate distinct from a global bound; [S59g primorial-window rung](https://github.com/eliottcassidy2000/math/commit/c90c87fd8c810cbf9943c3d78bb6a4c35a86b287) illustrates sparse cutoff extrapolation requiring a real proof. The [peer maximum width gap](https://github.com/eliottcassidy2000/each-problem/commit/ee3893a3099422aa0919d42c1d53a85aac0d1d35) and [our growing strong triangle-partition gap](https://github.com/eliottcassidy2000/each-problem/commit/d8947fec710302d9c5a2d85d2b51e5a49fb7775e) both keep the supporting triangle blocks named. The [variable-duration inverse entropy tail](https://github.com/eliottcassidy2000/each-problem/commit/2d92b61a6cf02696222cdb86b033229ad1d6db81) similarly counts all possible duration carriers instead of a single chosen depth.

No claim of general real-rootedness, uniform polynomial zero-free regions, exact Chan–Pak heights, or Collatz convergence results from the threshold.
