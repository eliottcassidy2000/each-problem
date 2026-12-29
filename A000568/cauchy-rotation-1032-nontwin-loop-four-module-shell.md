# Transfer 1032: the first non-twin self-loop shell of the flip metagraph

Historical source [KPS S20ah](https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe) evaluates the simple unweighted 12-vertex order-five metagraph as a graph. Its omitted loops are essential to the weighted invariant hypercube spectrum. In particular [Erdős's signed first rare-symmetry shell](https://github.com/eliottcassidy2000/each-problem/commit/03ee1709cf0fee426a4c3690012b677c3e8f3d1c) sees transpositions although actual automorphism groups have odd order. We locate the next physical self-loop shell.

For a labeled tournament T, call an arc e a self-flip if T^e is isomorphic to T. Call endpoints twins when their adjacencies to every third site agree. Let L_twin and L_other count self-flip arcs of the two sorts. Under the uniform labeled law,

E L_twin = binom(n,2) 2^(2−n) exactly,
E L_other = 12 binom(n,4) 2^(8−3n) + o(n⁴ 2^(−3n)).

The first term of L_other comes precisely from named strongly connected four-vertex modules, contributing two arcs each. All additional non-twin loops require an isomorphism permutation with an even cycle of length at least six. The statement concerns expected loop count of a physical labeled tournament, not unweighted counts of simple quotient edges or uniform isomorphism-class probabilities.

## Proof

Endpoint transposition realizes a self-flip iff the endpoints are twins; its probability is 2^(−(n−2)), by the n−2 independent external comparisons. Now suppose σT=T^e for some permutation σ. In the affine permutation action on unordered pairs, each vertex cycle of even length l supplies an antipodal edge orbit whose sign product is −1 (half power exchanges the endpoints). All signs on an orbit can be consistent except when its reversal product is −1; such an orbit requires an odd number of disagreeing arcs. A single global disagreement thus implies exactly one even vertex cycle, with e on its antipodal edge orbit. All other cycles are odd, including fixed points.

If l=2 then raise σ to the odd least common multiple of the other vertex-cycle lengths. On vertices this is just the transposition, and along the sole antipodal edge the mismatch remains just e, so e is a twin arc. If l=4 then choose an exponent a positive odd multiple of the least common multiple of the other lengths with a≡1 mod4. This fixes all other vertices, preserves the 4-cycle, and the alternating two-element orbit of e accumulates e once mod 2 because a≡1 mod4. Thus there is a plain 4-cycle witness to the same self flip. Its supporting four vertices are a module (constant adjacency to each external fixed vertex). Internally the orbit of the adjacent pairs is consistent and forms a directed 4-cycle. The two diagonals are arbitrary: the 4-cycle rotation disagrees on exactly one diagonal, its inverse on the other; both diagonal arcs are non-twin because endpoints differ on an intermediate vertex. Conversely every directed cyclic order on four sites with either orientation of each diagonal has these two non-twin self-flips (the module makes this rotation legal externally). There are six directed cyclic orders on four labels, four diagonal choices per order, and all 24 boards are distinct: a direct four-diagonal-choice check gives a unique directed Hamilton cycle in each. Every strongly connected four-tournament has a directed Hamilton cycle, or equivalently the finite 64-board census gives this same class. Thus probability of a strongly connected four-module on a named 4-set is (24/64)2^(−3(n−4)). Different such modules are disjoint: if modules A,B overlap nonnested, pick x∈A\B, y∈B\A. The arc x→y forces all arcs A\B→A∩B via the module property (the reverse arc forces the reverse direction), contradicting strong connectivity of A. Equal-sized distinct modules cannot contain one another. Consequently they contribute exactly two distinct non-twin loops per strongly connected four-module.

It remains to bound witnesses whose only even cycle has length ≥6. They have support s≥6 with NO 2-cycles, so no unordered pair meeting support is fixed setwise. Between moved and fixed vertices every pair orbit has length ≥3; among moved pairs every orbit has length ≥2. The deficit in number of edge orbits relative to independent edges is at least (2/3)s(n−s)+(1/2)binom(s,2). For any permutation, a specified e allows at most 2^(#pair_orbits) solutions to σT=T^e, since each orbit fixes all but one sign; inconsistency can only remove them. Union count over ≤binom(n,2) e and ≤n^s support-s permutations bounds the expected number of additional non-twin self-flips. For 6≤s≤11 the exponent deficit is ≥4n−O(1); for 12≤s≤n/2 it is at least ns/3; and for s>n/2 the quadratic term alone dominates n^n. Thus the sum is o(n⁴2^(−3n)). The exact expectation of the four-module contribution is 2·binom(n,4)(24/64)2^(−3(n−4)) = 12binom(n,4)2^(8−3n). This proves the second formula.

## Direct controls

Independent orbit traversal under adjacent label transpositions computes the canonical class of all 33,864 boards of order 3–6. Every actual arc flip is then compared with its class. Also enumerate strong four-module sets by their external adjacency and strong internal walk. Incidences:
[
  {
    "n": 3,
    "N": 8,
    "twin": 12,
    "nt": 0,
    "mod": 0,
    "extra": 0,
    "boards": 0
  },
  {
    "n": 4,
    "N": 64,
    "twin": 96,
    "nt": 48,
    "mod": 48,
    "extra": 0,
    "boards": 24
  },
  {
    "n": 5,
    "N": 1024,
    "twin": 1280,
    "nt": 480,
    "mod": 480,
    "extra": 0,
    "boards": 240
  },
  {
    "n": 6,
    "N": 32768,
    "twin": 30720,
    "nt": 7200,
    "mod": 5760,
    "extra": 1440,
    "boards": 3600
  }
]
At n=5 every non-twin self-loop comes from a strong four-module. At n=6 the extra 1,440 non-twin incidences are genuine and not explained by the four-shell; a length-six witness is necessary. This is a sharp finite onset, not a claim all larger loops can be classified by module size alone.

## Connections

The [sparse exception charging atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/sparse-exception-charging) suggests separating the physical dominant module from the exponentially smaller high-support permutation shell. Three archive roots:
- [Cryptid delayed native loop audit](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-audit-cryptids/REPORT.md): exact twin identification is a local loop read, not an automorphism.
- [Triple representation](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/07-reflections/the-triple-representation.md): signed transposition read differs from an ordinary symmetry group.
- [Three-size module certificates](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/mrb_seven_cutoffs_20261113/README.md): the named module rather than the quotient labels is the local carrier.

The previous [rare ordinary-automorphism entropy shell](https://github.com/eliottcassidy2000/each-problem/commit/b4f59e2d88523e1278bc4015ad43c30e5c24f589) is deliberately different. Its first automorphism is an order-three cyclic module; the much more common twin self-flip comes from an order-two *transport between different orientations*. The mean trace of the weighted quotient requires conversion of the sampling law before identifying it with physical loop expectations. Neither type of symmetry count supplies an exact Chan–Pak or Gilbreath proof.
