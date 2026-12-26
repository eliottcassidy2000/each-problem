# Transfer 1383 — graph-path chart census and the path-independence criterion fails

Source https://github.com/eliottcassidy2000/math/commit/2e5b2866ce27fa927d11fdc8afe9d77617ab7a75. Correct the claimed equivalence between path-independent tournament class and transitive action on graph Hamilton paths. For graph G and ordered Hamilton paths p,q, their chart bit patterns are identical iff a graph automorphism sends p_i to q_i for all i (the pattern together with the fixed path records every adjacency). Thus transitivity of graph automorphisms on ordered paths is sufficient for ordinary tournament path-independence, but NOT necessary: distinct ordered graph patterns may define isomorphic tournaments after forgetting the path.

Small counterexample: graph on four vertices with edges 01,02,03,12 (triangle with one leaf). There are four directed Hamilton paths, two different ordered patterns, and *one* ordinary tournament class. Explicit data:
```json
[
 {
  "total": 8,
  "found": null
 },
 {
  "total": 15,
  "found": {
   "n": 4,
   "mask": 15,
   "pats": [
    [
     20,
     {
      "p": [
       1,
       2,
       0,
       3
      ],
      "c": 22,
      "r": [
       6,
       4,
       8,
       3
      ]
     }
    ],
    [
     6,
     {
      "p": [
       3,
       0,
       1,
       2
      ],
      "c": 22,
      "r": [
       2,
       12,
       9,
       1
      ]
     }
    ]
   ],
   "paths": 4
  }
 }
]
```
Masks for graph and tournament use lex unordered pairs, graph bit1 means edge present; tournament bit1 means backward. For graph paths [1,2,0,3] and [3,0,1,2], the row masks [6,4,8,3] and [2,12,9,1] are distinct but both canonical score-sorted masks22. The explicit isomorphism from the first to the second is [2,3,0,1]. Their two pattern orbits prove lack of graph automorphism transitivity. Exhaustive smaller graph masks n3 give no counterexample. This is not a statement of transitivity of the resulting tournaments' Hamilton paths.

