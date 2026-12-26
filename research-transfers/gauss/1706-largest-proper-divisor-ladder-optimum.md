# Transfer 1706 — Largest proper divisor is the exact max-gap optimizer of the anchored AP ladder

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59833. Prove the S381 largest-proper-divisor conjecture within its stated family, not the full LRC covering problem.

Use n≥5, owner deletion i in AP 1..n−1, and the closed core safe set C_i with L_i its maximum positive component length from transfers 1700–1701. For integer d≥2 form V={1}∪d(AP minus i). Its safe set is (d-fold preimage of C_i) intersect [1/n,1−1/n]. We claim its maximum positive component length is exactly L_i/d at *every* d≥2.

Upper bound is immediate by clipping; disjoint positive components cannot become joined by intersection. For d≥n there is an entire sheet inside the anchor interval, since its length in scaled coordinates is d(1−2/n)≥n−2≥3. For 3≤d<n, sheet j=1 is entirely admissible because d/n<1 and d−d/n>d−1≥2. For d=2 the first and last sheets are clipped at alpha=2/n and1−2/n. Since n≥5 there is an even undeleted speed, so 1/2∉C_i. Every component is wholly in one half of the alpha circle and thus is fully retained in either the first or last sheet (2/n≤1/2≤1−2/n). This covers all d.

Consequently among proper divisors d≥2 of a composite n, the largest proper divisor uniquely minimizes max_gap for each fixed deletion i. The global min in this family is obtained by that same largest divisor and any i minimizing L_i. This is the exact comparison the archive sought. No optimizer claim for the gap-debt product or unrelated speed sets.

## Exact middle window for the largest proper divisor
Write p=smallest prime factor of composite n and d=n/p. The first and last sheets retain respectively alpha≥1/p and alpha≤1−1/p, while the d−2 interior sheets are full. Their union is the complete period (except trivial shared origin outside C_i), and overlap is the middle window [1/p,1−1/p]. If W_i,B_i are core width and endpoint count and W_mid,B_mid those of the middle clipping, then
safe measure=((d−1)W_i+W_mid)/d;
exposed endpoints=(d−1)B_i+B_mid.
For endpoint count this follows componentwise from the two clipped intervals' union and intersection: a closed interval has boundary count2 (point1, empty0), and these two overlapping half-clippings obey inclusion-exclusion, even when a clip lands exactly at an endpoint. For p=2 the middle is 1/2, outside C_i, so both middle accounts vanish.

