# S318: actual Royle-odd metagraph, a twin-guarded giant component and typical degree

Source: https://github.com/eliottcassidy2000/math/commit/31bbfb87db091bbe70e260fedb2541503bbcf43f . As corrected in S317 https://github.com/eliottcassidy2000/each-problem/commit/fdda103351771b2ea228001806c56ae6bd903d88, Royle-odd means nontrivial edge-orientation reversal character of the automorphism group (not all degrees odd); the corrected asymptotic D(n)/T(n) is binom(n,2)2^(2−n)(1+O(n²2^−n)), not the archived 2^(3−2n) law. Here D(n) counts actual graph isomorphism classes. We study their induced one-edge-toggle quotient; all edits below concern this graph cube, not a tournament.

## Monotone guarded path
For n≥6, every graph containing an adjacent twin pair has a path of single *additions* to K_n on which every intermediate graph contains adjacent twins. Fix a,b twins. First add all missing edges between outside vertices; none touches a,b. Among the n−2 outside vertices, two u,v have identical adjacency bit to {a,b}, by pigeonhole. They now are adjacent twins. Keeping u,v fixed, fill missing edges between {a,b} and the remaining outside vertices; u,v remain twins. At least two remaining outside vertices exist, since n≥6. They are now universal, hence another adjacent twin pair. Use them to guard the last missing edges from {a,b} to {u,v}. The path is monotone, so its distance from G to the complete class is exactly m−|E(G)|. Twin transpositions reverse exactly the orientation of their adjacent edge modulo two; thus every intermediate graph is Royle-odd.

By S317 all but O(n²2^−n) of the dark classes possess a unique adjacent-twin transposition as their full automorphism group. Therefore the dark metagraph has a component containing fraction 1−O(n²2^−n) of its vertices. This is not a connectedness theorem for all dark classes, nor does it follow from the archive's all-degree-odd graph. Indeed the latter class never survives a single or two distinct edge toggle; symmetric differences must have all even degrees, hence any nonzero legal difference has at least three edges and triangles generate its entire cycle space.

## Typical dark class has exactly binom(n−2,2) distinct dark neighbors
Let G have exactly one adjacent twin pair {a,b} and Aut(G)=C2. All edges within its complement may be toggled safely, even if the new graph develops extra symmetry. The twin edge and the 2(n−2) contact edges are not legal unless some other odd automorphism appears. Classes with nontrivial automorphism not of this unique adjacent-twin form are an O(n²2^−n) fraction by S317. Each such class has at most m neighbors, so classes adjacent to one of them are an O(n^4 2^−n) fraction.

It remains to handle the possibility of a different unique twin pair after one edit. Sample the uniform labelled graph with fixed adjacent twin pair a,b: outside edges and common contact bits are independent fair bits. The fixed-pair labels of every unique-twin class have exactly (n−2)! realizations, and S317 gives that these exhaust proportion 1−O(n²2^−n) of the fixed-pair model. For any distinct potential pair u,v, its equality tests at the vertices outside {a,b,u,v} are independent fair equalities; each test compares two independent bits even when u or v equals a or b. One edit can repair at most one of these tests. The chance that there is some such near-twin pair is at most binom(n,2)·(n+1)·2^(−(n−4)) = O(n³2^−n). Consequently, outside an O(n^4 2^−n) exceptional class fraction, the legal labelled toggles are exactly the binom(n−2,2) external edges.

These give distinct quotient neighbors with probability approaching one at a quantified rate. Exclude additionally graphs adjacent to exceptional classes, as above, so every resulting dark neighbor has a unique adjacent twin pair. An isomorphism identifying two distinct external toggles must preserve the named twin pair as a set. Its nontrivial permutation sigma of the N=n−2 outside vertices then moves the underlying outside graph by at most two edge bits (identity on outside could not identify distinct toggles). For fixed sigma, an error set of at most two pairs determines consistency conditions on each pair orbit, leaving at most 2^C(sigma) outside graphs per error set. Union bound over error sets costs O(N^4); sum over nonidentity sigma of 2^(C(sigma)−binom(N,2)) is O(N²2^−N) by the support-defect bound and transposition term proved in S317. Thus the probability of any such near automorphism is O(n^6 2^−n). The dark quotient degree equals binom(n−2,2) outside an O(n^6 2^−n) fraction. In particular the labeled and quotient degree agree asymptotically for the predominant stratum. The constraint is much more local than the full dark classification.

## Exact graph-orbit replay
Enumerate graph masks, canonize by marking each orbit using all vertex permutations. For every automorphism count present edges whose ordered endpoints are reversed by the permutation, modulo two. Odd iff any parity is one. For each canonical graph, test each edge toggle and quotient to its class; retain odd endpoints. Record connected components, not just counts of edges. Exact results through n=7:
```
[
  {
    "n": 2,
    "total": 2,
    "odd": 1,
    "twin": 1,
    "typ": 1,
    "components": [
      1
    ],
    "edges": 0,
    "typdegrees": {
      "0": 1
    }
  },
  {
    "n": 3,
    "total": 4,
    "odd": 2,
    "twin": 2,
    "typ": 1,
    "components": [
      1,
      1
    ],
    "edges": 0,
    "typdegrees": {
      "0": 1
    }
  },
  {
    "n": 4,
    "total": 11,
    "odd": 7,
    "twin": 6,
    "typ": 1,
    "components": [
      7
    ],
    "edges": 6,
    "typdegrees": {
      "5": 1
    }
  },
  {
    "n": 5,
    "total": 34,
    "odd": 22,
    "twin": 18,
    "typ": 3,
    "components": [
      21,
      1
    ],
    "edges": 29,
    "typdegrees": {
      "5": 1,
      "9": 2
    }
  },
  {
    "n": 6,
    "total": 156,
    "odd": 100,
    "twin": 78,
    "typ": 13,
    "components": [
      100
    ],
    "edges": 216,
    "typdegrees": {
      "6": 4,
      "8": 2,
      "10": 3,
      "12": 4
    }
  },
  {
    "n": 7,
    "total": 1044,
    "odd": 588,
    "twin": 456,
    "typ": 107,
    "components": [
      581,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "edges": 2043,
    "typdegrees": {
      "10": 39,
      "12": 29,
      "14": 28,
      "16": 11
    }
  }
]
```
The typical-degree histogram here counts legal labelled toggles on the single-transposition stratum. The asymptotic equality is not forced at these small sizes. The n=7 quotient has a 581-class component and seven isolated vertices. This gives a literal obstruction to an all-order connectedness extrapolation.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/7d48fc3e339e125bc2ce9e0c55bc4ad3c61c7d32 preserves an actual marked witness under near-dilate transport; here the consecutive guards give a different physical transport. https://github.com/eliottcassidy2000/math/commit/798109941e8b340de67da5afc05222ef39ace5fc separates a named exceptional arc from a coarse coverage count; our near symmetry changes the low-degree fringe. https://github.com/eliottcassidy2000/math/commit/b9f804adce181c092a67fe59cefcb3b30dad5fce compares local predictive choice to actual coding cost; our quotient degree requires an isomorphism-collision bound, not just a legal-edge estimate. The atlas guarded-computation entry suggests the twin anchor and guard handoff (https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md). The recent near-twin metagraph result of Nemenyi (https://github.com/eliottcassidy2000/proven-conjectures/commit/593ed74f9cbc6fd249db4a6d15b294da4b036e25) is a genuinely different signed cube, but the support-defect price is transferable. No Chan–Pak or Gilbreath proof follows.