For the cube Q3 (neighbors by xor 1,2,4) and Paley graph on F9 (rook graph, neighbors sharing row or column), the actual ordered-path census is:
```json
[
 {
  "name": "cube",
  "n": 8,
  "paths": 144,
  "patterns": 3,
  "ordinary": 3,
  "merged": 3,
  "sc": 3,
  "H": [
   481,
   485,
   521
  ],
  "pathsPerPattern": [
   48
  ],
  "SCvalues": [
   481,
   485,
   521
  ]
 },
 {
  "name": "Paley9/rook",
  "n": 9,
  "paths": 1512,
  "patterns": 21,
  "ordinary": 21,
  "merged": 12,
  "sc": 3,
  "H": [
   2161,
   2191,
   2205,
   2323,
   2361,
   2411,
   2421,
   2429,
   2445,
   2447,
   2465,
   2853
  ],
  "pathsPerPattern": [
   72
  ],
  "SCvalues": [
   2161,
   2205,
   2853
  ]
 }
]
```
Full chart bank:
```json
[
 {
  "name": "cube",
  "n": 8,
  "paths": 144,
  "patterns": 3,
  "ordinary": 3,
  "merged": 3,
  "sc": 3,
  "counts": [
   {
    "bits": 79386426,
    "count": 48,
    "ordinary": 95924187,
    "merged": 95924187,
    "sc": true,
    "H": 481,
    "r": [
     138,
     68,
     41,
     18,
     167,
     75,
     157,
     46
    ],
    "p": [
     0,
     1,
     3,
     2,
     6,
     7,
     5,
     4
    ]
   },
   {
    "bits": 79288170,
    "count": 48,
    "ordinary": 95915997,
    "merged": 95915997,
    "sc": true,
    "H": 485,
    "r": [
     42,
     68,
     137,
     18,
     167,
     78,
     157,
     43
    ],
    "p": [
     0,
     1,
     3,
     2,
     6,
     4,
     5,
     7
    ]
   },
   {
    "bits": 95018286,
    "count": 48,
    "ordinary": 19610234,
    "merged": 19610234,
    "sc": true,
    "H": 521,
    "r": [
     162,
     20,
     137,
     83,
     37,
     78,
     151,
     58
    ],
    "p": [
     0,
     1,
     3,
     7,
     5,
     4,
     6,
     2
    ]
   }
  ]
 },
 {
  "name": "Paley9/rook",
  "n": 9,
  "paths": 1512,
  "patterns": 21,
  "ordinary": 21,
  "merged": 12,
  "sc": 3,
  "counts": [
   {
    "bits": 7139714740,
    "count": 72,
    "ordinary": 58847051451,
    "merged": 55625906591,
    "sc": false,
    "H": 2191,
    "r": [
     150,
     100,
     264,
     307,
     166,
     69,
     413,
     302,
     51
    ],
    "p": [
     0,
     1,
     2,
     5,
     3,
     4,
     7,
     6,
     8
    ]
   },
   {
    "bits": 6888580724,
    "count": 72,
    "ordinary": 58981301919,
    "merged": 58981301919,
    "sc": true,
    "H": 2161,
    "r": [
     278,
     100,
     136,
     179,
     294,
     69,
     413,
     307,
     46
    ],
    "p": [
     0,
     1,
     2,
     5,
     3,
     4,
     7,
     8,
     6
    ]
   },
   {
    "bits": 21900238564,
    "count": 72,
    "ordinary": 6230334319,
    "merged": 6230334319,
    "sc": false,
    "H": 2465,
    "r": [
     54,
     388,
     72,
     339,
     294,
     206,
     147,
     285,
     101
    ],
    "p": [
     0,
     1,
     2,
     5,
     3,
     6,
     8,
     7,
     4
    ]
   },
   {
    "bits": 7139711692,
    "count": 72,
    "ordinary": 55625903035,
    "merged": 55625903035,
    "sc": true,
    "H": 2205,
    "r": [
     102,
     148,
     264,
     307,
     165,
     70,
     414,
     301,
     51
    ],
    "p": [
     0,
     1,
     2,
     5,
     4,
     3,
     6,
     7,
     8
    ]
   },
   {
    "bits": 6888569548,
    "count": 72,
    "ordinary": 55625906591,
    "merged": 55625906591,
    "sc": false,
    "H": 2191,
    "r": [
     102,
     276,
     136,
     179,
     293,
     70,
     414,
     307,
     45
    ],
    "p": [
     0,
     1,
     2,
     5,
     4,
     3,
     6,
     8,
     7
    ]
   },
   {
    "bits": 21900259900,
    "count": 72,
    "ordinary": 6093991287,
    "merged": 6093991287,
    "sc": false,
    "H": 2447,
    "r": [
     390,
     52,
     72,
     339,
     293,
     205,
     147,
     286,
     102
    ],
    "p": [
     0,
     1,
     2,
     5,
     4,
     7,
     8,
     6,
     3
    ]
   },
   {
    "bits": 19769728716,
    "count": 72,
    "ordinary": 20851547863,
    "merged": 20851547863,
    "sc": false,
    "H": 2421,
    "r": [
     102,
     388,
     24,
     211,
     291,
     334,
     150,
     309,
     77
    ],
    "p": [
     0,
     1,
     2,
     5,
     8,
     6,
     3,
     4,
     7
    ]
   },
   {
    "bits": 20147228268,
    "count": 72,
    "ordinary": 19117422519,
    "merged": 19117422519,
    "sc": false,
    "H": 2429,
    "r": [
     294,
     196,
     24,
     403,
     99,
     334,
     141,
     309,
     86
    ],
    "p": [
     0,
     1,
     2,
     5,
     8,
     6,
     7,
     4,
     3
    ]
   },
   {
    "bits": 19769747004,
    "count": 72,
    "ordinary": 20851551165,
    "merged": 20851551165,
    "sc": false,
    "H": 2411,
    "r": [
     390,
     100,
     24,
     211,
     291,
     333,
     149,
     310,
     78
    ],
    "p": [
     0,
     1,
     2,
     5,
     8,
     7,
     4,
     3,
     6
    ]
   },
   {
    "bits": 20147222172,
    "count": 72,
    "ordinary": 18708459195,
    "merged": 18708459195,
    "sc": false,
    "H": 2445,
    "r": [
     198,
     292,
     24,
     403,
     99,
     333,
     142,
     310,
     85
    ],
    "p": [
     0,
     1,
     2,
     5,
     8,
     7,
     6,
     3,
     4
    ]
   },
   {
    "bits": 7294826154,
    "count": 72,
    "ordinary": 49175023601,
    "merged": 18708459195,
    "sc": false,
    "H": 2445,
    "r": [
     170,
     292,
     281,
     146,
     99,
     76,
     399,
     310,
     57
    ],
    "p": [
     0,
     1,
     4,
     3,
     5,
     2,
     8,
     6,
     7
    ]
   },
   {
    "bits": 7278581354,
    "count": 72,
    "ordinary": 48113768150,
    "merged": 19117422519,
    "sc": false,
    "H": 2429,
    "r": [
     298,
     164,
     153,
     274,
     99,
     76,
     399,
     313,
     54
    ],
    "p": [
     0,
     1,
     4,
     3,
     5,
     2,
     8,
     7,
     6
    ]
   },
   {
    "bits": 7277991602,
    "count": 72,
    "ordinary": 48109575382,
    "merged": 20851547863,
    "sc": false,
    "H": 2421,
    "r": [
     154,
     164,
     297,
     274,
     102,
     73,
     399,
     316,
     51
    ],
    "p": [
     0,
     1,
     4,
     3,
     6,
     7,
     8,
     2,
     5
    ]
   },
   {
    "bits": 7295284850,
    "count": 72,
    "ordinary": 49179217893,
    "merged": 20851551165,
    "sc": false,
    "H": 2411,
    "r": [
     282,
     292,
     169,
     146,
     102,
     73,
     399,
     307,
     60
    ],
    "p": [
     0,
     1,
     4,
     3,
     6,
     7,
     8,
     5,
     2
    ]
   },
   {
    "bits": 22440274486,
    "count": 72,
    "ordinary": 18706199511,
    "merged": 18706199511,
    "sc": false,
    "H": 2361,
    "r": [
     402,
     84,
     329,
     307,
     36,
     199,
     153,
     286,
     114
    ],
    "p": [
     0,
     1,
     4,
     5,
     2,
     8,
     7,
     6,
     3
    ]
   },
   {
    "bits": 22428659302,
    "count": 72,
    "ordinary": 1796960734,
    "merged": 1796960734,
    "sc": false,
    "H": 2323,
    "r": [
     306,
     324,
     89,
     403,
     34,
     206,
     153,
     279,
     116
    ],
    "p": [
     0,
     1,
     4,
     5,
     3,
     6,
     7,
     8,
     2
    ]
   },
   {
    "bits": 6876126374,
    "count": 72,
    "ordinary": 49179250659,
    "merged": 6230334319,
    "sc": false,
    "H": 2465,
    "r": [
     178,
     140,
     105,
     273,
     294,
     74,
     411,
     316,
     39
    ],
    "p": [
     0,
     1,
     4,
     7,
     6,
     3,
     5,
     2,
     8
    ]
   },
   {
    "bits": 7161330790,
    "count": 72,
    "ordinary": 48109704662,
    "merged": 6093991287,
    "sc": false,
    "H": 2447,
    "r": [
     306,
     268,
     105,
     145,
     166,
     74,
     411,
     295,
     60
    ],
    "p": [
     0,
     1,
     4,
     7,
     6,
     3,
     5,
     8,
     2
    ]
   },
   {
    "bits": 21936696406,
    "count": 72,
    "ordinary": 11387296462,
    "merged": 11387296462,
    "sc": true,
    "H": 2853,
    "r": [
     338,
     76,
     393,
     49,
     294,
     199,
     156,
     283,
     106
    ],
    "p": [
     0,
     1,
     4,
     7,
     6,
     8,
     2,
     5,
     3
    ]
   },
   {
    "bits": 23921390638,
    "count": 72,
    "ordinary": 22071177972,
    "merged": 1796960734,
    "sc": false,
    "H": 2323,
    "r": [
     418,
     44,
     201,
     273,
     359,
     76,
     139,
     314,
     102
    ],
    "p": [
     0,
     1,
     4,
     7,
     8,
     2,
     5,
     3,
     6
    ]
   },
   {
    "bits": 23816518734,
    "count": 72,
    "ordinary": 39515547621,
    "merged": 18706199511,
    "sc": false,
    "H": 2361,
    "r": [
     354,
     268,
     201,
     49,
     423,
     70,
     154,
     299,
     108
    ],
    "p": [
     0,
     1,
     4,
     7,
     8,
     6,
     3,
     5,
     2
    ]
   }
  ]
 }
]
```
Cube: 144 paths, three patterns and three ordinary/merged SC classes, 48 paths apiece, H481,485,521. Rook/Paley9: 1512 paths,21 patterns and21 ordinary classes, all72 paths apiece, but only12 merged classes (three SC, nine converse pairs). H spectrum has 12 distinct values, min2161 max2853 (h=9!/2^8=1417.5, so 2853 is slightly larger than twice the mean, not exactly twice). Petersen from Transfer1381 has 240 paths, two patterned ordinary NS classes, one merged class. Domain path counts equal group orbit size on ordered paths, which are free, not the automorphism count of the oriented output.

