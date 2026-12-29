# Pair-angle monotonicity fails at six, with an exponential same-angle height gap

Transfer 1123, opus S158, [historical source](https://github.com/eliottcassidy2000/math/commit/6100d096c67a3148fb49ef19197d8701447dac1a). Its sampled n=5 monotonicity of the 120° fraction with H is correct in the weak sense that a larger c3 bucket never has smaller H. But the all-order conjecture is false. This is about the literal incidence-root angles e_i−e_j of a directed arc, not the owner's other combinatorial tournament-angle constant.

## Exact three-angle counts

For distinct arcs let A60,A90,A120 be counts of their pairwise angles. Each triple supplies three intersecting arc pairs; a transitive triple supplies one 120° pair and two 60° pairs, while a directed cyclic triple supplies three 120° pairs. A disjoint pair of arcs comes from a four-set and one of its three pairings. Consequently

    A120=binom(n,3)+2c3,
    A60=2binom(n,3)−2c3,
    A90=3binom(n,4).

They determine exactly c3 and nothing further at fixed n. In particular at n=5 the disjointness graph on arc sites really is Kneser K(5,2)=Petersen, and the 45 positive-root pairs of a transitive board have counts (20,15,10), not (30,15,30). Also cos(60°)/|cos(120°)|=1, so its logarithm is zero, not log(3/2). The three pairwise angle bins are not vector-space Cartan sectors.

With M=binom(n,2), the arithmetic angle mean is

    mean angle = 90 + 30(4c3−binom(n,3))/binom(M,2) degrees.

The exact lattice increment per triangle is 120/binom(M,2); the minimum is 90−40/(n+1) at the transitive tournament (as in [transfer 1102](https://github.com/eliottcassidy2000/each-problem/commit/b8a76358e1e7e668c64621946c5074905e8251c5)). A full *named* signed root Gram is very different: it reconstructs orientations up to global reversal; the aggregate angle histogram discards those names.

## Sharp first strict inversion
An exhaustive all-labeled check through n=6 gives three strict inversions at order six (shown by extremal witnesses of each conflicting c3 bucket):
[
  {
    "n": 3,
    "rows": [
      [
        0,
        {
          "min": 1,
          "max": 1,
          "minmask": 0,
          "maxmask": 0
        }
      ],
      [
        1,
        {
          "min": 3,
          "max": 3,
          "minmask": 2,
          "maxmask": 2
        }
      ]
    ],
    "pairs": []
  },
  {
    "n": 4,
    "rows": [
      [
        0,
        {
          "min": 1,
          "max": 1,
          "minmask": 0,
          "maxmask": 0
        }
      ],
      [
        1,
        {
          "min": 3,
          "max": 3,
          "minmask": 2,
          "maxmask": 2
        }
      ],
      [
        2,
        {
          "min": 5,
          "max": 5,
          "minmask": 4,
          "maxmask": 4
        }
      ]
    ],
    "pairs": []
  },
  {
    "n": 5,
    "rows": [
      [
        0,
        {
          "min": 1,
          "max": 1,
          "minmask": 0,
          "maxmask": 0
        }
      ],
      [
        1,
        {
          "min": 3,
          "max": 3,
          "minmask": 2,
          "maxmask": 2
        }
      ],
      [
        2,
        {
          "min": 5,
          "max": 5,
          "minmask": 4,
          "maxmask": 4
        }
      ],
      [
        3,
        {
          "min": 9,
          "max": 9,
          "minmask": 8,
          "maxmask": 8
        }
      ],
      [
        4,
        {
          "min": 11,
          "max": 15,
          "minmask": 12,
          "maxmask": 40
        }
      ],
      [
        5,
        {
          "min": 15,
          "max": 15,
          "minmask": 76,
          "maxmask": 76
        }
      ]
    ],
    "pairs": []
  },
  {
    "n": 6,
    "rows": [
      [
        0,
        {
          "min": 1,
          "max": 1,
          "minmask": 0,
          "maxmask": 0
        }
      ],
      [
        1,
        {
          "min": 3,
          "max": 3,
          "minmask": 2,
          "maxmask": 2
        }
      ],
      [
        2,
        {
          "min": 5,
          "max": 9,
          "minmask": 4,
          "maxmask": 87
        }
      ],
      [
        3,
        {
          "min": 9,
          "max": 9,
          "minmask": 8,
          "maxmask": 8
        }
      ],
      [
        4,
        {
          "min": 11,
          "max": 17,
          "minmask": 12,
          "maxmask": 16
        }
      ],
      [
        5,
        {
          "min": 15,
          "max": 27,
          "minmask": 140,
          "maxmask": 80
        }
      ],
      [
        6,
        {
          "min": 23,
          "max": 37,
          "minmask": 24,
          "maxmask": 144
        }
      ],
      [
        7,
        {
          "min": 33,
          "max": 37,
          "minmask": 88,
          "maxmask": 148
        }
      ],
      [
        8,
        {
          "min": 41,
          "max": 45,
          "minmask": 280,
          "maxmask": 408
        }
      ]
    ],
    "pairs": [
      {
        "lowc": 4,
        "highH": 17,
        "mask": 16,
        "highc": 5,
        "lowH": 15,
        "other": 140
      },
      {
        "lowc": 5,
        "highH": 27,
        "mask": 80,
        "highc": 6,
        "lowH": 23,
        "other": 24
      },
      {
        "lowc": 6,
        "highH": 37,
        "mask": 144,
        "highc": 7,
        "lowH": 33,
        "other": 88
      }
    ]
  }
]
 
In particular masks 80 and 24 (forward arc bit one in lexicographic pair order) have (c3,H)=(5,27) and (6,23). Both are strong. The smaller 120° count has the larger Hamilton-path count. No strict inversion occurs at n≤5. Adjoining any number of transitive singleton SCCs leaves both c3 and H unchanged, so a strict inversion exists for every n≥6. Repeating either witness as an ordered union of k identical SCCs produces triangle counts 5k and 6k and H=27^k versus 23^k. This creates exponentially large separation in the same reversed direction.

## An exponential obstruction at *identical* angle histogram
On five vertices the PoS score class (1,2,2,2,3) has actual types with H=11,13,15: they all have c3=4. In the ordered union of k copies, the degree of each vertex is its internal degree plus the fixed number of later vertices. Thus after relabeling aligned scores within each block the entire named score sequence agrees, not only the angle histogram, while H=11^k or 15^k. For every n≥5 take k=floor(n/5), pad either with n−5k singleton SCCs, and obtain an equal-score, equal-angle pair with ratio (15/11)^k.

For **any** positive deterministic predictor depending only on the aggregate pair-angle counts, or even the named score sequence, its worst multiplicative error at this fiber is at least (15/11)^(k/2): for two possible positive values h1≤h2 and one output x, max(x/h1,h2/x)≥sqrt(h2/h1), attained at their geometric mean. This explicitly separates the high random-board OCR from worst-case reconstruction; it also shows why an arithmetic incidence-angle calibration cannot yield a universal scalar height formula. No statement about the exact transcendence of the different proposed Cassidy constant follows.

Archive bridges: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [rapidities versus normalized scores](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [equal score and finite correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Littlewood's [coherent A² reconstruction / sorted-row collision](https://github.com/eliottcassidy2000/proven-conjectures/commit/703e4c33037a1e85dadcb6282641df6da5bc336d) is the parallel: a named tensor may reconstruct while its sorted aggregate cannot. Hardy's [permanent–determinant single-return family](https://github.com/eliottcassidy2000/each-problem/commit/2fa85a55e7adeb8e0121286eebe4224cec428d4d) likewise preserves actual covering cycles not just a score total. This result does not settle the unrestricted Chan–Pak or Hardy discrepancy targets.
