# 1977 — Full mean saturation curve is a depth read, not its fluctuation curve
Source https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858 S578 sleeve saturation. Fix k named speeds and one alpha. Let A(t) be the set of danger owners, C=|A(t)|. For a uniformly random ordering of the k sleeves, let L_j be measure surviving after j steps (L_0=1). Then
E L_j = integral binom(k−C(t),j)/binom(k,j) dt.
This is the probability that all first j owners avoid A(t). These k+1 means determine the entire depth histogram by binomial inversion. Thus the mean saturation curve contains exactly that information, not any extra named incidence.
  
More generally for j<=l, and times t,s with A=A(t),B=A(s), the probability t survives first j and s survives first l is
binom(k−|A union B|,j)/binom(k,j) * binom(k−|B|−j,l−j)/binom(k−j,l−j),
taking infeasible combinatorial terms as zero. First j owners must come from complement of A union B; remaining l−j from complement of B among remaining slots. Integrating over both times gives covariance of the entire random saturation curve after subtracting mean product. Unlike mean, this depends on the two-time overlap register.

Shapley expected contribution of named owner i is integral_{i in A(t)} 1/C(t) dt: each covered time is lost at first selected owner, uniform among its actual danger owners. This gives exact total covered mass by summing, and provides named order-averaged charge. It is distinct from evaluating the individual sleeve marginal at a fixed order.

**Actual counterexamples to sufficiency of full mean curve.** At n4, alpha1/4, V=(1,5,15) vs (1,7,15), exact danger-depth probabilities (1/10,2/5,2/5,1/10) identical, hence mean curve identical for j0..3. Pair safe masses are (3/10,7/30,1/6) vs (3/14,7/30,53/210). Uniform j=2 mean7/30 both, variance2/675 versus8/33075. Thus even full depth histogram and distinct additive three/four circuit counts (zero both) fail to determine the saturation fluctuation. Further actual examples at n5,6,7:
[
  {
    "n": 4,
    "hit": [
      {
        "V": [
          1,
          5,
          15
        ],
        "D": 60,
        "h": "1/10,2/5,2/5,1/10",
        "mass": [
          6,
          4,
          8,
          12,
          12,
          8,
          4,
          6
        ],
        "pair": [
          "3/10",
          "7/30",
          "1/6"
        ],
        "sq": "31/180"
      },
      {
        "V": [
          1,
          7,
          15
        ],
        "D": 420,
        "h": "1/10,2/5,2/5,1/10",
        "mass": [
          42,
          64,
          56,
          48,
          48,
          56,
          64,
          42
        ],
        "pair": [
          "3/14",
          "7/30",
          "53/210"
        ],
        "sq": "1447/8820"
      }
    ]
  },
  {
    "n": 5,
    "hit": [
      {
        "V": [
          1,
          2,
          4,
          8
        ],
        "D": 40,
        "h": "1/10,2/5,7/20,1/10,1/20",
        "mass": [
          4,
          4,
          4,
          4,
          4,
          0,
          2,
          2,
          4,
          4,
          0,
          0,
          4,
          0,
          2,
          2
        ],
        "pair": [
          "2/5",
          "3/10",
          "7/20",
          "2/5",
          "3/10",
          "2/5"
        ],
        "sq": "313/400"
      },
      {
        "V": [
          1,
          2,
          6,
          8
        ],
        "D": 120,
        "h": "1/10,2/5,7/20,1/10,1/20",
        "mass": [
          12,
          0,
          16,
          16,
          12,
          12,
          2,
          2,
          20,
          8,
          0,
          0,
          4,
          4,
          6,
          6
        ],
        "pair": [
          "2/5",
          "2/5",
          "7/20",
          "1/3",
          "3/10",
          "11/30"
        ],
        "sq": "2801/3600"
      }
    ]
  },
  {
    "n": 6,
    "hit": [
      {
        "V": [
          1,
          2,
          5,
          9,
          10
        ],
        "D": 540,
        "h": "31/270,89/270,2/5,16/135,1/270,1/30",
        "mass": [
          62,
          40,
          22,
          54,
          36,
          0,
          10,
          16,
          46,
          14,
          32,
          0,
          18,
          0,
          8,
          2,
          34,
          10,
          18,
          0,
          58,
          0,
          0,
          0,
          2,
          26,
          0,
          0,
          14,
          0,
          0,
          18
        ],
        "pair": [
          "1/2",
          "2/5",
          "4/9",
          "13/30",
          "13/30",
          "4/9",
          "2/5",
          "4/9",
          "1/2",
          "4/9"
        ],
        "sq": "4021/2025"
      },
      {
        "V": [
          1,
          3,
          5,
          9,
          10
        ],
        "D": 540,
        "h": "31/270,89/270,2/5,16/135,1/270,1/30",
        "mass": [
          62,
          70,
          22,
          24,
          28,
          0,
          18,
          16,
          40,
          14,
          38,
          0,
          26,
          0,
          0,
          2,
          18,
          10,
          34,
          0,
          52,
          0,
          6,
          0,
          0,
          26,
          2,
          0,
          14,
          0,
          0,
          18
        ],
        "pair": [
          "4/9",
          "2/5",
          "4/9",
          "13/30",
          "4/9",
          "4/9",
          "4/9",
          "4/9",
          "1/2",
          "4/9"
        ],
        "sq": "8021/4050"
      }
    ]
  },
  {
    "n": 7,
    "hit": [
      {
        "V": [
          1,
          2,
          5,
          8,
          10,
          14
        ],
        "D": 1960,
        "h": "61/490,311/980,75/196,117/980,27/980,2/245,1/49",
        "mass": [
          244,
          16,
          170,
          128,
          88,
          0,
          0,
          42,
          156,
          72,
          14,
          0,
          56,
          0,
          0,
          14,
          72,
          84,
          0,
          0,
          156,
          0,
          0,
          0,
          0,
          28,
          16,
          0,
          28,
          0,
          0,
          16,
          120,
          40,
          40,
          40,
          80,
          0,
          0,
          0,
          40,
          40,
          0,
          0,
          0,
          0,
          0,
          0,
          40,
          0,
          0,
          0,
          40,
          0,
          0,
          0,
          0,
          0,
          40,
          0,
          0,
          0,
          0,
          40
        ],
        "pair": [
          "4/7",
          "17/35",
          "15/28",
          "18/35",
          "25/49",
          "17/35",
          "1/2",
          "17/35",
          "25/49",
          "71/140",
          "4/7",
          "25/49",
          "18/35",
          "25/49",
          "25/49"
        ],
        "sq": "1913847/480200"
      },
      {
        "V": [
          1,
          3,
          4,
          8,
          10,
          14
        ],
        "D": 5880,
        "h": "61/490,311/980,75/196,117/980,27/980,2/245,1/49",
        "mass": [
          732,
          208,
          384,
          140,
          390,
          0,
          0,
          210,
          56,
          216,
          160,
          0,
          462,
          0,
          0,
          42,
          468,
          252,
          216,
          0,
          0,
          0,
          0,
          0,
          84,
          84,
          0,
          0,
          48,
          0,
          0,
          48,
          360,
          240,
          120,
          0,
          240,
          0,
          0,
          0,
          0,
          120,
          120,
          0,
          0,
          0,
          0,
          0,
          120,
          0,
          120,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          120,
          0,
          0,
          120
        ],
        "pair": [
          "11/21",
          "1/2",
          "15/28",
          "18/35",
          "25/49",
          "1/2",
          "43/84",
          "18/35",
          "25/49",
          "4/7",
          "17/35",
          "25/49",
          "18/35",
          "25/49",
          "25/49"
        ],
        "sq": "17204533/4321800"
      }
    ]
  }
]

