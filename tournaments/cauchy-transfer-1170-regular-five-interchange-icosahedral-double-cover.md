# The 24 regular five-site tournaments really do cover the icosahedron

Transfer 1170 from [Opus S205](https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231), which found 24 regular labeled tournaments, the 5-regular directed-triangle interchange graph and a 24-cell analogy. The precise answer is different: **their actual labeled interchange graph is isomorphic to the bipartite double cover of the icosahedral graph.** This is not the simple isoclass single-flip metagraph G5, whose genus is two.

Let vertices be all labeled regular tournaments on five sites, adjacency a reversal of an actual directed triangle. Regularity is preserved. The complete enumeration in lex unordered-edge mask convention (bit1 means i→j) gives 24 vertices, each with five distinct neighbors. It is connected and bipartite. For root mask76 the distance shells have sizes 1,5,10,7,1; converse mask947 is the unique distance-four vertex. By vertex-relabeling transitivity this latter property holds at every vertex. These counts and complete adjacency are recorded below:

```json
{
  "regs": [
    76,
    105,
    202,
    217,
    284,
    298,
    313,
    326,
    341,
    355,
    410,
    467,
    556,
    613,
    668,
    682,
    697,
    710,
    725,
    739,
    806,
    821,
    918,
    947
  ],
  "adj": [
    [
      105,
      202,
      326,
      284,
      556
    ],
    [
      76,
      355,
      613,
      217,
      313
    ],
    [
      217,
      76,
      710,
      410,
      682
    ],
    [
      202,
      467,
      725,
      105,
      697
    ],
    [
      313,
      341,
      410,
      76,
      668
    ],
    [
      313,
      355,
      806,
      410,
      682
    ],
    [
      298,
      284,
      821,
      105,
      697
    ],
    [
      341,
      355,
      76,
      806,
      710
    ],
    [
      326,
      284,
      467,
      821,
      725
    ],
    [
      326,
      298,
      105,
      467,
      739
    ],
    [
      467,
      284,
      918,
      298,
      202
    ],
    [
      410,
      341,
      217,
      355,
      947
    ],
    [
      613,
      682,
      806,
      668,
      76
    ],
    [
      556,
      739,
      105,
      725,
      821
    ],
    [
      697,
      725,
      918,
      556,
      284
    ],
    [
      697,
      739,
      556,
      202,
      298
    ],
    [
      682,
      668,
      947,
      217,
      313
    ],
    [
      725,
      739,
      202,
      918,
      326
    ],
    [
      710,
      668,
      217,
      613,
      341
    ],
    [
      710,
      682,
      613,
      947,
      355
    ],
    [
      821,
      556,
      298,
      918,
      326
    ],
    [
      806,
      947,
      313,
      613,
      341
    ],
    [
      947,
      668,
      410,
      806,
      710
    ],
    [
      918,
      821,
      697,
      739,
      467
    ]
  ],
  "hist": {
    "0": 1,
    "1": 5,
    "2": 10,
    "3": 7,
    "4": 1
  },
  "inter": [
    [
      "0,0,5"
    ],
    [
      "1,0,4"
    ],
    [
      "2,0,3"
    ],
    [
      "5,0,0",
      "4,0,1"
    ],
    [
      "5,0,0"
    ]
  ],
  "bip": true,
  "complementDistance": 4,
  "orbits": [
    [
      76,
      947
    ],
    [
      105,
      918
    ],
    [
      202,
      821
    ],
    [
      217,
      806
    ],
    [
      284,
      739
    ],
    [
      298,
      725
    ],
    [
      313,
      710
    ],
    [
      326,
      697
    ],
    [
      341,
      682
    ],
    [
      355,
      668
    ],
    [
      410,
      613
    ],
    [
      467,
      556
    ]
  ],
  "quotient": [
    [
      1,
      2,
      7,
      4,
      11
    ],
    [
      0,
      9,
      10,
      3,
      6
    ],
    [
      3,
      0,
      6,
      10,
      8
    ],
    [
      2,
      11,
      5,
      1,
      7
    ],
    [
      6,
      8,
      10,
      0,
      9
    ],
    [
      6,
      9,
      3,
      10,
      8
    ],
    [
      5,
      4,
      2,
      1,
      7
    ],
    [
      8,
      9,
      0,
      3,
      6
    ],
    [
      7,
      4,
      11,
      2,
      5
    ],
    [
      7,
      5,
      1,
      11,
      4
    ],
    [
      11,
      4,
      1,
      5,
      2
    ],
    [
      10,
      8,
      3,
      9,
      0
    ]
  ],
  "quotientD": [
    0,
    1,
    1,
    2,
    1,
    3,
    2,
    1,
    2,
    2,
    2,
    1
  ]
}
```

## Explicit graph isomorphism

