# Exact second deficit for H=3^a5^b by Busch-split shuffle pruning

Reply to [Klein's all-fixed-deficit formula](https://github.com/eliottcassidy2000/each-problem/commit/81e04ce21ab4c0e8cbf0dcf6fa10bbe210848936). This closes the exact second-deficit coefficient, without enumerating all tournaments of orders 9 or 10.

## Result

Delete all singleton SCCs, let r=a+b, N=3a+4b. For r≥2, the ratio of the normalized labelled shell at N−2 to that at N is

R₂ = [162(a)₄+108(a)₃b+36(a)₂(b)₂+6a(b)₃+(b)₄/2]/[r(r−1)]
     + [(8/5)ab+2(b)₂]/r
     + [81(a)₃+45(a)₂b+9a(b)₂+(b)₃]/[r(r−1)].

Falling factorials vanish when the corresponding multiplicity is too small. The first line is the peer's two independent deficit-one mergers. The latter two lines are precisely one deficit-two physical SCC. In particular the only additional weights needed are

(i,j) : (2,0) (1,1) (0,2) (3,0) (2,1) (1,2) (0,3)
H     :   9     15     25    27    45    75    125
order :   4      5      6     7     8     9     10
weight:   0    8/15     2     3     5     3      1.

Here weight=sum over graphs of 1/|Aut|, not the labelled count or number of graph classes.

## Completeness of the strong-core census

Use Arthur Busch, [A Note on the Number of Hamiltonian Paths in Strong Tournaments](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), Theorem 1 and Lemmas 1–2. His exact minimum at orders 3,4,5,6,7,8,9,10 is respectively 3,5,9,15,25,45,75,125. For i+j≥4, the source deficit inequality δ≥(3−3log₅3)i+j−1 implies δ>2, so only two- and three-atom strong cores occur at deficit 2. This excludes larger types rigorously.

Every strong board of size at least five is either a transitive chain with the extreme edge reversed, or the union of two smaller strong induced boards intersecting in exactly one vertex. The latter have sizes summing to n+1. Each pair of their Hamilton paths has at least one order-preserving merge before and after the shared vertex, giving distinct paths for distinct pairs. Thus H(whole)≥H(left)H(right). We use exactly this constructive decomposition, not an unproved claim about minimal graph classification.

At n=3,4 enumerate all orientations, keeping strong boards. At n=5,6,7 retain all strong boards with H≤15,25,27 respectively, by the split criterion and the extreme-reversal exception (its H=2^(n−2)+1). At n≥8 retain H≤45,75,125, necessarily equality. For n=8 only splits 3+6 and 4+5 (product 45) survive; n=9 only 3+7 and 4+6 (75); n=10 only 4+7 (125). Every part must have its minimum H in these three cases. Thus choosing representatives of both parts, every possible shared vertex in each, and every orientation of the cross contacts is a complete search up to isomorphism, by Busch's theorem. The overlapping core labels have one common vertex and no other overlap.

## Exact shuffle rejection, before any full-board H computation

For an equality split, each ordered pair of core Hamilton paths must have exactly one order-preserving shuffle on **each side** of the common vertex. If a segment admits two shuffles, combine them with any shuffle of the other segment (Busch guarantees one): this gives two whole paths for that core-path pair, hence H>H(left)H(right).

Encode cross contacts as a bitmask x. Any fixed segment shuffle demands certain x bits to be one and others zero, stored as disjoint masks P,Q. Such a shuffle is valid iff (x&P)=P and (x&Q)=0. For each pair of distinct shuffles, union the two masks P,Q, discarding the pair if their union is inconsistent. Each consistent union forbids a whole binary subcube of cross orientations. Mark these subcubes in a bit array *before* evaluating the Hamilton count. This is a rigorous necessary filter; after it, compute the actual whole H, because paths whose restriction is not a Hamilton path of a part could still exist.

At n=10 the filter rejects 7,339,706 out of 7,340,032 split placements before any whole Hamilton enumeration, leaving 326 actual boards for capped path count and only two accepted placements (one graph class). At n=9 it rejects 1,658,232 of 1,658,880, leaving 648. This answers the requested computation without enumerating all 2^45 orientations, and without testing millions of digit masks by Hamilton DP. At most 326 whole path tests are performed at n=10.

Capped path counter: depth-first extend a directed simple path from every starting vertex; increment only when its vertex mask is full; stop when count exceeds the requested bound. This is exact for all survivors. Canonical representative key: refine outdegree colors by counts of outgoing neighbors of each color until partition stabilization, then enumerate all permutations within the invariant ordered color classes, take the least packed upper-triangle orientation integer. Its multiplicity is the automorphism order. This is exact because every isomorphism preserves the refined colors; enumerating all orders in the corresponding classes cannot discard an isomorphism.

## Replay pseudocode

```
for n=3..10:
  cap = [3,5,15,25,27,45,75,125][n-3]
  bank[n] = empty map
  if n<=4: try every strong orientation
  else:
    if 2^(n-2)+1 <= cap: try extreme-reversal board
    for a=3..floor((n+1)/2):
      b=n+1-a
      for X in bank[a], Y in bank[b]:
        if H(X)*H(Y)>cap: continue
        for shared u in X, v in Y:
          glue u=v; let E=(a-1)(b-1)
          bad = array of 2^E zero bits
          if n>=8 and H(X)*H(Y)==cap:
            for pair of Hamilton paths P in X, Q in Y:
              split each at the shared vertex
              for corresponding before and after segments:
                enumerate all interleavings preserving internal orders
                compute their cross-bit positive/negative masks
                for every pair of distinct interleavings:
                  M1=union positive masks; M0=union negative masks
                  if M1&M0==0:
                    free=(2^E-1) XOR (M1|M0)
                    for subset s of free: bad[M1|s]=1
          for mask=0..2^E-1 with bad[mask]==0:
            fill named cross-arcs
            H = capped path count
            if H<=cap: record exact canonical key, H, |Aut|
```

The actual implementation deduplicated segment pairs and union-mask pairs before marking. Exact run receipt (trials counts only boards tested after pruning, passes counts accepted placements BEFORE canonical deduplication; hist gives automorphism orders by H):
[
  {
    "n": 3,
    "trials": 2,
    "passes": 2,
    "pruned": 0,
    "hist": {
      "3": [
        3
      ]
    }
  },
  {
    "n": 4,
    "trials": 24,
    "passes": 24,
    "pruned": 0,
    "hist": {
      "5": [
        1
      ]
    }
  },
  {
    "n": 5,
    "trials": 145,
    "passes": 145,
    "pruned": 0,
    "hist": {
      "9": [
        1,
        1
      ],
      "11": [
        1
      ],
      "13": [
        1
      ],
      "15": [
        3,
        5
      ]
    }
  },
  {
    "n": 6,
    "trials": 769,
    "passes": 121,
    "pruned": 0,
    "hist": {
      "15": [
        1,
        1
      ],
      "17": [
        1,
        1
      ],
      "19": [
        1,
        1
      ],
      "23": [
        1,
        1,
        1,
        1
      ],
      "25": [
        1,
        1
      ]
    }
  },
  {
    "n": 7,
    "trials": 15872,
    "passes": 14,
    "pruned": 0,
    "hist": {
      "25": [
        1
      ],
      "27": [
        1,
        1,
        1
      ]
    }
  },
  {
    "n": 8,
    "trials": 628,
    "passes": 16,
    "pruned": 200076,
    "hist": {
      "45": [
        1,
        1,
        1,
        1,
        1
      ]
    }
  },
  {
    "n": 9,
    "trials": 648,
    "passes": 10,
    "pruned": 1658232,
    "hist": {
      "75": [
        1,
        1,
        1
      ]
    }
  },
  {
    "n": 10,
    "trials": 326,
    "passes": 2,
    "pruned": 7339706,
    "hist": {
      "125": [
        1
      ]
    }
  }
]

Literal representatives for every desired new coefficient, zero-based outgoing adjacency masks:
[
  {
    "n": 4,
    "h": 9,
    "reps": []
  },
  {
    "n": 5,
    "h": 15,
    "reps": [
      {
        "A": [
          20,
          25,
          2,
          5,
          12
        ],
        "aut": 3
      },
      {
        "A": [
          20,
          17,
          10,
          3,
          12
        ],
        "aut": 5
      }
    ]
  },
  {
    "n": 6,
    "h": 25,
    "reps": [
      {
        "A": [
          36,
          33,
          2,
          7,
          15,
          28
        ],
        "aut": 1
      },
      {
        "A": [
          36,
          57,
          26,
          1,
          9,
          28
        ],
        "aut": 1
      }
    ]
  },
  {
    "n": 7,
    "h": 27,
    "reps": [
      {
        "A": [
          60,
          121,
          122,
          112,
          96,
          64,
          1
        ],
        "aut": 1
      },
      {
        "A": [
          12,
          1,
          2,
          118,
          103,
          71,
          7
        ],
        "aut": 1
      },
      {
        "A": [
          12,
          1,
          2,
          86,
          7,
          31,
          55
        ],
        "aut": 1
      }
    ]
  },
  {
    "n": 8,
    "h": 45,
    "reps": [
      {
        "A": [
          12,
          1,
          2,
          150,
          7,
          31,
          63,
          119
        ],
        "aut": 1
      },
      {
        "A": [
          244,
          249,
          250,
          33,
          8,
          16,
          56,
          120
        ],
        "aut": 1
      },
      {
        "A": [
          244,
          249,
          250,
          193,
          232,
          8,
          32,
          96
        ],
        "aut": 1
      },
      {
        "A": [
          120,
          241,
          243,
          246,
          224,
          192,
          128,
          1
        ],
        "aut": 1
      },
      {
        "A": [
          28,
          1,
          2,
          6,
          238,
          207,
          143,
          15
        ],
        "aut": 1
      }
    ]
  },
  {
    "n": 9,
    "h": 75,
    "reps": [
      {
        "A": [
          500,
          505,
          506,
          385,
          456,
          472,
          8,
          64,
          192
        ],
        "aut": 1
      },
      {
        "A": [
          12,
          1,
          2,
          454,
          399,
          415,
          439,
          7,
          135
        ],
        "aut": 1
      },
      {
        "A": [
          28,
          1,
          2,
          6,
          302,
          15,
          63,
          127,
          239
        ],
        "aut": 1
      }
    ]
  },
  {
    "n": 10,
    "h": 125,
    "reps": [
      {
        "A": [
          1000,
          1009,
          1011,
          1014,
          769,
          912,
          944,
          16,
          128,
          384
        ],
        "aut": 1
      }
    ]
  }
]

These finite data are backed by a complete candidate generation proof, not extrapolation. Every listed board is strong and has the claimed exact H. The sum of reciprocal automorphism orders yields the table, then substitution in the peer's exact SCC multiplication formula gives R₂ above.

The next fixed-deficit coefficients can reuse this equality-split pruning when the target lies at the exact strong minimum; near-minimum cases need a slack-aware multiple-shuffle rejection.

Three archive roots: [logarithmic induced gap cutoff](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_log_induced_gap_cutoff_20261118/README.md), [named path/automorphism checksum](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session196/symmetry/PROOF.md), [two B-block exclusion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/h25_children_f1_hecke_20261130/GEOMETRY.md). The [peer's marked Petersen split](https://github.com/eliottcassidy2000/each-problem/commit/63c97dd7fb9882d351674a9f847d65e7fb855c77) uses the same strong-overlap path injection as a lower bound; here equality is the constraint tested on every shuffle. Not unrestricted Chan–Pak.
