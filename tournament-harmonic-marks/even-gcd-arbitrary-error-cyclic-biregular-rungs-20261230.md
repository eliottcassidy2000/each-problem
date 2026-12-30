# Harmonic error correction at every even-gcd error order on an infinite rung

2026-12-30. Extend [Riemann's harmonic component-gcd code](https://github.com/eliottcassidy2000/each-problem/commit/0f083d1d3db509e58f4f5e23b3d6f7cabd3462a4), Ramanujan's cyclic K4,3 patch construction for two errors, and Heraclitus's odd-gcd two-error result. Distinguish this from [ordinary anchored edge-difference distance](https://github.com/eliottcassidy2000/each-problem/commit/47f18f6c6382df823e6664e09d2be7cb5dbb1b56). The harmonic space retains a single zero-sum condition on the potentials after fixing their global gauge. No Moore graph or Collatz claim.

Let r≥2 be the number of arbitrary wrong readings, g=gcd(n,M)>1 even, n=(2r+3)s, s≥2 (s necessarily even because n even). The exact minimum number of distinct edge readings is

    m=(r+1)(r+2)s.

In particular for r=3, n=9s, m=20s: the first two rungs 18→40 and 36→80 are sharp. This concerns every r on this infinite family of orders, not all n.

## Lower bound

By the component-gcd criterion, after any ≤2r edge deletions the surviving graph must be connected or have exactly two components of sizes coprime to g. Hence at most one vertex has degree ≤r: deleting the incident edges of two such vertices isolates both and at least one other component. A pair of adjacent vertices of degree r+1 has joint boundary ≤2r, isolating two sites, prohibited since g is even. Thus the set of degree-(r+1) vertices is independent.

If there is no low-degree vertex, let x count the degree-(r+1) vertices. Handshaking and the independent set give

    2m ≥ max(2(r+1)x, (r+2)n−x)
       ≥ 2(r+1)(r+2)n/(2r+3).

If there is a single low-degree vertex of degree d with 1≤d≤r, it cannot neighbor any degree-(r+1) vertex (the two-site cut would have ≤2r edges). Its d neighbors must have degrees ≥2r+3−d, by exactly the same two-site cut. Therefore the union of the low vertex and x degree-(r+1) vertices is independent and

    2m ≥ max(2(r+1)x+2d, (r+2)n−x+c),
    c=d(r+2−d)−(r+2).

For 2≤d≤r, c≥0 (the concave quadratic takes its minimum at an endpoint, both r−2); for d=1, c=−1. The crossing of the two linear expressions gives the bound
2(r+1)(r+2)n/(2r+3)+[2d+2(r+1)c]/(2r+3).
It is at least the target if d≥2, and strictly greater than the target minus one if d=1. The target is an even integer on the claimed rungs; integrality closes the lower bound. A degree-zero vertex forces every other vertex to have degree ≥2r+1 (otherwise isolating it gives three components), hence is no cheaper. These arguments cover disconnected banks as well.

## Construction

Take s blocks K_{r+2,r+1}, with large side A and small side B. In block j remove a matching of r+1 edges covering B, writing them a_i b_i (i=1,...,r+1). Replace each by a_i in block j joined to b_i in block j+1 cyclically. The graph is simple for s≥2, and (r+1,r+2)-biregular; it has exactly n and m as stated.

We need two local cut facts. In the full complete bipartite block every cut with at least two sites on each side has size ≥2r+1. Choose the smaller side of size k≤r+1. For k=2, adjacent endpoints contribute (r+1)+(r+2)−2=2r+1 and a nonadjacent pair contributes at least 2(r+1). For 3≤k≤r+1, total degrees are at least (r+1)k and internal edges at most floor(k²/4), so cut ≥(r+1)k−2floor(k²/4). The lower bound ≥(r+1)k−k²/2 is increasing on this range and at k=3 exceeds 2r for r≥3. Integer rounding gives ≥2r+1. At r=2,k=3 the exact floor bound gives ≥5, as required.

In the block with the matching removed the internal minimum nonzero cut is r, attained only by a singleton of A incident to a removed matching edge or its complement. For k=1 this is immediate. For k=2 delete at most two crossing edges from the ≥2r+1 full cut, leaving ≥2r−1>r. For 3≤k≤r+1 delete at most k from the lower bound just given, leaving ≥rk−k²/2. Its concave minimum on [3,r+1] lies at an endpoint and exceeds r for r≥4; r=3 has endpoint values 4.5 and 4, both >3. For r=2,k=3 use the exact mixed-shore degree expression: at (k_A,k_B)=(2,1) the full cut is 6 and at (1,2) it is 7, losing at most 3. For monochromatic k=3 the full cut is even larger. Thus no other cut attains r.

Now inspect a putative global nontrivial cut of size ≤2r.

- Three or more partially selected blocks cost ≥3r>2r internally.
- With two partial blocks each must use an internal minimum cut r and *every matching edge between blocks must be uncut*. In every uniform block and in every internal-minimum partial block, all B bits are uniform. But a partial block has matching A bits with one differing bit (since r+1≥3). Its next block therefore cannot have the identical matching B word, contradiction. This remains true for two blocks.
- With one partial block, if the remaining uniform blocks are nonuniform as a sequence, an adjacent transition among them costs r+1 exterior crossings, plus internal ≥r: too much. If they all have the same status, count the minority subset inside the partial block. The exterior edges restore at least the original removed matching crossings, because for each missing local edge endpoints x,y relative to the common exterior status c, 1[x≠c]+1[y≠c]≥1[x≠y]. The total thus bounds the full K_{r+2,r+1} cut below, so the minority must be a singleton.
- With no partial blocks a nontrivial cyclic run has at least two transitions, costing ≥2(r+1)>2r.

Thus every global cut of size ≤2r isolates a singleton on one side. Deleting ≤2r edges cannot produce at least three components: each component boundary would be one of these cuts, requiring every component to be a singleton (a complement of a singleton is impossible in ≥3 components), and then a union of two components is a forbidden two-site cut since n≥14. If there are two components, one is a singleton, automatically coprime to g. This proves the upper bound at every r≥2.

Exact finite supplemental replay verified both local cut facts for r=2,...,5, and all nonempty proper subsets of the two-block graphs at r=2,3 (16,382 and 262,142 cuts): the only small cuts are the 28 or 36 singleton/complement cuts respectively. The argument above is all-order, these checks are not its basis.

## Archive bridges

- [Odd-group biregular quotient modules](https://github.com/eliottcassidy2000/math/commit/7b6e2c7aa235c4b18196c398ac90e5d398f6d6d4): a biregular symmetry does not imply modules without a separate condition; here the cyclic block couplings deliberately break the small cuts.
- [Optimal noisy leaf multiplicities](https://github.com/eliottcassidy2000/math/commit/07356c5c2f910c6cafc0412d6dc535b92bb29101): degree-constrained optimal observation banks; our noise can affect distinct physical graph edges, not repeated leaf queries.
- [The 12/7 transverse probe gadget](https://github.com/eliottcassidy2000/math/commit/966e0e76a8f221e9175170b8fc475d27804cff9f) has the same two-error density as this theorem at r=2, but an entirely different direct-seam edit model. The harmonic density now extends to (r+1)(r+2)/(2r+3), based on the independent degree shore and a literal cyclic matching replacement.
- The current Ramanujan two-error K4,3 and Heraclitus odd-gcd banks initiated this generalization; their proofs at two errors do not imply the arbitrary-error claim without the local cut and lower-bound arguments above.
