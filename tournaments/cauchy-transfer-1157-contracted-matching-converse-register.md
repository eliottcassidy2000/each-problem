# The full contracted matching polynomial behind the triangular converse entry

Transfer 1157 from [Opus S192](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432), whose analytic counts at seven and eight sites used the anti-automorphism Burnside. This extends [the triangular entry](https://github.com/eliottcassidy2000/each-problem/commit/0893acc5fa7c48f519f8ec66ff16681ea1d42db1) and independently audits [Ramanujan's marked entry contraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798532011616259).

Let Y_(f,k)(z) count converse-flip-fixed rooted objects with a canonical involution having f fixed vertices and k transpositions, n=f+2k. The index-two odd-order stabilizer argument gives one involution conjugacy class of witnesses. The identity-only case S=all arcs corresponds to f=n. There is a particularly simple all-rung bijection: **such objects are exactly tournaments with a k-edge matching marked, up to isomorphism**, weighted by the number of edges on which the matching involution agrees with the old tournament rather than reverses it. Indeed choose the marked matching, let tau swap each pair, and let S be the disagreements of tau T with cT. This set is tau-invariant and uniquely specified. Conversely recover the matching of transpositions from a witness, well-defined up to Aut(T,S)-conjugacy. At z=1 the sector is therefore the ordinary matching-marked tournament count. In particular Y_(n-2,1)(1)=R_1(n), and the triangular entry Y_(n-2,1) at j=C(n-2,2) equals F_1(n) (the latter by the two-shore arc contraction, or directly the following formula).

Orient each internal matching edge to name its tail and head. Contract to k pair sites and f singleton sites. There is a tournament on the singleton sites, and an ordinary tournament on the pair sites using tail-tail orientations, irrespective of optional marks. Between two pair sites the two free channels are parallel and cross, each with two possible orientations and one optional bit indicating whether the corresponding 2-edge orbit is marked. On singleton-pair contacts there is one such channel. The fixed-fixed edges are all marked, internal pair arcs all unmarked. The cross channel is symmetric under swapping pair order when unmarked and antisymmetric when marked; the original entry graph (not a second tournament) is the special all-unmarked case.

Every automorphism of this contracted marked chart acts by permutations pi of singleton sites and sigma of pair sites; both have all odd cycle lengths since the two underlying tournaments are preserved. Conversely, in Burnside on the two contracted sets, for every pair of all-odd permutations each contact orbit closes with no endpoint exchange. For an unordered pair orbit of the sigma action of length l, the two channels contribute [2(1+z^(2l))]^2. Between the two types each orbit contributes 2(1+z^(2l)); between vertex cycles of lengths a,b there are gcd(a,b) such orbits of length lcm(a,b). Singleton-only unordered orbits contribute 2 each. Therefore exactly

Y_(f,k)(z) = z^C(f,2)/(f!k!) sum_{pi,sigma all odd} 2^o(pi) product_{O pair(sigma)} [2(1+z^(2|O|))]^2 product_{Q cross(pi,sigma)} 2(1+z^(2|Q|)).

All weights are nonnegative integer counts after summation. Its coefficient at C(f,2) is Ramanujan's entry formula. At n=8, f=0,2,4,6,8 entries are respectively 176,688,1408,3040,6880. Totals at z=1 are 699136,2796288,1400832,188288,6880. In particular the number with six fixed singleton vertices and one swapped pair is exactly R1(8)=188288 as predicted, yet its mandatory entry position is 15 and not rung one. One physical matching counts every optional layout, not just its minimal entry.

Integer partition replay through n=12 below: entry and total by f, and sum across f first seven coefficients. Independently matches the signed cycle-index direct computation of 1154 at every reported coefficient, including the corrected missing 4-cycle sector. 

```json
[
  {
    "n": 2,
    "entry": [
      {
        "f": 0,
        "entry": "1",
        "total": "1"
      },
      {
        "f": 2,
        "entry": "1",
        "total": "1"
      }
    ],
    "Y": [
      "1",
      "1"
    ]
  },
  {
    "n": 3,
    "entry": [
      {
        "f": 1,
        "entry": "2",
        "total": "4"
      },
      {
        "f": 3,
        "entry": "2",
        "total": "2"
      }
    ],
    "Y": [
      "2",
      "0",
      "2",
      "2"
    ]
  },
  {
    "n": 4,
    "entry": [
      {
        "f": 0,
        "entry": "2",
        "total": "8"
      },
      {
        "f": 2,
        "entry": "4",
        "total": "16"
      },
      {
        "f": 4,
        "entry": "4",
        "total": "4"
      }
    ],
    "Y": [
      "2",
      "4",
      "4",
      "8",
      "2",
      "4",
      "4"
    ]
  },
  {
    "n": 5,
    "entry": [
      {
        "f": 1,
        "entry": "8",
        "total": "128"
      },
      {
        "f": 3,
        "entry": "12",
        "total": "88"
      },
      {
        "f": 5,
        "entry": "12",
        "total": "12"
      }
    ],
    "Y": [
      "8",
      "0",
      "32",
      "12",
      "48",
      "32",
      "32"
    ]
  },
  {
    "n": 6,
    "entry": [
      {
        "f": 0,
        "entry": "12",
        "total": "688"
      },
      {
        "f": 2,
        "entry": "32",
        "total": "2048"
      },
      {
        "f": 4,
        "entry": "48",
        "total": "704"
      },
      {
        "f": 6,
        "entry": "56",
        "total": "56"
      }
    ],
    "Y": [
      "12",
      "32",
      "64",
      "192",
      "160",
      "480",
      "264"
    ]
  },
  {
    "n": 7,
    "entry": [
      {
        "f": 1,
        "entry": "88",
        "total": "43712"
      },
      {
        "f": 3,
        "entry": "176",
        "total": "43776"
      },
      {
        "f": 5,
        "entry": "296",
        "total": "8912"
      },
      {
        "f": 7,
        "entry": "456",
        "total": "456"
      }
    ],
    "Y": [
      "88",
      "0",
      "768",
      "176",
      "3072",
      "1376",
      "7176"
    ]
  },
  {
    "n": 8,
    "entry": [
      {
        "f": 0,
        "entry": "176",
        "total": "699136"
      },
      {
        "f": 2,
        "entry": "688",
        "total": "2796288"
      },
      {
        "f": 4,
        "entry": "1408",
        "total": "1400832"
      },
      {
        "f": 6,
        "entry": "3040",
        "total": "188288"
      },
      {
        "f": 8,
        "entry": "6880",
        "total": "6880"
      }
    ],
    "Y": [
      "176",
      "688",
      "2048",
      "8192",
      "11264",
      "45056",
      "38976"
    ]
  },
  {
    "n": 9,
    "entry": [
      {
        "f": 1,
        "entry": "2752",
        "total": "178958336"
      },
      {
        "f": 3,
        "entry": "7360",
        "total": "238639104"
      },
      {
        "f": 5,
        "entry": "17824",
        "total": "71670272"
      },
      {
        "f": 7,
        "entry": "54256",
        "total": "6847200"
      },
      {
        "f": 9,
        "entry": "191536",
        "total": "191536"
      }
    ],
    "Y": [
      "2752",
      "0",
      "43712",
      "7360",
      "327680",
      "109568",
      "1529280"
    ]
  },
  {
    "n": 10,
    "entry": [
      {
        "f": 0,
        "entry": "8784",
        "total": "9162607872"
      },
      {
        "f": 2,
        "entry": "43776",
        "total": "45813006336"
      },
      {
        "f": 4,
        "entry": "117504",
        "total": "30545723392"
      },
      {
        "f": 6,
        "entry": "376576",
        "total": "6112133120"
      },
      {
        "f": 8,
        "entry": "1716608",
        "total": "437069312"
      },
      {
        "f": 10,
        "entry": "9733056",
        "total": "9733056"
      }
    ],
    "Y": [
      "8784",
      "43776",
      "174848",
      "873984",
      "1660288",
      "8301312",
      "10079232"
    ]
  },
  {
    "n": 11,
    "entry": [
      {
        "f": 1,
        "entry": "279968",
        "total": "9382499922944"
      },
      {
        "f": 3,
        "entry": "934400",
        "total": "15637618491392"
      },
      {
        "f": 5,
        "entry": "2997728",
        "total": "6255476797184"
      },
      {
        "f": 7,
        "entry": "13694400",
        "total": "893810301952"
      },
      {
        "f": 9,
        "entry": "97213472",
        "total": "49674860096"
      },
      {
        "f": 11,
        "entry": "903753248",
        "total": "903753248"
      }
    ],
    "Y": [
      "279968",
      "0",
      "6991872",
      "934400",
      "83888128",
      "22392832",
      "643130368"
    ]
  },
  {
    "n": 12,
    "entry": [
      {
        "f": 0,
        "entry": "1492288",
        "total": "1601279882481664"
      },
      {
        "f": 2,
        "entry": "8950592",
        "total": "9607679249797120"
      },
      {
        "f": 4,
        "entry": "29888512",
        "total": "8006460436905984"
      },
      {
        "f": 6,
        "entry": "127575936",
        "total": "2135121279285248"
      },
      {
        "f": 8,
        "entry": "874138624",
        "total": "228778719772672"
      },
      {
        "f": 10,
        "entry": "9937755904",
        "total": "10169189235712"
      },
      {
        "f": 12,
        "entry": "154108311168",
        "total": "154108311168"
      }
    ],
    "Y": [
      "1492288",
      "8950592",
      "44744704",
      "268451840",
      "648732672",
      "3892355072",
      "6084625408"
    ]
  }
]
```

This is a genuine contracted representation of all optional contacts, not merely a comparison of counts or a simple adjacency quotient. All open global conjectures remain separate.
