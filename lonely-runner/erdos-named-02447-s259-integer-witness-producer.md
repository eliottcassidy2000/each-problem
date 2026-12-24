# S259: proof-bearing integer witness producer for all S258 rows and both infinite apex charts

Source [S259 Lean frontier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCObserverGluingLedger.lean). The existing terminal wrapper is sound because it holds an actual inequality for Mreach. Its audit flags and denominator numerics alone cannot produce that inequality. This pass supplies a concrete integer proof producer and exact receipts rather than adding another boolean shell.

## Generic producer (mathematical proof, Lean interface)
For v:Fin13→Z, choose integers p,q with q>0, integer vectors a_i,r_i. The complete finite certificate is
 v_i p = q a_i + r_i,  14 r_i ≥ q,  14(q−r_i) ≥ q  for every i.
(Use > for strict.) The latter imply 0<r_i<q. Dividing the first equation by q gives v_i(p/q)=a_i+r_i/q, with floor a_i and fractional part r_i/q, even for negative v_i. Therefore
 nearInt(v_i(p/q)) = min(r_i,q−r_i)/q ≥ 1/14.
This is exactly the hypothesis of [Mreach_ge_of_lonely_instant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCReachWitness.lean), so use terminalDischargeOfMreach with direct_q_witness. The proof depends on the actual v, p,q, and Euclidean receipts, not just an arc length. In particular, the existing structure's preservedLRPredicate flag and chartOverlapCertificate_valid can trivially be instantiated with true and arbitrary labels; they certify data booleans, not preservation. The real terminal witness makes the final implication sound.

Suggested Lean producer type (signature, not a claim of compiled code):
```lean
structure RationalGridReceipt (v : Fin 13 → Int) where
  p q : Int
  q_pos : 0 < q
  quotient residue : Fin 13 → Int
  euclidean : ∀ i, v i * p = q * quotient i + residue i
  left_clear : ∀ i, q ≤ 14 * residue i
  right_clear : ∀ i, q ≤ 14 * (q - residue i)
```
The sole bridge lemma is the integer-remainder/fractional-part identity proved above. Its output is a TerminalDischargeCertificate v. This file supplies a mathematical proof and integer replay, not a new lake build or formalization claim.

## Literal nine-row discharges
Every one of the nine S258 actual rows now has an integer witness certificate. The seven originally live residual samples are included; no extra conditional producer assumption is needed for those literal rows. Enumerate reduced p/q on (0,1/2], increasing q, and compute Euclidean receipts. For each row the first q is its least closed and least strict denominator, except A0 AP which is tight (least closed denominator14 and no strict time by the ordinary 14-point pigeonhole argument). 786 reduced candidate checks through the reported minima, and all 117 quotient/remainder equalities and two-sided clearances verified exactly.

