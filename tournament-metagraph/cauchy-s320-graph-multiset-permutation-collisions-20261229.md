# S320: path-independent graph multiset loses the entire ordered SCC word

Source https://github.com/eliottcassidy2000/math/commit/249955fb0078043a6b67dd1b5291a2ad47f90f89 . The fixed-path graph chart is an invertible encoding of a marked tournament, but the proposed canonical graph and even the complete unmarked graph multiset are not injective. Distinguish degree-even graphs and Royle's character-even graphs, as in S317–319.

Define Φ(T) as the multiset of unlabelled undirected graphs G_P obtained from all ordered directed Hamilton paths P of T, retaining forward arcs as graph edges. The total multiplicity is H(T). Reversing both T and P does not change G_P, so Φ(T)=Φ(T^op). Also:
* No isomorphism-equivariant choice of an individual ordered Hamilton path exists on any T with nontrivial automorphism: the action on ordered paths is free, since fixing the sequence fixes every vertex.
* Distinct outdegrees occur only in the transitive class: the n distinct scores must be 0,...,n−1; inductively the score-(n−1) vertex dominates, leaving the same distinct lower scores. Calling this case generic is incorrect.
* A minimum parity-violation value is well-defined but does not itself select a graph or give injectivity.

## Exact commutative convolution and exponential indistinguishability

For the ordinal sum T⊕U (all arcs T→U), every HP visits the summands contiguously in order. Conversely concatenating two HPs gives an HP. Its forward graph is the graph join G_P * G_Q, i.e. the union with every cross-edge present. Therefore Φ(T⊕U) is the multiset join convolution of Φ(T), Φ(U), multiplicities multiplying and adding upon repeated class. Graph join is commutative and associative. In particular every permutation of any multiset of strong SCCs gives exactly the same entire Φ spectrum. Also any independent replacements of SCCs by their converses preserve it. This is more information loss than global converse.

For explicit exponential family at order 4r, use r singleton SCCs and r directed triangles. Each ordered word is a distinct tournament class, since the SCC order is intrinsic. A directed triangle has exactly three HPs, each forwarding graph is the three-site path, and a singleton has one. Every resulting Φ consists of 3^r copies of one graph: the join of r paths of length two and r singleton graphs. Hence a single full Φ multiset fiber has binom(2r,r) distinct ordinary tournament classes. Converse reverses the word, so at least binom(2r,r)/2 remain even after merging converses. The exponential rate is (sqrt(2))^n up to a polynomial factor. Every rule selecting a graph solely from the unmarked multiset, including a canonical minimum degree-parity deficit with lexicographic graph tie-break, is constant on this entire family. At n=5 the three placements of a directed triangle among two singleton SCCs are the first collision not explained just by converse: all H=3 and Φ is three copies of K₅ minus one edge.

## Exact orbit replay through order seven