Exact max-gap optimum deletion bank n=18,20,21,22,24,25,27,30 (including all scale and clipping metrics):
[
  {
    "n": 18,
    "i": 8,
    "p": 2,
    "d": 9,
    "B": 22,
    "BM": 0,
    "W": [
      3403,
      262548
    ],
    "WM": [
      0,
      1
    ],
    "L": [
      1,
      352
    ],
    "debt": 176,
    "measure": [
      6806,
      590733
    ],
    "gap": [
      1,
      3168
    ],
    "product": [
      1,
      1
    ]
  },
  {
    "n": 20,
    "i": 18,
    "p": 2,
    "d": 10,
    "B": 20,
    "BM": 0,
    "W": [
      55876,
      8083075
    ],
    "WM": [
      0,
      1
    ],
    "L": [
      1,
      650
    ],
    "debt": 180,
    "measure": [
      251442,
      40415375
    ],
    "gap": [
      1,
      6500
    ],
    "product": [
      36,
      65
    ]
  },
  {
    "n": 21,
    "i": 18,
    "p": 3,
    "d": 7,
    "B": 24,
    "BM": 8,
    "W": [
      111752,
      11316305
    ],
    "WM": [
      2,
      455
    ],
    "L": [
      1,
      455
    ],
    "debt": 152,
    "measure": [
      720254,
      79214135
    ],
    "gap": [
      1,
      3185
    ],
    "product": [
      456,
      455
    ]
  },
  {
    "n": 22,
    "i": 20,
    "p": 2,
    "d": 11,
    "B": 26,
    "BM": 0,
    "W": [
      266026,
      32008977
    ],
    "WM": [
      0,
      1
    ],
    "L": [
      1,
      561
    ],
    "debt": 260,
    "measure": [
      2660260,
      352098747
    ],
    "gap": [
      1,
      6171
    ],
    "product": [
      520,
      561
    ]
  },
  {
    "n": 24,
    "i": 10,
    "p": 2,
    "d": 12,
    "B": 24,
    "BM": 0,
    "W": [
      9313,
      1337220
    ],
    "WM": [
      0,
      1
    ],
    "L": [
      11,
      8160
    ],
    "debt": 264,
    "measure": [
      102443,
      16046640
    ],
    "gap": [
      11,
      97920
    ],
    "product": [
      121,
      170
    ]
  },
  {
    "n": 25,
    "i": 10,
    "p": 5,
    "d": 5,
    "B": 36,
    "BM": 20,
    "W": [
      53994,
      6500375
    ],
    "WM": [
      209,
      48875
    ],
    "L": [
      13,
      8500
    ],
    "debt": 164,
    "measure": [
      243773,
      32501875
    ],
    "gap": [
      13,
      42500
    ],
    "product": [
      533,
      425
    ]
  },
  {
    "n": 27,
    "i": 24,
    "p": 3,
    "d": 9,
    "B": 34,
    "BM": 10,
    "W": [
      10931902,
      1673196525
    ],
    "WM": [
      2,
      1287
    ],
    "L": [
      1,
      855
    ],
    "debt": 282,
    "measure": [
      90055366,
      15058768725
    ],
    "gap": [
      1,
      7695
    ],
    "product": [
      94,
      95
    ]
  },
  {
    "n": 30,
    "i": 28,
    "p": 2,
    "d": 15,
    "B": 32,
    "BM": 0,
    "W": [
      1701358994,
      311931637875
    ],
    "WM": [
      0,
      1
    ],
    "L": [
      1,
      1125
    ],
    "debt": 448,
    "measure": [
      23819025916,
      4678974568125
    ],
    "gap": [
      1,
      16875
    ],
    "product": [
      896,
      1125
    ]
  }
]
This recovers the archived n18 choice: i=8,d=9,L=1/352, gap1/3168, exposed176, normalized product1. The least gap can be smaller at other orders; the favorite 18 depends on the intended structural tractability, not on a universal scalar ranking.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66 — kind-pasteur-2026-06-15-S6: THM-511 converse-parity theorem (FKN dictator hierarchy) - on the full arc cube T^op=global sign flip, so converse-even invariants (H, c_k, OCF) live on EVEN Fourier levels and scores (converse-odd) on level-1; tiling base path breaks the symmetry, injecting the level-1 ranking signal. FKN-defect metric, Var(c3)=3C(n,3)/16 at level 2, degree-3 inclusion-exclusion vanishes->conflict graph is level-2. Reflection + HYP-2532/2533 + 2 scripts
- https://github.com/eliottcassidy2000/math/commit/ee642d8839c67b9cc827932a6ed1869f925f2049 — klein-2026-07-10-S243: TEST-POINT CORES IN LEAN (HYP-5940) -- LRCTestPointCore.lean GREEN kernel-pure (6 theorems + 2 decide-demos, 8516 jobs, 0 errors): net_value_strictly_in_band (P-side, omega) + qstar_p_nonzero (primality-free coprimality via p < 2q) + residue_in_range + THE FATTENING LEMMA qstar_cert (test point a/q => SafeIvStrict certificate on [(4732a-q)/4732q, (4732a+q)/4732q]; uniform slack 4732 > 2366 covers all q <= 13, p <= 13: TEST POINT = CERTIFICATE FACTORY feeding S242 MeasureTransfer) + pigeonhole_missed_class (E-side) + middle_chain_rigidity (THM-692 core, 4 lines). Measure-program spine now kernel-pure at cores + interface. Remaining: finite-V two-scale witness composition (named). Lean + root wire + canon addenda + INDEX + log + memory
- https://github.com/eliottcassidy2000/math/commit/504e6967c58b3a193a15f88493c0163fde558be8 — opus-2026-03-16-S90dx: FINAL session close-out — zero mode, eigenvector algebra, 80+ scripts
The test-point fattener retains physical intervals, while the converse-parity theorem separates an invariant from its observer. Here the clipping geometry is what makes the all-scale optimization exact.
