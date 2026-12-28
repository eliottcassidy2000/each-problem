# Transfer 2426 — exact dual cone of sorted resonance-cell weights

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51196 (kind-pasteur S24, sorted-width coupling and k12 correction). Extension: rather than asking unweighted maximality or each prefix separately, characterize every decreasing nonnegative weight vector that still certifies the consecutive board in the finite primitive full-residue span<=14 stratum. ALL eight cells, including endpoint half-cells, are retained, per transfer 2415.

Let w(E) be the sorted decreasing vector of the eight physical cell cover masses. For weights λ1>=...>=λ8>=0 put δ_i=λ_i−λ_(i+1) with λ9=0. Then weighted difference from consecutive is sum_i δ_i D_i(E), with D_i=prefix sum of w(E)-w(consecutive), by summation by parts. Thus any rival with all D_i<=0 can be discarded irrespective of weights. The exact physical census yields only one nontrivial inequality for each of k9 and k10, and none for k8 and k11. For k9 it is 32175δ1+23595δ2+21164δ3+12584δ4 <=12441δ5+36465(δ6+δ7+δ8). For k10 it is 15158δ1<=3575δ2+7865δ3+11297δ4+23738δ5+64779(δ6+δ7+δ8). Common width denominator 2522520 cancels. This is necessary AND sufficient in the stated finite stratum: the named one-hole competitor gives necessity, all others have every prefix nonpositive. In particular pooling the first five weights at k9, or first two at k10, suffices. Global majorization at k12 fails, and in fact even the constant-weight objective fails, as already archived.

Exact census:
```json
[
  {
    "k": 8,
    "n": 319,
    "base": [
      192192,
      152724,
      145860,
      111540,
      111540,
      111540,
      0,
      0
    ],
    "m": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "num": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "ex": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "den": 2522520
  },
  {
    "k": 9,
    "n": 688,
    "base": [
      224367,
      193050,
      165165,
      163020,
      156585,
      147576,
      0,
      0
    ],
    "m": [
      32175,
      23595,
      21164,
      12584,
      0,
      0,
      0,
      0
    ],
    "num": [
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0
    ],
    "ex": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9
      ],
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9
      ],
      null,
      null,
      null,
      null
    ],
    "den": 2522520
  },
  {
    "k": 10,
    "n": 832,
    "base": [
      279422,
      245245,
      203060,
      191620,
      176605,
      176605,
      0,
      0
    ],
    "m": [
      15158,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "num": [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "ex": [
      [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9,
        10
      ],
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "den": 2522520
  },
  {
    "k": 11,
    "n": 620,
    "base": [
      317460,
      287287,
      246818,
      217360,
      209209,
      188617,
      0,
      0
    ],
    "m": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "num": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "ex": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "den": 2522520
  },
  {
    "k": 12,
    "n": 292,
    "base": [
      328380,
      313495,
      246818,
      241020,
      219037,
      209209,
      16380,
      0
    ],
    "m": [
      0,
      5317,
      30654,
      23868,
      35061,
      39494,
      53144,
      53144
    ],
    "num": [
      0,
      1,
      1,
      1,
      1,
      1,
      3,
      4
    ],
    "ex": [
      null,
      [
        0,
        2,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        14
      ],
      [
        0,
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
        12
      ],
      [
        0,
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
        12
      ],
      [
        0,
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
        12
      ],
      [
        0,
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
        12
      ],
      [
        0,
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
        12
      ],
      [
        0,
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
        12
      ]
    ],
    "den": 2522520
  }
]
```
Named rival profiles and complete signed prefix vectors:
[[9,[256542,184470,162734,154440,131560,123552,0,0],[32175,23595,21164,12584,-12441,-36465,-36465,-36465]],[10,[294580,226512,198770,188188,164164,135564,0,0],[15158,-3575,-7865,-11297,-23738,-64779,-64779,-64779]]]
Replay: for each primitive full-residue E subset [0,14] anchored 0, take integer grid L=7*lcm(1,..,14), add seven boundaries (2a+1)L/14, along with all sector walls jL/(7e); evaluate labels at interval midpoints, accumulate into the cell at round(7x). Sort eight widths, compute each prefix excess against 0..k−1. Report counts and maxima as above. The k9 and k10 rivals uniquely produce every positive excess in those rows. This refines the historical compensated-leak result into a complete cone of monotone weighted objective functions, not merely a few inequalities about sorted totals.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/74ca1691b3e08b6e4f738c79afb03a106724bac3 — mac-mini-2026-07-07-S50: close-out -- net route certifies no-cherry mu-floor exactly (2/8379 worst, 20x headroom); Q-vs-H anti-correlation, minQ=Z(n); n=8 mirror break via pairing quantization; two-circle winding-bit model defined; HYP-5087
- https://github.com/eliottcassidy2000/math/commit/a64ed8834343812b9854299cb3a6c5fe2ec8a452 — kps-2026-06-27-S31ak: CLOSE -- cyclotomic ideal/Joukowski/de-Moivre (HYP-3162); cap=7th-cyclotomic ideal, dip=rational-approx defect; WHY n=14 = first cubic cyclotomic apex (q=7, non-periodic CF wall); ferromagnetic merge; SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1 — codex-2026-06-22-S87e: incorporate resonant nbhd-width rigor checkpoint (commit 591d9f86)
Peer connection: Lagrange's spectral observer keeps an eigenvalue list while losing graphon geometry; this weight cone similarly classifies what a sorted-profile observer can certify inside a fixed named bank. It is not an all-span LRC bound.