Replay algorithm: D=n*lcm(V). Sort integer danger breakpoints modulo D from all speeds, including 0,D. At midpoint of each adjacent cell compute named danger bitmask by n*min(r,2D−r)<2D with r=(2v*mid_scaled) mod2D; equivalently r=v*(a+b) mod2D for integer endpoints a,b. Accumulate integer length b−a into mask bin. Group by popcount for histogram; for each named pair sum bins with neither bit set; divide by D. Pair squared sums and variances given in examples are exact rational. This is a direct audit of the stored named masses, not a statistical approximation. 
Lagrange's full two-row Cartan law collision is another instance where observing marginal curves cannot determine higher interactions; here an actual finite runner pair realizes the phenomenon. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a — kind-pasteur-2026-03-23-S20dj: NEUTRAL ARC DECOMPOSITION — twin/complex split, T=SL+2E+MW verified, twin fraction INCREASING (83% at n=6), twin SL is Burnside-computable
- https://github.com/eliottcassidy2000/math/commit/5acff0876bf52afcc8cec14956841018bba13390 — klein-2026-07-07-S172: self-loop classification honest state (HYP-4961) -- loop tilings + witnesses extracted n=4,6,8; 2-periodic difference construction exact at 4,6 / partial at 8 / 3-of-8 at n=10 (existence constructive all even n; classification = 2-adic hierarchy, open; n=10 full census = the decisive next); results + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/eb31eff2b2a8605bc3076015f7c21afb8179e44b — opus-2026-03-23-S230: y=x diagonal keystone — cell blue fraction → 3/4
