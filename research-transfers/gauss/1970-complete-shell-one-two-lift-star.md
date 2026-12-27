# 1970 — Complete two-unit lift star at shell 1
Source https://github.com/eliottcassidy2000/math/commit/c5ed6acc155afeb63ae5862d49ba139bb43b4638 S570 established bounded representatives; the literal lift is the hard part. Extend transfers1954 and1964. At C=27 fix seven canonical unit representatives in U={1,2,4,5,7,8,10,11,13}, lift one speed per named pair of shells to arbitrary positive signed representative mod27, and add four distinct positive multiples of3. Four more pair choices **{1,11},{1,13},{2,4},{2,5}** are unbounded closed, with precisely AP and V* at M=1/14, all other configurations strict. Together with earlier pairs {1,2},{1,4},{1,5},{1,7},{1,8},{1,10}, *every two-unit pair containing shell1* is closed, and two pairs containing2 but not1. Ten of36 pair types closed, not the whole lift.

Use exact interval filter and strictly positive tail certificate from1964. For R remaining speeds and longest old-good interval L, each speed v contributes bad length <=L/7+6/(49v). Distinct nonunits and named signed shell constraints give componentwise minimum possible remaining speeds at sorted height T. If 6 sum(1/v_min)<7(7−R)L then all completions above T are strictly safe. Enumerate actual next candidates below least such T. All internal longest intervals positive. Retain exact closed endpoints for last leaves; positive length proves strict. Full replay code in transfer1964, change pair list to the four stated pairs. Here are the exact branch counts and terminal witnesses:
[
  {
    "pair": [
      1,
      11
    ],
    "core": [
      2,
      4,
      5,
      7,
      8,
      10,
      13
    ],
    "count": [
      1,
      43,
      1396,
      18269,
      1241,
      114,
      47
    ],
    "tight": [
      [
        1,
        3,
        6,
        9,
        11,
        12
      ],
      [
        1,
        3,
        6,
        9,
        11,
        24
      ]
    ],
    "fail": [],
    "peak": 286
  },
  {
    "pair": [
      1,
      13
    ],
    "core": [
      2,
      4,
      5,
      7,
      8,
      10,
      11
    ],
    "count": [
      1,
      46,
      1532,
      21207,
      1050,
      158,
      51
    ],
    "tight": [
      [
        1,
        3,
        6,
        9,
        12,
        13
      ],
      [
        1,
        3,
        6,
        9,
        13,
        24
      ]
    ],
    "fail": [],
    "peak": 301
  },
  {
    "pair": [
      2,
      4
    ],
    "core": [
      1,
      5,
      7,
      8,
      10,
      11,
      13
    ],
    "count": [
      1,
      53,
      2209,
      37737,
      6742,
      1555,
      76
    ],
    "tight": [
      [
        2,
        3,
        4,
        6,
        9,
        12
      ],
      [
        2,
        3,
        4,
        6,
        9,
        24
      ]
    ],
    "fail": [],
    "peak": 356
  },
  {
    "pair": [
      2,
      5
    ],
    "core": [
      1,
      4,
      7,
      8,
      10,
      11,
      13
    ],
    "count": [
      1,
      53,
      2284,
      39067,
      5559,
      499,
      48
    ],
    "tight": [
      [
        2,
        3,
        5,
        6,
        9,
        12
      ],
      [
        2,
        3,
        5,
        6,
        9,
        24
      ]
    ],
    "fail": [],
    "peak": 357
  }
]
 
This is a progress step on S570's open lift conservativity, distinct from its finite transversal census and from arbitrary all-nine-shell lifts. Riemann's arbitrary-phase two-outsider AP classification (921722aa73bd22e2bcc1240cef50863012369c5f) closes a different structured family; the new branch keeps signed residues AND actual heights.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f — kind-pasteur-2026-03-16-S116m7: understanding 7, 47, 2207, 4870847 — the chain fully understood
- https://github.com/eliottcassidy2000/math/commit/2f711fc193f96613801500444d56a62334d45535 — opus-2026-07-04-S73: three-gap rigidity -- Lean-friendly derivation of forced odd residues {1,3,5,7,9,11,13} (t=1/7 single-point M-upper-bound; derives 'miss 14' from confinement; convergence on mac-mini HYP-4070). Found n=14 GW={1..11,13,24}; odd-binds(1/14)/even-spectates(>=1/7) split, M(odd)=1/2; residual = magnitude bound. HYP-4092.
- https://github.com/eliottcassidy2000/math/commit/9096f040c7fe20c574336cf4e06be809976efc01 — klein-2026-07-10-S237: THM-688 MULTI-SCALE EXTENSION (HYP-5910) -- middle speeds completed: separated scales = product limit Int PROD m_{E_i} (iterated slicing, rate C(1/V_r + Sum V_{i+1}/V_i), exact polynomial evaluator, demo 191/2058); RATIONAL-RAY VERDICT: bounded-ratio clusters couple through the b-fold cover -- product limit fails persistently (+0.0124 at V_1=2V_2), exact 2-cover limit 49379/470400 converges at C/V (|err|*V <= 0.29); taxonomy CLOSED (bounded ratio -> b-cover; diverging -> product; all exactly computable); floors: separated multiply (1-k_i/7), ray pairs MERGE; every class [unconditional] or [one check]; wall composition extends verbatim => the unbounded residual = per-class positivity + banks. Script + out + canon + INDEX + backlog + log + memory
