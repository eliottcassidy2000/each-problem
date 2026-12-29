# Transfer 1148 — general PoS size formula
Source https://github.com/eliottcassidy2000/math/commit/0c7dabfc05b4afa3e44471bb3128f967187a6ac3 (S111).

Fix labeled a,b of scores 1,n−2 (n≥5) distinct from all the prescribed middle scores s_i, i∈I. Let m=n−2 and C_m(z)=∏_{i<j∈I}(z_i+z_j), whose coefficient N(d) at z^d is the number of labeled inner tournaments with named score vector d. Set d_i=s_i−1. For a→b, exact count is N(d) since all middle contacts forced. For b→a, with marked x,y (possibly equal), external score of each inner vertex is 1−[i=x]+[i=y]. So exact count summed over marks is Σ_{x,y∈I} N(d+e_x−e_y). Equivalently the desired coefficient of C_m(z)(Σ z_i)(Σ z_i^−1), by exchanging x and y. Sum coefficients over all distinct permutations of the middle score multiset, then multiply by n(n−1) for choosing the unique extremes. This answers the size formula without any Hamilton-maximality assumption.

At odd n≥5 with all middle scores (n−1)/2, let R_m count labeled regular m-tournaments and B_m count those with score multiset differing from regular by one +1 and one −1. Then per ordered extreme pair Case1=R_m, Case2=mR_m+B_m. If x=y there are m choices for every regular board; if x≠y the two shifted inner scores identify x and y uniquely. Thus Case1 occupies at most 1/(m+1) of the whole PoS. At n5 R_3=2,B_3=6 → 2 versus 12. At n7 R_5=24,B_5=280 → 24 versus400. Exact class-weighted replay at n8 gives 2640 versus67440 per pair (near-regular interior, not odd formula).

Complete finite extensions of the H-support census (maps [H,witness lex mask]):
{
  "5": {
    "target": "1,2,2,2,3",
    "case1": [
      [
        15,
        983
      ]
    ],
    "case2": [
      [
        11,
        1011
      ],
      [
        13,
        982
      ]
    ]
  },
  "6": {
    "target": "1,2,2,3,3,4",
    "case1": [
      [
        37,
        32623
      ]
    ],
    "case2": [
      [
        23,
        32743
      ],
      [
        25,
        32678
      ],
      [
        29,
        32614
      ],
      [
        31,
        32621
      ],
      [
        33,
        32622
      ]
    ]
  },
  "7": {
    "target": "1,3,3,3,3,3,5",
    "case1": [
      [
        135,
        8992
      ]
    ],
    "case2": [
      [
        83,
        632
      ],
      [
        93,
        818
      ],
      [
        95,
        4722
      ],
      [
        99,
        4657
      ]
    ]
  },
  "8": {
    "target": "1,3,3,3,4,4,4,6",
    "case1": [
      [
        457,
        68672
      ],
      [
        467,
        592192
      ],
      [
        477,
        8685888
      ]
    ],
    "case2": [
      [
        227,
        72705
      ],
      [
        231,
        8412161
      ],
      [
        233,
        25185793
      ],
      [
        245,
        21056002
      ],
      [
        251,
        16846337
      ],
      [
        253,
        25217665
      ],
      [
        255,
        25463553
      ],
      [
        259,
        8444033
      ],
      [
        261,
        25447681
      ],
      [
        263,
        16862210
      ],
      [
        265,
        596225
      ],
      [
        267,
        17369857
      ],
      [
        269,
        17377921
      ],
      [
        271,
        16862337
      ],
      [
        275,
        17116289
      ],
      [
        277,
        17107972
      ],
      [
        281,
        1151361
      ],
      [
        283,
        8753537
      ],
      [
        287,
        16828576
      ],
      [
        289,
        17377794
      ],
      [
        291,
        8507522
      ],
      [
        293,
        17074464
      ],
      [
        297,
        8753410
      ],
      [
        303,
        1151108
      ],
      [
        307,
        17107216
      ],
      [
        311,
        1159298
      ],
      [
        317,
        594208
      ],
      [
        321,
        602272
      ],
      [
        325,
        102560
      ],
      [
        335,
        8442016
      ],
      [
        337,
        38944
      ],
      [
        341,
        8687904
      ]
    ]
  }
}
Class-weighted counts n7,n8:
{
  "7": {
    "counts": [
      16800,
      1008
    ],
    "perPair": [
      400,
      24
    ]
  },
  "8": {
    "counts": [
      3776640,
      147840
    ],
    "perPair": [
      67440,
      2640
    ]
  }
}
The archive's class-maximizer orientation indeed dominates through n8 (Case1 H sets 15;37;135;457,467,477, respectively; Case2 maxima13,33,99,341). It is not always a single value, even within Case1, as n8 already demonstrates. The all-order inequality between the two cases remains unproved. The exact coefficient extraction is a physical score-bank decomposition, not a Chan–Pak proof.
