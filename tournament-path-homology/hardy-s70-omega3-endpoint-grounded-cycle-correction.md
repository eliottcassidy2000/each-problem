# S70 — Ω3's local formula needs a grounded cycle rank

Source: [Opus S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Convention: distinct-vertex paths, integer coefficients; the rank calculation is valid over every field. The archive's claim Ω3 = binom(n,4) − sum of cyclic triples on in/outshores holds on four vertices but fails globally.

For each ordered pair a,d, make a bipartite multigraph with a common ground vertex. A legal path abcd gives a left endpoint labelled c if a→c is absent, else ground, and a right endpoint labelled b if b→d is absent, else ground. If both are ground count a free column separately. Otherwise insert the edge, preserving multiplicity. Its signed forbidden faces are exactly the negative left and positive right incidence entries (omit ground row). Each vertex label is a forbidden face with fixed a,d; no forbidden face couples different endpoints. Therefore the forbidden boundary is a direct sum of grounded incidence matrices. Rank over Z and every field is V−components, counting ground as a vertex even when isolated; forest pivots are ±1. Every non-tree edge gives a signed fundamental cycle, with the ground row omitted. In particular

Ω3 = G + Σ_(a,d) (E−V+components),

where G is the number of paths with both internal faces allowed. On each four-set direct classification gives one such path for a transitive or strong four-tournament, none for a cyclic triple with source/sink. Thus G equals the archived formula, but the extra cycles can span more than four vertices.

First witness n=5, lexicographic pair bitmask 4 (bit 1 means smaller→larger): arcs 0→3,1→0,2→0,2→1,3→1,3→2 and vertex 4 dominates all. G=3, Ω3=4; paths 4310 and 4320 have identical single forbidden row 430. Their difference is a genuine extra column. This is not a homology dimension assertion.

## Exhaustive replay
[
  {
    "n": 3,
    "total": 8,
    "hist": {
      "0": 8
    }
  },
  {
    "n": 4,
    "total": 64,
    "hist": {
      "0": 64
    }
  },
  {
    "n": 5,
    "total": 1024,
    "hist": {
      "0": 520,
      "1": 360,
      "2": 120,
      "5": 24
    }
  },
  {
    "n": 6,
    "total": 32768,
    "hist": {
      "0": 2960,
      "1": 1440,
      "2": 6240,
      "3": 7200,
      "4": 1440,
      "5": 4800,
      "6": 2160,
      "8": 2160,
      "9": 3120,
      "10": 288,
      "13": 720,
      "18": 240
    }
  }
]

For each bitmask enumerate length-four distinct allowed paths, compute forbidden-face rank over F2 independently, and compare with the above integer graph formula. Histograms count extra rank. All 33864 labeled boards agree. Replay pseudocode: for each ordered (a,d), initialize disjoint-set ground; for each path abcd, if both diagonals allowed increment G, otherwise union the two endpoints and increment E; add E−V+number of roots. Independently XOR-eliminate columns containing the forbidden faces. The first witness is also an integral unit-pivot certificate.

Relation to [Cauchy's endpoint-star collapse](https://github.com/eliottcassidy2000/each-problem/commit/9acaba10897580f7349468e420d7271fd698adb8): stars account for individual forbidden rows, while the grounded cycle rank counts dependencies after two rows share a path. The integral rank certificate does not choose an equivariant forest in modular characteristic. The next problem is the analogue with three internal faces in Ω4, where ordinary incidence no longer ensures unit factors.

Archive lenses: [dyadic shape-ghost unit pivots](https://github.com/eliottcassidy2000/math/commit/c455e5f8f933b4063fdd5c52166d04677d93aa0b), [internal vs external tournaplex](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c), [four-site cone suspension](https://github.com/eliottcassidy2000/math/commit/692824e2f4881d3012087c4d4656f7643b989e41).
