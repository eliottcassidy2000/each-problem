# S126 — literal map-graph obstruction and quadratic saturation lower bound

Source: [mac-mini S126 / THM-1390](https://github.com/eliottcassidy2000/math/commit/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c). It left open whether the waggly hierarchy is literally a planar-witness map graph and refuted d_sat=n-2 at n=7. The answer is already negative at n=5.

A map graph is the half-square on one side of a planar bipartite witness. Induced subgraphs are map graphs (delete the other selected vertices from the witness). If a map graph is triangle-free, every witness vertex has degree at most 2; suppress the degree-two vertices and discard leaves/parallel duplicates to obtain a planar graph. Therefore an induced K3,3 rules out **any** map-graph representation, not only a bounded-multiplicity one.

Enumerate the fixed Hamilton-path tiling cube as in S126, with 0-based labels, lexicographic unordered-pair bits and bit=1 meaning i→j for i<j. All consecutive bits are 0. Canonical identifier is the minimum full-mask integer among every relabelling. Compute D(C,C') as the minimum Hamming distance of all pairs of tiling representatives. At n=5 the six canonical IDs [4,40,9 | 8,5,41] have distance table

```
0 2 2 1 1 1
2 0 2 1 1 1
2 2 0 1 1 1
1 1 1 0 2 2
1 1 1 2 0 2
1 1 1 2 2 0
```

Thus G^(<=1) contains induced K3,3. At n=6, the IDs [4,88,179 | 26,5,148] have

```
0 3 3 2 1 2
3 0 3 2 2 1
3 3 0 2 2 2
2 2 2 0 3 3
1 2 2 3 0 3
2 1 2 3 3 0
```

so G^(<=2) is also not a map graph. Exact census enumerates 64 and 1024 tilings and every pair and all permutations, recovering 12 and 56 classes. n=4's G^(<=1) is K4 minus one edge, planar, and its later complete layer is planar; hence n=5 is the first n with a literal obstruction. Full 64-tiling coincidence does not suffice for planar geometry.

## Universal lower bound

Let N=n(n-1)/2. In the fixed-path tiling distance from the transitive class to T, the transitive class has only the zero tiling and the minimum over T's directed Hamilton path orders equals its minimum feedback arc set number: an order minimizing backwards arcs cannot have an adjacent backwards pair (swapping that pair strictly improves it), so is a directed Hamilton path.

For a uniformly random labelled tournament, in each fixed order the backwards arc count has Bin(N,1/2) distribution. Hoeffding and the union bound over n! orders show there exists T whose every order has at least N/2-sqrt((N/2) log(2 n!)) backwards arcs. Consequently

d_sat(n) >= N/2 - sqrt((N/2) log(2 n!)) = n²/4 - O(n^(3/2) sqrt(log n)).

In particular saturation depth is quadratic-order (trivial upper bound C(n-1,2)), permanently excluding any linear model. Do not conflate the pairwise minimum over fixed-path representatives with the graph-metric quotient closure; a triangle inequality would need a separate proof. The lower bound uses the archived direct distance definition.

The old 64-tiling fiber, K5/K3,3 planar duality and score-neighborhood canonicalisation now have a precise common test. Hardy's named physical carrier obstruction and the peer signed-lift tree distinction are analogous: admissible quotient labels do not certify a planar witness. No Chan–Pak or Collatz proof claimed.

Reproduction sketch: generate every mask with all consecutive bits zero, compute canonical IDs by the minimum mask of n! relabelled matrices, then for every pair x,y of tile masks update minimum[canon(x),canon(y)] with popcount(x xor y). Inspect the six displayed IDs; their tables certify induced K3,3 directly.