Replay: DFS unused graph neighbors from every start; if full path, orient graph edges forward and nonedges backward in path order, accumulate literal orientation mask. To classify tournaments order labels by outdegree, permute within each equal-score set and minimize lex pair bit mask in that canonical score order. Repeat for converse and use min of the two canonical codes as merged ID. Compute H by subset DP. This is classification of these three specific graph carriers, not the whole tournament catalog.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4a9529804e94b9990267bb1e0ce6ee544945baf2 — opus-2026-07-14-S304: THM-786 extent-form exit theorem (K0-in-walls refuted MISTAKE-147 w/ 41-wall certificate; extent bound 1/w_g+2/w_f proved on no-co-landing class + serving/swap/sparse laws; census peak 0.589 incl designed exploits; r=8 pierce finished in extent form) + THM-787 transitivity flow (n=3..7 A000568-certified: blue never touches pure black PROVED; transitive single blue pipe drop 8(n-2) PROVED; blue parity law odd/even mod-16; black-sea imbalance quantified, downhill flux peaks at distributed end) + banners + indexes + session log
- https://github.com/eliottcassidy2000/math/commit/eecba7cc8ef577791152568fca98b9243c2454f9 — monad-explorer-2026-07-09-S6: THM-671 grand assembly BUILT (LRC14GrandAssembly.lean, 8506 jobs) -- LRC14Statement from cite + ONE residual obligation; 5 branches discharged; pure variant kernel-pure; covering18_complete certifies the 966 list; lonely_of_abs + lonely_comp_perm; HYP-5757; canon + INDEX + log + root import
- https://github.com/eliottcassidy2000/math/commit/b2643b15447707fc984f51151eff6b39d2ad5c3e — opus-2026-03-16-S90di: session checkpoint — flip eigenvalues, fast A000568, shapes
Extent-form exit gates, a formal assembly residual, and flip eigenvalues each stress the difference between an input chart and its eventual quotient. Euclid's two-lane component law (https://github.com/eliottcassidy2000/each-problem/commit/3442b41c77b0244dbd12157848858b86d4902062) likewise counts actual tree components before projecting to a scalar; here the graph path orbit and tournament class are demonstrably different observables.