Enumerated tournament isomorphism classes and graph isomorphism classes by marking all labelings of each first unvisited bitmask. For each tournament representative, enumerate each vertex permutation and retain paths whose consecutive arcs are forward. Record the canonical graph (minimum bitmask among its labelings) for each forward-edge graph, keeping multiplicities. Count distinct multisets, also within the strongly connected stratum. The last column of the raw data records max multiset fiber, and canonicalTargets uses minimum degree-parity violations then minimum canonical graph mask. Results:
```
[
  {
    "n": 3,
    "T": 2,
    "phi": 2,
    "strongClasses": 1,
    "strongPhi": 1,
    "strongNonconverse": null,
    "firstNonconverse": null,
    "canonicalTargets": 2,
    "maxFiber": 1
  },
  {
    "n": 4,
    "T": 4,
    "phi": 3,
    "strongClasses": 1,
    "strongPhi": 1,
    "strongNonconverse": null,
    "firstNonconverse": null,
    "canonicalTargets": 3,
    "maxFiber": 2
  },
  {
    "n": 5,
    "T": 12,
    "phi": 9,
    "strongClasses": 6,
    "strongPhi": 6,
    "strongNonconverse": null,
    "firstNonconverse": [
      {
        "b": 2,
        "op": 11,
        "out": [
          1,
          1,
          1,
          3,
          4
        ],
        "strongT": false
      },
      {
        "b": 5,
        "op": 5,
        "out": [
          2,
          0,
          2,
          2,
          4
        ],
        "strongT": false
      },
      {
        "b": 11,
        "op": 2,
        "out": [
          3,
          0,
          1,
          3,
          3
        ],
        "strongT": false
      }
    ],
    "canonicalTargets": 9,
    "maxFiber": 3
  },
  {
    "n": 6,
    "T": 56,
    "phi": 32,
    "strongClasses": 35,
    "strongPhi": 22,
    "strongNonconverse": null,
    "firstNonconverse": [
      {
        "b": 2,
        "op": 23,
        "out": [
          1,
          1,
          1,
          3,
          4,
          5
        ],
        "strongT": false
      },
      {
        "b": 5,
        "op": 11,
        "out": [
          2,
          0,
          2,
          2,
          4,
          5
        ],
        "strongT": false
      },
      {
        "b": 11,
        "op": 5,
        "out": [
          3,
          0,
          1,
          3,
          3,
          5
        ],
        "strongT": false
      },
      {
        "b": 23,
        "op": 2,
        "out": [
          4,
          0,
          1,
          2,
          4,
          4
        ],
        "strongT": false
      }
    ],
    "canonicalTargets": 22,
    "maxFiber": 4
  },
  {
    "n": 7,
    "T": 456,
    "phi": 249,
    "strongClasses": 353,
    "strongPhi": 216,
    "strongNonconverse": null,
    "firstNonconverse": [
      {
        "b": 2,
        "op": 47,
        "out": [
          1,
          1,
          1,
          3,
          4,
          5,
          6
        ],
        "strongT": false
      },
      {
        "b": 5,
        "op": 23,
        "out": [
          2,
          0,
          2,
          2,
          4,
          5,
          6
        ],
        "strongT": false
      },
      {
        "b": 11,
        "op": 11,
        "out": [
          3,
          0,
          1,
          3,
          3,
          5,
          6
        ],
        "strongT": false
      },
      {
        "b": 23,
        "op": 5,
        "out": [
          4,
          0,
          1,
          2,
          4,
          4,
          6
        ],
        "strongT": false
      },
      {
        "b": 47,
        "op": 2,
        "out": [
          5,
          0,
          1,
          2,
          3,
          5,
          5
        ],
        "strongT": false
      }
    ],
    "canonicalTargets": 154,
    "maxFiber": 5
  }
]
```

At order seven there are 216 distinct Φ multisets among 353 strong ordinary tournament classes; every collision within the strong stratum through n=7 is converse-equivalence. In contrast all 456 classes give just 249 distinct multisets, and the stipulated canonical single-graph image has only 154 targets. No inference of strong injectivity at arbitrary order is licensed by this finite census. The full marked graph (graph plus order) still reconstructs T by S319; the mark is what prevents this loss.

Archive draws: https://github.com/eliottcassidy2000/math/commit/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631 prime-race carrier with SCC sizes including one triangle and many singletons, exactly the sort of word this multiset loses; https://github.com/eliottcassidy2000/math/commit/50976751d29a4478c72c292c4485e3924a81d91b separate parity faces, preventing conflation of Eulerian and orientation-character graphs; https://github.com/eliottcassidy2000/math/commit/88269eb0be980b117bd3b4016dec91b6c14377b3 radial versus cross-shell read, contrasting a complete radial marginal with its missing mixed direction. The atlas marked-matrix-halves principle explains retaining ordered sides instead of an unmarked join. The recent rooted Moore boundary forest-rank codec reconstructs every marked permutation; here no compression can invert Φ on the exhibited exponential family. No natural Royle bijection or proof of Chan–Pak.