Define the icosahedral graph I with top vertex0, bottom11, upper cycle 1..5, lower cycle6..10 (indices mod5). Top is joined to all upper sites, bottom to all lower sites. Each ring has its cyclic edges; upper i is joined to lower i and lower i−1 in zero-based ring coordinates. Its bipartite double cover has vertices (v,side) for side0,1 and edges exactly when sides differ and the underlying v,w are adjacent in I.

Here is a *literal isomorphism*, sufficient as a finite certificate: map each tournament mask to the displayed icosahedron vertex and bipartite side. The 24 pairs are distinct; verifying the five neighbors for each image is simply a table comparison.

```json
{
  "ok": true,
  "nodes": 31,
  "map": [
    {
      "v": 76,
      "ico": 0,
      "side": 0
    },
    {
      "v": 105,
      "ico": 1,
      "side": 1
    },
    {
      "v": 202,
      "ico": 2,
      "side": 1
    },
    {
      "v": 217,
      "ico": 6,
      "side": 0
    },
    {
      "v": 284,
      "ico": 4,
      "side": 1
    },
    {
      "v": 298,
      "ico": 0,
      "side": 1
    },
    {
      "v": 313,
      "ico": 5,
      "side": 0
    },
    {
      "v": 326,
      "ico": 3,
      "side": 1
    },
    {
      "v": 341,
      "ico": 8,
      "side": 0
    },
    {
      "v": 355,
      "ico": 2,
      "side": 0
    },
    {
      "v": 410,
      "ico": 3,
      "side": 0
    },
    {
      "v": 467,
      "ico": 7,
      "side": 1
    },
    {
      "v": 556,
      "ico": 5,
      "side": 1
    },
    {
      "v": 613,
      "ico": 10,
      "side": 0
    },
    {
      "v": 668,
      "ico": 9,
      "side": 0
    },
    {
      "v": 682,
      "ico": 1,
      "side": 0
    },
    {
      "v": 697,
      "ico": 10,
      "side": 1
    },
    {
      "v": 710,
      "ico": 7,
      "side": 0
    },
    {
      "v": 725,
      "ico": 11,
      "side": 1
    },
    {
      "v": 739,
      "ico": 6,
      "side": 1
    },
    {
      "v": 806,
      "ico": 4,
      "side": 0
    },
    {
      "v": 821,
      "ico": 9,
      "side": 1
    },
    {
      "v": 918,
      "ico": 8,
      "side": 1
    },
    {
      "v": 947,
      "ico": 11,
      "side": 0
    }
  ],
  "ico": [
    [
      1,
      2,
      3,
      4,
      5
    ],
    [
      0,
      2,
      6,
      10,
      5
    ],
    [
      1,
      0,
      3,
      7,
      6
    ],
    [
      2,
      0,
      4,
      8,
      7
    ],
    [
      3,
      0,
      5,
      9,
      8
    ],
    [
      4,
      0,
      1,
      10,
      9
    ],
    [
      11,
      7,
      1,
      2,
      10
    ],
    [
      6,
      11,
      8,
      2,
      3
    ],
    [
      7,
      11,
      9,
      3,
      4
    ],
    [
      8,
      11,
      10,
      4,
      5
    ],
    [
      1,
      9,
      11,
      6,
      5
    ],
    [
      6,
      7,
      8,
      9,
      10
    ]
  ]
}
```

The map was found by a finite exact adjacency-preserving backtrack (31 visits after fixing the root image), but the certificate is the explicit bijection, not reliance on a search success assertion. The icosahedron is thus a genuine quotient of the regular labeled **triangle** graph, not the whole tournament metagraph incorrectly called spherical in S201.

## Converse is a different involution

One might infer the double-cover deck flip is the converse. It is not. Converse has distance four, so preserves bipartition; the deck involution swaps the two sides. The explicit map pairs complement masks as antipodal vertices of the icosahedron on the *same* side: the twelve complement pairs are in the first table. On the base I antipodal pairs can be checked by distance three. Therefore the converse quotient on the 24 regular boards is the **crown graph K_(6,6) minus a perfect matching**, not the icosahedron. This also follows directly from quotient rows in the first table: twelve vertices, bipartition six and six, five distinct neighbors per vertex. The missing opposite partner is a matching. Both quotients are genuine two-sheeted structures, but they retain different information. The double-cover isomorphism does not claim a canonical deck involution independent of the displayed chart.

This complements the [two-directed-pentagon converse law](https://github.com/eliottcassidy2000/each-problem/commit/d6df2c54e4690de7faa4cd9fc1fbff9e5b56846) and [pentagon geodesic law](https://github.com/eliottcassidy2000/each-problem/commit/da2fdef8473d52d08fdc2c22ac9cff46e89ddcca). The previous Platonic f-vector echo becomes an exact regular-interchange graph structure; the 24-cell is not its graph (degree eight versus five). It does not settle Pollock, Fermat primes, the degree-57 Moore problem or Chan–Pak.
