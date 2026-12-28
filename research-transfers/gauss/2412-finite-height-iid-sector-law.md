# Transfer 2412 — independent named sector law physically realized at finite height

Source: https://github.com/eliottcassidy2000/math/commit/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df (mac-mini S15). The marginal hierarchy improves on a finite correlated atlas, but there is a physical infinite family on which the named and symmetric marginal LPs coincide, exactly at every level.

Let m>=2, radix b divisible by 7, E={0,1,b,...,b^{m-1}} (k=m+1). For Lebesgue-uniform x, the m leading radix digits of x are independent uniform; floor(7{b^j x}) is floor(7 d_{j+1}/b), since b/7 is integral. Thus the m nonzero names' sector labels are iid uniform on 0,...,6 at finite b. No limiting equidistribution is used. The anchored zero is retained.

The probability of one specific missed mask T of size t is
q(T)=7^{-m} sum_{j=0}^{6-t}(-1)^j binom(6-t,j)(7-t-j)^m.
This counts words over the allowed labels in which all 6-t allowed nonzero labels occur, with zero optional. The distribution is exchangeable in the six nonzero sector labels. Averaging any feasible named marginal primal solution over S6 preserves the objective and all prescribed marginals (which depend only on level). Conversely any symmetric factorial-moment feasible law lifts uniformly by mask size to exactly these named marginals. Therefore at every d the named primal optimum equals the radial optimum, despite being a physically realized family. The dual argument is identical averaging of coefficients.

For m>=6 every mask is strictly positive. The finite dual chart of transfer 2408 applies exactly; the displayed table gives q(T) numerators by t; the radial law multiplies by binom(6,t). The best candidate degree d and scaled optimum (denominator 360*7^m) appear in dual. 
```json
[
  {
    "k": 7,
    "q": [
      720,
      2520,
      3360,
      2100,
      602,
      63,
      1
    ],
    "den": 117649,
    "d": 4,
    "dual": [
      [
        1,
        2,
        3,
        4
      ],
      397080
    ],
    "topGap": 63,
    "bottomGap": 1
  },
  {
    "k": 8,
    "q": [
      20160,
      31920,
      25200,
      10206,
      1932,
      127,
      1
    ],
    "den": 823543,
    "d": 4,
    "dual": [
      [
        1,
        2,
        3,
        4
      ],
      7533720
    ],
    "topGap": 127,
    "bottomGap": 1
  },
  {
    "k": 9,
    "q": [
      332640,
      317520,
      166824,
      46620,
      6050,
      255,
      1
    ],
    "den": 5764801,
    "d": 3,
    "dual": [
      [
        2,
        3,
        6
      ],
      313984200
    ],
    "topGap": 255,
    "bottomGap": 1
  },
  {
    "k": 10,
    "q": [
      4233600,
      2739240,
      1020600,
      204630,
      18660,
      511,
      1
    ],
    "den": 40353607,
    "d": 3,
    "dual": [
      [
        1,
        2,
        6
      ],
      2362631760
    ],
    "topGap": 511,
    "bottomGap": 1
  },
  {
    "k": 11,
    "q": [
      46070640,
      21538440,
      5921520,
      874500,
      57002,
      1023,
      1
    ],
    "den": 282475249,
    "d": 2,
    "dual": [
      [
        1,
        2
      ],
      23818524480
    ],
    "topGap": 1023,
    "bottomGap": 1
  },
  {
    "k": 12,
    "q": [
      451725120,
      158838240,
      33105600,
      3669006,
      173052,
      2047,
      1
    ],
    "den": 1977326743,
    "d": 2,
    "dual": [
      [
        1,
        2
      ],
      191867861520
    ],
    "topGap": 2047,
    "bottomGap": 1
  },
  {
    "k": 13,
    "q": [
      4115105280,
      1118557440,
      180204024,
      15195180,
      523250,
      4095,
      1
    ],
    "den": 13841287201,
    "d": 2,
    "dual": [
      [
        1,
        2
      ],
      1599372921600
    ],
    "topGap": 4095,
    "bottomGap": 1
  }
]
```
Replay: calculate the inclusion-exclusion integer formula, enumerate the root sets of d from 1..6 with nonnegative integer evaluation rows after denominator clearing, take the min. In particular the archived k8 root pair choice {1,2,4,5} loses to {1,2,3,4}; k9 prefers {2,3,6}, k10 {1,2,6}, and k11..13 {1,2}. Thus the near-consecutive atlas's active-row frequencies do not extrapolate even to a single exact family. The family is not extremal, and its cover probability does not prove the unrestricted cap.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31 — opus-2026-03-23-S202: merged tiling counts — edge weight = min(tilings) for small nodes, sequences found
- https://github.com/eliottcassidy2000/math/commit/ee46a57e0517e0ebdaa1dc7727d2d8d616512518 — oracle-2026-06-01-S548: multiplication=repeated addition -- LRC hyperoperation tower, cascade=exp(-free energy) (HYP-2048)
- https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a — opus-2026-03-20-S92r: rigorous verification — Claims 1-4 PROVED (algebraic+numerical), Claim 5 is CORRELATION not causation (2.3% of degree-3 polys give p_3=7), Claim 6 SPECULATIVE, clear dependency chain documented
Peer connection: Parmenides' parity-conditioned vacancy law retains the complete finite distribution, and Ramanujan's two response parities distinguish the true support. This family realizes exchangeability exactly, making the next transfer's parity perturbation sharp.