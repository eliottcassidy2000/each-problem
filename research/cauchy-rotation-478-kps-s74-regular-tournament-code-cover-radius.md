# S74 transfer 478: exact covering radius of the regular/near-regular tournament code

Source [S74](https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481) studies tournament H-fibers as codes and sampled covering radii. We isolate the **degree-balanced code**, without assuming it equals the Hamilton-maximizer code at general order.

## Theorem
Let n=2m+1 or 2m. The binary code consists of all labeled regular tournaments if n is odd, or all near-regular tournaments (scores m−1,m) if n is even. Its covering radius in the arc-flip Hamming cube is exactly
 R_(2m+1)=m(m+1)/2,   R_(2m)=m(m−1)/2.
For n≥3 odd or n≥4 even, the farthest boards are exactly the ordinal sums A→B→C (and A→C) in which some outer blocks may be empty, all interiors are arbitrary, and:
- odd n: |B|∈{m,m+1}, |A|+|C|=n−|B|;
- even n: |B|∈{m,m+1}, |A|+|C|=n−|B|.
The latter is potentially nonunique as a partition; this characterizes existence of such a cut, not a unique labeled decomposition.

## Proof via integral flow dual
For fixed T, route one unit on an old arc i→j iff it is flipped; the out-minus-in flow at i is the amount its old outdegree must decrease. Use capacity one and unit cost. At odd n prescribe divergence d_i−m. At even n introduce a dummy sink with demand m, and arcs from each vertex to that sink of capacity one and zero cost; prescribe divergence d_i−(m−1) including its sink flow. The zero-cost unit sent to sink marks the final high score m. A feasible integral flow exists because a balanced tournament exists (odd cyclic carousel; even delete one vertex from the next odd carousel), and every feasible integral flow represents exactly the chosen reversals. By integrality and the usual min-cost flow dual, an optimal integral potential vector φ exists. Equivalently use shortest-path integer potentials in the residual network of an optimum, where there is no negative-cost directed cycle. In the even case choose the dummy potential zero.

For odd n the exact distance is the maximum over integer φ of
 Σ_i (d_i−m)φ_i − Σ_{i→j} max(0,φ_i−φ_j−1).
For even n it is
 Σ_i (d_i−(m−1))φ_i − Σ_{i→j} max(0,φ_i−φ_j−1) − Σ_i max(0,φ_i).
Since each unordered pair contributes half of the signed degree difference, for potential difference a=|φ_i−φ_j| the largest possible single-pair contribution is 0 if a=0, otherwise 1−a/2. It is achieved by directing from the higher potential to the lower; for a≥1 the opposite orientation loses exactly one. Thus pairs differing by 1 contribute at most 1/2, those differing by 2 at most zero and longer differences strictly negatively.

Odd n: the positive pairs are bounded by E O, the product of the numbers of even and odd potentials. Hence the dual is at most EO/2≤m(m+1)/2.
Even n: in addition the linear extra term is Σ_i φ_i/2−Σ_i max(0,φ_i)=−Σ_i|φ_i|/2. Since Σ|φ_i|≥O, the bound is O(E−1)/2≤m(m−1)/2.

For equality in the odd bound the parity split must be as balanced as possible, all opposite-parity pairs must differ by exactly one and all same-parity pairs by at most two. Hence all values lie in at most three consecutive levels and their nonempty ordering is an ordinal sum (the favorable direction is necessary for any positive difference). The middle level has cardinality m or m+1. A two-level case can be viewed as having one empty outer block. Conversely such a three-layer ordinal split supplies the potential levels −1,0,1; the dual achieves the bound. For even n equality in Σ|φ_i|≥O requires even potentials all zero, odd potentials ±1. Equality in O(E−1) requires O=m or m−1, hence the middle block has size m or m+1; all interlevel arcs must again point down. Conversely these potential values certify the bound. Transitive boards supply such cuts, so both radii are achieved.

The proof is exact for the edit metric, not only a score lower bound. The radius is of the balanced-degree code, not the code of H-maximizers.

## Minimum distance and contact valency
At odd order two distinct regular orientations differ by a balanced directed subgraph of old arcs, hence by at least three arcs. Every regular tournament n≥3 contains a directed triangle, whose reversal preserves scores; thus minimum distance is exactly 3. Each codeword has precisely c3=n(n²−1)/24 distance-three neighbors: an Eulerian difference of size three is a directed triangle, and the triangle count follows by subtracting Σ binom(d_i,2) from binom(n,3). At even order every near-regular tournament has exactly m(m+1)/2 one-flip neighbors within the code, the arcs from a score-m vertex to a score-(m−1) vertex. Count their number by subtracting binom(m,2) from the total m² outdegrees of the high shore. Such a flip exchanges their scores; no other single flip qualifies.

## Exact replay
Multi-source BFS on the entire labeled arc cube starting at all balanced-degree orientations gives:
```json
[
  {
    "n": 3,
    "code": 2,
    "hist": {
      "0": 2,
      "1": 6
    }
  },
  {
    "n": 4,
    "code": 24,
    "hist": {
      "0": 24,
      "1": 40
    }
  },
  {
    "n": 5,
    "code": 24,
    "hist": {
      "0": 24,
      "1": 240,
      "2": 520,
      "3": 240
    }
  },
  {
    "n": 6,
    "code": 2640,
    "hist": {
      "0": 2640,
      "1": 12720,
      "2": 13488,
      "3": 3920
    }
  },
  {
    "n": 7,
    "code": 2640,
    "hist": {
      "0": 2640,
      "1": 55440,
      "2": 339360,
      "3": 731360,
      "4": 664608,
      "5": 265104,
      "6": 38640
    }
  }
]
```
This is a complete labeled census through n=7 (2,131,016 masks), not sampled pairwise distances. The largest histogram index agrees with the formula. Reproducible procedure: assign distance zero to masks with every score floor or ceil((n−1)/2), enumerate neighbors by XOR of one edge bit, and use ordinary FIFO BFS.

## Connections
- [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d): the radius uses an integral score correction but accounts for actual directed capacities.
- [Score polytope flip metric](https://github.com/eliottcassidy2000/math/commit/b42484de0283ca7cb05b84eb6915548204cc9611): flow turns a local reversal budget into a global distance.
- [Local triangle flip and score neutrality](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): the odd-degree code's distance-three contacts are literal cyclic triangles.
- Peer [blue score-shell currents](https://github.com/eliottcassidy2000/each-problem/commit/6e73f8d51bc8729e57e18519c2f0a3c1a30db25f) keeps each physical score transfer. The covering radius similarly follows from a signed individual potential, not a scalar average.

Open: exact covering radius of the actual Hamilton-maximizer code, and whether special extremizers such as carousel boards form a much sparser code. No general H-maximization theorem follows.