```json
[
  {
    "id": "A0",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13
    ],
    "strict": null,
    "closed": {
      "p": 1,
      "q": 14,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "margin": [
        1,
        14
      ]
    }
  },
  {
    "id": "A1",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      14,
      21,
      28,
      35,
      42,
      49
    ],
    "strict": {
      "p": 1,
      "q": 8,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "margin": [
        1,
        8
      ]
    },
    "closed": {
      "p": 1,
      "q": 8,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "margin": [
        1,
        8
      ]
    }
  },
  {
    "id": "A2",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      13,
      14,
      21,
      28,
      35,
      42,
      49
    ],
    "strict": {
      "p": 1,
      "q": 8,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        5,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "margin": [
        1,
        8
      ]
    },
    "closed": {
      "p": 1,
      "q": 8,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        5,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "margin": [
        1,
        8
      ]
    }
  },
  {
    "id": "B2",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      28
    ],
    "strict": {
      "p": 1,
      "q": 13,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        2
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2
      ],
      "margin": [
        1,
        13
      ]
    },
    "closed": {
      "p": 1,
      "q": 13,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        2
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2
      ],
      "margin": [
        1,
        13
      ]
    }
  },
  {
    "id": "B13",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      182
    ],
    "strict": {
      "p": 2,
      "q": 27,
      "r": [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24,
        13
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        13
      ],
      "margin": [
        2,
        27
      ]
    },
    "closed": {
      "p": 2,
      "q": 27,
      "r": [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24,
        13
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        13
      ],
      "margin": [
        2,
        27
      ]
    }
  },
  {
    "id": "B50",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      700
    ],
    "strict": {
      "p": 1,
      "q": 13,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        11
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        53
      ],
      "margin": [
        1,
        13
      ]
    },
    "closed": {
      "p": 1,
      "q": 13,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        11
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        53
      ],
      "margin": [
        1,
        13
      ]
    }
  },
  {
    "id": "B200",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      2800
    ],
    "strict": {
      "p": 1,
      "q": 13,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        5
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        215
      ],
      "margin": [
        1,
        13
      ]
    },
    "closed": {
      "p": 1,
      "q": 13,
      "r": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        5
      ],
      "quot": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        215
      ],
      "margin": [
        1,
        13
      ]
    }
  },
  {
    "id": "C6",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      5040
    ],
    "strict": {
      "p": 17,
      "q": 41,
      "r": [
        17,
        34,
        10,
        27,
        3,
        20,
        37,
        13,
        30,
        6,
        23,
        16,
        31
      ],
      "quot": [
        0,
        0,
        1,
        1,
        2,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        2089
      ],
      "margin": [
        3,
        41
      ]
    },
    "closed": {
      "p": 17,
      "q": 41,
      "r": [
        17,
        34,
        10,
        27,
        3,
        20,
        37,
        13,
        30,
        6,
        23,
        16,
        31
      ],
      "quot": [
        0,
        0,
        1,
        1,
        2,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        2089
      ],
      "margin": [
        3,
        41
      ]
    }
  },
  {
    "id": "C8",
    "W": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      13,
      70560
    ],
    "strict": {
      "p": 17,
      "q": 41,
      "r": [
        17,
        34,
        10,
        27,
        3,
        20,
        37,
        13,
        30,
        6,
        23,
        16,
        24
      ],
      "quot": [
        0,
        0,
        1,
        1,
        2,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        29256
      ],
      "margin": [
        3,
        41
      ]
    },
    "closed": {
      "p": 17,
      "q": 41,
      "r": [
        17,
        34,
        10,
        27,
        3,
        20,
        37,
        13,
        30,
        6,
        23,
        16,
        24
      ],
      "quot": [
        0,
        0,
        1,
        1,
        2,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        29256
      ],
      "margin": [
        3,
        41
      ]
    }
  }
]
```

The reported original arc-net thresholds are loose sufficient universal grid thresholds, not minimum witnesses. A2 H7=6 closes already at 1/8 (not D73); C8 closes at 17/41 (not D82321), true margin3/41>1/14. B13 uses2/27. This attaches a terminal payload to the source samples while retaining the longer-arc data as a separate diagnostic.

## All-height direct producer for two source families
For B, P={1,...,12}, N=14V. If 13∤N, t=1/13 works: all 13 residue checks nonzero mod13 and smallest possible normalized distance1/13. Otherwise N≥182. Take t=1/13−1/(2N)=(2N−13)/(26N). It lies in the actual core interval (1/14,13/168), because 1/13−1/14=1/182 and 1/(2N)≤1/364. Also Nt is a half-integer. Hence strict terminal receipt for every V≥1. This proof uses only a rational witness and avoids component enumeration.

For C, P'={1,...,11,13}, N=14V. If 12∤N, t=1/12 works (all core and last residues nonzero, distance≥1/12). Otherwise V is a multiple of6. For N≥504 take t=1/12+1/(2N)=(N+6)/(12N). It lies in the first actual gap (15/182,13/154), since right margin is1/924 and 1/(2N)≤1/1008. Again Nt is a half-integer. The remaining N=84,168,252,336,420 all uniformly have t=17/41, verified actual minimum3/41. Thus every covering family N=14V of either source core yields an actual strict witness. The C divisor-loaded sequence is a subfamily. Reduce each p/q if desired; the integer certificate does not need reduction.

For these parameterized receipts one may simply choose a_i=floor(v_i p/q), r_i=v_i p mod q; proof of positivity is supplied by the interval membership instead of a gigantic finite data table. The observable loss of the raw denominator threshold is now replaced by an explicit actual time. The all-height theorem does not extend automatically to the seven-outside residuals or arbitrary 13-speed rows.

Three roots: S259 terminal vs audit flag interface, [S255 actual Farey endpoint spectrum](https://github.com/eliottcassidy2000/each-problem/commit/adeeb15fa11ee98d990f7f96cdd1ddeee5ee837f), [S250 named interval](https://github.com/eliottcassidy2000/each-problem/commit/17013b38042f82e0e33c1666c05f8deafa3c8a4d), and [S258 AP12 chart](https://github.com/eliottcassidy2000/each-problem/commit/6346d20472296fffcb190fa9e72031bbeda3e5e8). The live return-match discussion relies on actual primitive dual values rather than connectivity; likewise the concrete arithmetic certificate produces the formal terminal premise, not just a label saying a chart is legal.

Global ObserverGluingCoverage remains open. No Lean build performed in this session.
