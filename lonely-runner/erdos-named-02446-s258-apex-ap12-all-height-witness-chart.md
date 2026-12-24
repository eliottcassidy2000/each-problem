# S258: all-height AP12 apex chart, exact primitive-grid comparison

Source [S258 observer-gluing scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_observer_gluing_ledger_codex_s258.py) and [actual output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_observer_gluing_ledger_codex_s258.out). For its B-column P={1,...,12}, N=14V, V≥1, the four sampled rows now have an all-height analytic and arithmetic chart. The C-column P'={1,...,11,13} already has [S255 normalized plateau](https://github.com/eliottcassidy2000/each-problem/commit/adeeb15fa11ee98d990f7f96cdd1ddeee5ee837f) and [S256 high-depth phase gluing](https://github.com/eliottcassidy2000/each-problem/commit/91766bce01788f865e74dc7028eacfe7989726c2). Unlike P', P has NO extra half-phase aliases. The difference is physical rather than a difference in raw mod-14 cardinality.

## Exact all-height component and measure
Merging the forbidden intervals of P at 1/14 on the half-circle gives G:
 (1/14,13/168), (15/98,13/84), (29/126,13/56), (43/140,13/42), (43/112,27/70), (71/154,13/28).
Common endpoint denominator D=388080, total |G|=6617/388080, longest gap1/168. All pieces of G∩{|Nt|_circle>1/14} are obtained by intersecting these six open intervals with positive strips ((14j+1)/(14N),(14j+13)/(14N)); exact numerator in denominator 14ND is max(0,min(14Nb,D(14j+13))−max(14Na,D(14j+1))) for G endpoints a/D,b/D.

For N=14V, the normalized largest width N L(N) reaches full6/7 for EVERY V≥12, last failure V11. Minimum normalized width on all V≥1 equals1/22 at V1. Indeed N≥312 guarantees a full strip by longest gap≥13/(7N), and the smaller V are checked exactly. Exact half-circle safe measure ≥4637/388080 for every V, with equality exactly V=1,2,13. Proof: the periodic safe indicator duty6/7 has primitive oscillation6/49, so summing discrepancy on six fixed gaps gives half-measure ≥(6/7)|G|−36/(49N). For N≥280 this exceeds4637/388080. Check V1..19 by the displayed integer formula. Thus a uniform strictly positive measure survives even though the raw largest component collapses as6/(7N).

Full strip count per gap is max(0,floor(Nb/D−13/14)−ceil(Na/D−1/14)+1); the at-most-two partial strips only depend on N mod D. At V≥threshold for every component, the component spectrum is affine-periodic with V period dividing27720. For V divisible by27720 the half-measure is exactly (6/7)|G|=6617/452760 and every component full. The row-level observed full-circle quantities are twice the half-circle count and measure; maximum width identical.
```json
{
  "worst": {
    "V": 1,
    "N": 14,
    "v": 0.011948567305710162,
    "half": [
      4637,
      388080
    ]
  },
  "width": {
    "V": 1,
    "N": 14,
    "v": 0.045454545454545456,
    "scaled": [
      1,
      22
    ]
  },
  "bad": [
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
    11
  ],
  "data": [
    {
      "V": 1,
      "N": 14,
      "halfMeasure": [
        4637,
        388080
      ],
      "halfComponents": 6,
      "largest": [
        1,
        308
      ],
      "full": 0,
      "parts": [
        [
          1,
          84
        ],
        [
          1,
          42
        ],
        [
          1,
          36
        ],
        [
          1,
          30
        ],
        [
          1,
          40
        ],
        [
          1,
          22
        ]
      ]
    },
    {
      "V": 2,
      "N": 28,
      "halfMeasure": [
        4637,
        388080
      ],
      "halfComponents": 6,
      "largest": [
        1,
        294
      ],
      "full": 0,
      "parts": [
        [
          2,
          21
        ],
        [
          1,
          21
        ],
        [
          1,
          18
        ],
        [
          1,
          15
        ],
        [
          1,
          20
        ],
        [
          3,
          154
        ]
      ]
    },
    {
      "V": 13,
      "N": 182,
      "halfMeasure": [
        4637,
        388080
      ],
      "halfComponents": 12,
      "largest": [
        3,
        637
      ],
      "full": 1,
      "parts": [
        [
          1,
          84
        ],
        [
          1,
          14
        ],
        [
          2,
          21
        ],
        [
          5,
          126
        ],
        [
          5,
          28
        ],
        [
          1,
          35
        ],
        [
          11,
          42
        ],
        [
          3,
          56
        ],
        [
          9,
          70
        ],
        [
          3,
          154
        ],
        [
          3,
          7
        ]
      ]
    },
    {
      "V": 50,
      "N": 700,
      "halfMeasure": [
        28333,
        1940400
      ],
      "halfComponents": 16,
      "largest": [
        3,
        2450
      ],
      "full": 8,
      "parts": [
        [
          2,
          21
        ],
        [
          11,
          14
        ],
        [
          11,
          42
        ],
        [
          103,
          126
        ],
        [
          3,
          7
        ],
        [
          25,
          42
        ],
        [
          5,
          28
        ],
        [
          31,
          154
        ]
      ]
    },
    {
      "V": 200,
      "N": 2800,
      "halfMeasure": [
        28333,
        1940400
      ],
      "halfComponents": 51,
      "largest": [
        3,
        9800
      ],
      "full": 45,
      "parts": [
        [
          25,
          42
        ],
        [
          5,
          14
        ],
        [
          11,
          42
        ],
        [
          61,
          126
        ],
        [
          25,
          42
        ],
        [
          3,
          154
        ]
      ]
    }
  ]
}
```
All four source rows V2,13,50,200 match exactly, including count 12,24,32,102 and widths1/294,3/637,3/2450,3/9800.

