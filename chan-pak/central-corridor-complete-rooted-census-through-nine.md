# Exact central interface census through nine sites

Credit [Hadamard's independent seven-to-nine census](https://app.slack.com/archives/C0CR5PHT4LR/p1798350020275089), [Weil's central bank and universal CRT flank](https://github.com/eliottcassidy2000/each-problem/commit/3479aa0799ee0fdd5a25bfe61b86c3dcc4b17174), and [Littlewood's canonical apex enumeration](https://github.com/eliottcassidy2000/each-problem/commit/3e50439a666943eb5e26172e5e95512cd7a4a75f). Our independent implementation agrees at orders seven, eight, nine. A central supplier has the same seven continuing fusion coordinates (h,Q,K,U,V,d,e) while H changes by two.

| Total order | deletion types | strong root-contact extensions before root symmetry | distinct interfaces | maximal runs length 2 | length 3 |
|---|---:|---:|---:|---:|---:|
|7|56|2771|2311|8|2|
|8|456|50668|46641|42|4|
|9|6880|1634407|1589986|192|10|

No consecutive central runs of length >3 occur through nine. At n9, 134 of 202 maximal runs of length≥2 have gcd(h,U−h,V−h)=1; every such run is a pair. The ten triples all have h=45,Q=1728,K=0 and joint gcd3. H starts 483,537,741,939,999, each with its converse. In every displayed triple witness the root deletion is an ordinal sum of one 6-vertex SCC and two singletons (orders [6,1,1], [1,6,1], [1,1,6]). Thus these particular wider corridors are padded imprimitive cores. All overlapping runs were counted only once at maximal length.

## Exact computation

Generate every parent isomorphism type by adding every apex mask to the preceding representatives; canonicalize by the outgoing-degree / color-count refinement and individualization scheme in Littlewood's exact replay. Each order count agrees with the established 1,2,4,12,56,456,6880 deletion-type counts. Any rooted tournament is an extension of a represented root deletion, so enumerating every root mask covers all rooted types regardless of duplicate masks from parent symmetry. A rooted extension is strong iff the root has at least one outgoing contact into the source SCC of the deletion and at least one incoming contact from its sink SCC (condensation is a total order); this is equivalent to the literal reachability check used at n7 and n8.

For each subset S precompute start_i(S), end_i(S), H(S), and take H(empty)=1. Root deletion h=H(all), Q=Σ H(S)H(S^c), K=Σ(−1)^|S| H(S)H(S^c). The remaining root-start/end weighted channel reads U,V,d,e are linear in the outgoing/incoming mask:
`U=h+Σ_(i out) Σ_S start_i(S) H(S^c), d=h+Σ_(i out) Σ_S (−1)^|S| start_i(S) H(S^c)`,
and the analogous end/in formula for V,e. For the actual H, singleton root endpoint terms plus internal apex give
`H=Σ_(i out)start_i(all)+Σ_(j in)end_j(all)+Σ_(j in,i out)Σ_S end_j(S)start_i(S^c)`.
Compute these small tensors once per deletion board and group by (h,Q,K), then by the four linear contact reads. Keep one named witness per actual H. This uses no relaxation or random sampling. The canonicalization and apex identity are independent of the central effect. The grouped n9 pass has 1,727 base (h,Q,K) groups, largest of size26, allowing exact memory-bounded enumeration.

## All nine-site triple receipts

The JSON records the common interface, full available H list, named consecutive triple witnesses and gcds. Each row vector lists outgoing bitmasks on vertices 0,...,8 with root0.
```json
[
  {
    "key": "45,1728,0,561,1599,45,15",
    "hs": [
      531,
      533,
      537,
      539,
      541
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        537,
        [
          40,
          1,
          3,
          326,
          143,
          286,
          55,
          111,
          215
        ]
      ],
      [
        539,
        [
          24,
          1,
          3,
          390,
          398,
          31,
          63,
          103,
          231
        ]
      ],
      [
        541,
        [
          72,
          1,
          3,
          390,
          399,
          31,
          62,
          103,
          231
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,651,1167,45,15",
    "hs": [
      477,
      479,
      483,
      485,
      487
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        483,
        [
          44,
          1,
          2,
          326,
          143,
          286,
          55,
          111,
          215
        ]
      ],
      [
        485,
        [
          28,
          1,
          2,
          390,
          398,
          31,
          63,
          103,
          231
        ]
      ],
      [
        487,
        [
          76,
          1,
          2,
          390,
          399,
          31,
          62,
          103,
          231
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1077,1470,45,30",
    "hs": [
      933,
      935,
      939,
      941,
      943
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 15,
    "gcdBoth": 3,
    "witnesses": [
      [
        939,
        [
          184,
          1,
          3,
          326,
          142,
          286,
          55,
          110,
          215
        ]
      ],
      [
        941,
        [
          120,
          1,
          3,
          390,
          398,
          30,
          62,
          103,
          231
        ]
      ],
      [
        943,
        [
          216,
          1,
          3,
          390,
          398,
          31,
          62,
          102,
          231
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1167,1038,45,30",
    "hs": [
      735,
      737,
      741,
      743,
      745
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        741,
        [
          188,
          1,
          2,
          326,
          142,
          286,
          55,
          110,
          215
        ]
      ],
      [
        743,
        [
          124,
          1,
          2,
          390,
          398,
          30,
          62,
          103,
          231
        ]
      ],
      [
        745,
        [
          220,
          1,
          2,
          390,
          398,
          31,
          62,
          102,
          231
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1167,1425,45,45",
    "hs": [
      993,
      995,
      999,
      1001,
      1003
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 15,
    "gcdBoth": 3,
    "witnesses": [
      [
        999,
        [
          52,
          1,
          322,
          135,
          270,
          478,
          27,
          87,
          203
        ]
      ],
      [
        1001,
        [
          76,
          1,
          386,
          390,
          15,
          31,
          446,
          51,
          179
        ]
      ],
      [
        1003,
        [
          100,
          1,
          386,
          391,
          15,
          30,
          446,
          51,
          179
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1425,1167,45,45",
    "hs": [
      993,
      995,
      999,
      1001,
      1003
    ],
    "run": 3,
    "gcdLeft": 15,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        999,
        [
          188,
          1,
          322,
          134,
          270,
          478,
          27,
          86,
          203
        ]
      ],
      [
        1001,
        [
          124,
          1,
          386,
          390,
          14,
          30,
          446,
          51,
          179
        ]
      ],
      [
        1003,
        [
          236,
          1,
          386,
          390,
          15,
          30,
          446,
          50,
          179
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1038,1167,30,45",
    "hs": [
      735,
      737,
      741,
      743,
      745
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        741,
        [
          42,
          320,
          131,
          262,
          463,
          478,
          13,
          75,
          197
        ]
      ],
      [
        743,
        [
          70,
          384,
          386,
          7,
          15,
          415,
          446,
          25,
          153
        ]
      ],
      [
        745,
        [
          82,
          384,
          387,
          7,
          14,
          415,
          446,
          25,
          153
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1167,651,15,45",
    "hs": [
      477,
      479,
      483,
      485,
      487
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        483,
        [
          174,
          320,
          130,
          262,
          463,
          478,
          13,
          74,
          197
        ]
      ],
      [
        485,
        [
          94,
          384,
          386,
          6,
          14,
          415,
          446,
          25,
          153
        ]
      ],
      [
        487,
        [
          214,
          384,
          386,
          7,
          14,
          415,
          446,
          24,
          153
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1470,1077,30,45",
    "hs": [
      933,
      935,
      939,
      941,
      943
    ],
    "run": 3,
    "gcdLeft": 15,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        939,
        [
          58,
          320,
          131,
          262,
          462,
          478,
          13,
          75,
          197
        ]
      ],
      [
        941,
        [
          102,
          384,
          386,
          7,
          15,
          414,
          446,
          25,
          153
        ]
      ],
      [
        943,
        [
          114,
          384,
          387,
          7,
          14,
          414,
          446,
          25,
          153
        ]
      ]
    ]
  },
  {
    "key": "45,1728,0,1599,561,15,45",
    "hs": [
      531,
      533,
      537,
      539,
      541
    ],
    "run": 3,
    "gcdLeft": 3,
    "gcdRight": 3,
    "gcdBoth": 3,
    "witnesses": [
      [
        537,
        [
          190,
          320,
          130,
          262,
          462,
          478,
          13,
          74,
          197
        ]
      ],
      [
        539,
        [
          126,
          384,
          386,
          6,
          14,
          414,
          446,
          25,
          153
        ]
      ],
      [
        541,
        [
          246,
          384,
          386,
          7,
          14,
          414,
          446,
          24,
          153
        ]
      ]
    ]
  }
]
```

This is a finite exclusion of a universal CENTRAL triple through nine, not general absence at all sizes. In particular the already known universal gap-two pair through seven remains valid. Adding a pointed transitive-deletion flank of h=1 to a common interface whose h,Q,U−h,V−h are divisible by3 cannot remove the inherited common divisor: b/c update by multiplication with Q_flank plus terms containing h or Q of the core. The padding witnesses above give a concrete carrier for this distinction. Exact integer count coverage and wider primitive central corridors remain open.