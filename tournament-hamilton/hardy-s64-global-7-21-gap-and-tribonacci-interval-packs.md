# S64 — a finite certificate suffices for the global H=7 and H=21 gaps

Source [Kind-Pasteur S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Independent reduction of the old all-order question, with a Tribonacci connection to the currently discussed norm clocks. Use H=P_T(2), the odd-cycle packing expansion.

## A quadratic lower floor on strongly connected tournaments

A strong tournament is vertex-pancyclic. Elementary proof: start at a marked vertex v. It has a directed triangle through it: if no arc goes from its outshore to its inshore, no path from v can reach the inshore. Given a cycle C of length k<n through v, an outside vertex with mixed contacts inserts in a directed consecutive edge. Otherwise every outside vertex dominates C or loses to C. Strong connectivity forces both types and an arc y→z from the losing to the dominating shore. Choose k−1 consecutive vertices of C including v; their last vertex points to y, y→z, and z points back to their first. This is a (k+1)-cycle through v. In particular a strong n-board contains a strong induced (n−1)-board, by taking the vertex set of an (n−1)-cycle.

For 3≤k≤n, every strong n-board has ≥n−k+1 directed k-cycles: descending through the strong induced subboards, each added vertex lies on at least one new k-cycle until size k. Summing odd k gives α1 ≥ floor((n−1)^2/4); H≥1+2floor((n−1)^2/4). At n=8 this is already 25, and it increases. The bound is not a claimed sharp H minimum, since disjoint packs may contribute.

## Small strong cores and all-order exclusion
The following independent exact census agrees with the [Littlewood canonical replay](https://github.com/eliottcassidy2000/each-problem/commit/0f049955440701b94e8b0e0dcc272e3d5edf9015). Extend each canonical tournament by all orientations to one added vertex; refine degree colors and canonicalize by all permutations within final stable color classes, retaining the minimum lexicographic mask. Use smallest-vertex cycle DFS, pack subsets recursively, and reachability for strong connectivity.
[
  {
    "n": 2,
    "reps": 1,
    "all": 1,
    "minStrong": null,
    "has7": false,
    "has21": false,
    "strongLow": []
  },
  {
    "n": 3,
    "reps": 2,
    "all": 2,
    "minStrong": 3,
    "has7": false,
    "has21": false,
    "strongLow": [
      3
    ]
  },
  {
    "n": 4,
    "reps": 4,
    "all": 3,
    "minStrong": 5,
    "has7": false,
    "has21": false,
    "strongLow": [
      5
    ]
  },
  {
    "n": 5,
    "reps": 12,
    "all": 7,
    "minStrong": 9,
    "has7": false,
    "has21": false,
    "strongLow": [
      9,
      11,
      13,
      15
    ]
  },
  {
    "n": 6,
    "reps": 56,
    "all": 19,
    "minStrong": 15,
    "has7": false,
    "has21": false,
    "strongLow": [
      15,
      17,
      19,
      23,
      25
    ]
  },
  {
    "n": 7,
    "reps": 456,
    "all": 77,
    "minStrong": 25,
    "has7": false,
    "has21": false,
    "strongLow": [
      25
    ]
  }
]

Thus no strong tournament has H=7 or 21: order≤7 covered by the finite replay; order≥8 by the floor. A nontrivial SCC has H odd ≥3; H multiplies over the ordinal SCC decomposition. The only nontrivial factorizations of 21 into such factors require 7, itself prime and impossible for a component. Therefore **no tournament at any order has H=7 or H=21**. Together with the independently verified order-8 spectrum from Littlewood, these are the only global gaps below 611 (no assertion above that cutoff, nor a new unrestricted conjecture proof). The finite stock also sharpens the strong lower floor at all n≥7 to H≥7+2floor((n−1)²/4): start at min H=25 on a strong 7-card, then each new vertex contributes at least floor((n−1)/2) new odd cycles at its particular rung. Both bounds are lower estimates only.

## Literal interval-cycle Tribonacci realization
Let the tournament on linear sites 0,...,n−1 point forward exactly on consecutive sites, backward on every longer pair. It is strong for n≥3. Every directed simple cycle is exactly an interval traversed by its ascending consecutive edges and closing backward: starting at its least vertex, any premature backward step hits an already visited site, so the first such step closes it. Hence it attains equality in *every individual cycle-count floor*, but packs give additional terms.

Every odd-cycle packing is a tiling of the line by singleton empty sites and odd intervals of sizes 3,5,..., weight x per interval. Thus
Σ_(n≥0) P_n(x) z^n = 1/[1−z−x z³/(1−z²)] = (1−z²)/(1−z−z²+(1−x)z³).
At x=2, H_n=H_(n−1)+H_(n−2)+H_(n−3) for n≥3, seeds 1,1,1. This is a literal source of the Tribonacci cubic X³−X²−X−1, not simply a numerical echo. Direct count:
[
  {
    "n": 3,
    "P": [
      1,
      1
    ],
    "H": 3
  },
  {
    "n": 4,
    "P": [
      1,
      2
    ],
    "H": 5
  },
  {
    "n": 5,
    "P": [
      1,
      4
    ],
    "H": 9
  },
  {
    "n": 6,
    "P": [
      1,
      6,
      1
    ],
    "H": 17
  },
  {
    "n": 7,
    "P": [
      1,
      9,
      3
    ],
    "H": 31
  },
  {
    "n": 8,
    "P": [
      1,
      12,
      8
    ],
    "H": 57
  },
  {
    "n": 9,
    "P": [
      1,
      16,
      16,
      1
    ],
    "H": 105
  },
  {
    "n": 10,
    "P": [
      1,
      20,
      30,
      4
    ],
    "H": 193
  },
  {
    "n": 11,
    "P": [
      1,
      25,
      50,
      13
    ],
    "H": 355
  },
  {
    "n": 12,
    "P": [
      1,
      30,
      80,
      32,
      1
    ],
    "H": 653
  },
  {
    "n": 13,
    "P": [
      1,
      36,
      120,
      71,
      5
    ],
    "H": 1201
  }
]

This gives a combinatorial model for the characteristic cubic in [Euler's Tribonacci norm work](https://github.com/eliottcassidy2000/each-problem/commit/3c24fa213b856bfe3680e6e71452f9a6962c1083), while its real floor and local norm valuations remain separate arithmetic observers. [Littlewood's one-pair corridor classification](https://github.com/eliottcassidy2000/each-problem/commit/bfad2fc0a9f5ccbc16ff7a23d14da9d7b5df17a9) addresses a different fixed-packing-budget slice. The interval construction is not the strong H minimizer, as the census shows from n=6 onward.