## Exact witness grid for this chart
For arbitrary N, full q-grid bad residues are exactly 0,±13 mod q for q>364. Last extra q364, ±26. In the actual covering family N=14V the last extra admissible q is337, ±26 (the q364 extra is impossible since 14∤26). For odd prime powers q>337, the same classification holds for EXACT denominator q. For dyadic q≥512, same classification; last extra q256, ±26. In particular on N=14V and dyadic q=2^a≥512, primitive witnesses exist iff 2^(a−1) does not divide V. Choosing a=max(9,v2(V)+2) gives a direct exact-denominator exit at every height (not a uniform raw denominator bound).

More generally for any composite q with q/rad(q)>420, the primitive failure classification is also 0,±13, with no half-phase aliases.

Proof: use longest G interval (length1/168). If all consecutive full-grid points fail, centered Nj mod q lie in [-q/14,q/14]. A constant centered difference k, span>q/168−2, forces |k|≤q/[7(q/168−2)]<120 when q>420. For prime power q>840, odd p has reduced gaps1 or2; a gap1 identifies |k|≤q/7, and gap2 must be actual2k since no wrap possible. Dyadic q uses gap2, so N≡k+λq/2, λ=0,1. In both cases eligible interval span>q/168−4 forces |k|≤q/[7(q/168−4)]<120 when q>840. The actual continuous menu k=0..120, λ0 or1 is obtained by shifting the strips by −λ/2 in phase; its only zero-width entries are λ0,k0 or13. Every other entry has max width≥1/420 (λ0 minimum at k54; λ1 minimum1/(319.2)=5/1596 at k114). Full grids q>420 and reduced prime-power grids q>840 hit such intervals. The finite sharp corrections come from q≤420 and prime powers q≤840 exact integer scans.

For arbitrary high-depth q=Rm, R=rad(q), m>420, partition primitive numerators into named unit residue lanes r mod R. The longest G interval has more than two lane steps; consecutive centered differences equal Rk, so |k|≤m/7 and the span bound gives |k|<120. Write N=k+λm. For each unit lane choose j/q nearest common midpoint t*, at distance ≤1/(2m). Its actual phase differs from k t*+λr/R by ≤|k|/(2m)≤1/14. Therefore all the phase points e^(2πi λr/R) are trapped in a common arc of radius 1/7<1/6. Their mean magnitude exceeds1/2, forcing d=R/gcd(λ,R)≤2 because their exact mean is μ(d)/φ(d). For the surviving sheets λ=0 or R/2, apply the continuous menu above and mesh1/m<1/420. Half-sheet has no zero-width state, so it is eliminated on this core. This explicitly separates the S258 B and C charts.

Exact checks: 44520 full grid folded residue cases; 30380 prime-power cases. Enumerate j in each G component strictly, discard p-divisible j for primitive prime powers, test integer inequality 14 min(Nj mod q,q−Nj mod q)>q. The odd prime-power last exception q337, dyadic last256, full last364. At q364 actual N=14V cannot hit residue26 because gcd(q,14)=14. Largest admissible extra q337 confirmed by filtering all finite extra residues by gcd(q,14).

Three roots: S258 named CRT/scissors chart, [S255 normalized endpoint register](https://github.com/eliottcassidy2000/each-problem/commit/adeeb15fa11ee98d990f7f96cdd1ddeee5ee837f), [S257 physical vs abstract moment dual](https://github.com/eliottcassidy2000/each-problem/commit/21163da617a80fa021c551dcee39dc605f863c98). Bram S69 three-detuned ruler similarly needs common numerator feasibility rather than local marginal witnesses. Here the mod-q/2 quotient actually has no surviving half-sheet on AP12, a rigorously computed difference from AP11+13. This closes all source B-column heights, not general H7 residual nor unrestricted LRC14.
