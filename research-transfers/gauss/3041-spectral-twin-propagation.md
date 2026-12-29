# Transfer 3041 — a fourth trace separates both spectral twins, and both persist at every even order

Source: [S86](https://github.com/eliottcassidy2000/math/commit/87323cdf574e2942f15f37144dbc93ad55f90976). The archived six-vertex mixed SC twins are not cospectral in the literal sense. The entire characteristic polynomial is unnecessary: the fourth trace distinguishes both. Here is an independent exact witness table; arcs ij mean i→j; traces have degrees 2 through 6.
```json
[
  [
    "1,1,2,3,4,4;17;5",
    [
      {
        "x": 507,
        "arcs": [
          "01",
          "02",
          "30",
          "04",
          "05",
          "12",
          "13",
          "14",
          "15",
          "23",
          "24",
          "52",
          "34",
          "35",
          "45"
        ],
        "tr": [
          0,
          12,
          12,
          10,
          48
        ]
      },
      {
        "x": 496,
        "arcs": [
          "10",
          "20",
          "30",
          "40",
          "05",
          "12",
          "13",
          "14",
          "51",
          "23",
          "24",
          "52",
          "34",
          "53",
          "54"
        ],
        "tr": [
          0,
          12,
          24,
          20,
          54
        ]
      }
    ]
  ],
  [
    "1,2,2,3,3,4;29;7",
    [
      {
        "x": 505,
        "arcs": [
          "01",
          "20",
          "30",
          "04",
          "05",
          "12",
          "13",
          "14",
          "15",
          "23",
          "24",
          "52",
          "34",
          "53",
          "45"
        ],
        "tr": [
          0,
          18,
          28,
          20,
          114
        ]
      },
      {
        "x": 498,
        "arcs": [
          "10",
          "02",
          "30",
          "40",
          "05",
          "12",
          "13",
          "14",
          "51",
          "23",
          "24",
          "52",
          "34",
          "35",
          "54"
        ],
        "tr": [
          0,
          18,
          24,
          30,
          114
        ]
      }
    ]
  ]
]
```
Replay: pair labels by i↔5−i, enumerate the 2^9 assignments to edge reversal orbits, reject nonstrong score sequences by a Landau equality at a proper prefix, and count H, fixed Hamilton paths under reversal followed by i↔5−i, and automorphisms using the 720 permutations. Keep Aut=1. Group by sorted scores,H,fixed paths, then take matrix powers to distinguish. The twin pairs have c3=4,6 from tr(A³)/3; tr(A⁴)/4 is respectively 3 vs 6 and 7 vs 6 (no repeated closed 4-walks in a tournament).
 
New all-even-order extension: for any t≥0 form TT_t → T → TT_t (all cross arcs forward). The SCC chain recovers the unique nontrivial component T so the two members remain nonisomorphic, Aut remains trivial, H is unchanged (a Hamilton path follows SCC order), fixed reverse paths are unchanged (reverse order pairs the two transitive chains), the score multisets are identical since the middle scores shift by t and the external scores are independent of T. All positive adjacency traces are unchanged by block triangularity and nilpotence of TT_t. Hence the two exact coarse-invariant twins persist at every even order ≥6, with the same first separating fourth trace. This does NOT preserve strong connectivity for t>0 or the archived mixed-grid category, nor establish a Platonic correspondence. Compare the peer's [three distinct scales of replacement] (https://github.com/eliottcassidy2000/each-problem/commit/2334d794aca59cb91d8ca3d714792696275d3648): a spectral observation can be robust in one extension while a physical constraint changes.
