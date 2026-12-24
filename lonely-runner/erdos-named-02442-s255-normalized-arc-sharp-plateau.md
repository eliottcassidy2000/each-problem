# S255: exact normalized arc plateau and positive measure for seven-outsider tail

Source [S255 refutation and normalized repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-conj71-refutation-normalized-arc-repair-codex-s255.md). Work on the same divisor-loaded family, not a new claim about the external paper. We also upgrade our critical seven finite cutoff to a normalized arc/measure certificate on the actual eight roots.

## Fixed core exact plateau
Let P={1,...,11,13}. The actual strict safe set G on (0,1/2), at threshold 1/14, has exactly two components
 (15/182,13/154), (29/70,41/98).
Their lengths are 2/1001 and 1/245, sum M=213/35035. Verify by merging the intervals [(14j−1)/(14v),(14j+1)/(14v)] clipped to (0,1/2) for each v∈P, j=0..floor(v/2). The common endpoint denominator is D=70070; endpoint numerators (5775,5915), (29029,29315).

For any integer N>0 the strict safe set of P∪{N} is obtained by intersecting G with ((14j+1)/(14N),(14j+13)/(14N)) over j∈Z. For the maximal width L(N), after scaling by N the exact candidate lengths for (a/D,b/D) are
 max(0,min(14Nb,D(14j+13))−max(14Na,D(14j+1)))/(14D).
Each full strip costs normalized length 6/7. Its multiplicity for this component is exactly
 max(0, floor(Nb/D−13/14)−ceil(Na/D−1/14)+1).
When the component contains a full strip, all remaining positive pieces are the two clipped end strips, determined solely by N mod D. Therefore the complete normalized length distribution has a fixed finite boundary register plus an affine-periodic full-strip multiplicity.

The longest component of G has length1/245, so for N≥455 its scaled length ≥13/7, enough to contain a full strip at every phase. The 455 direct exact length checks sharpen the universal plateau to **N≥443**, last failure N=442. On the covering 14-multiple lane the plateau begins at **N=420**, last failure N=406. The minimum normalized width over all positive multiples of14 is **2/35**, uniquely at N=14. The only positive N with no strict component are N=12 and N=24; these are AP and GW tight candidates of this one-hole family. The other N all have an actual witness (if N is already in P this is just the smaller set).

This is an exact normalized floor for this source family, not for all residual rows. In particular for N_B=84·lcm(1..B), B≥6, the largest raw component is exactly 6/(7N_B), while the normalized length is exactly6/7. From B≥13, D divides N_B, so EVERY component is full: exactly N_B M components on the half-circle and total strict safe measure **1278/245245**, independent of B. No denominator≤B can witness even though safe measure stays constant. The clipped boundary register below gives exact measures before alignment.

```json
{
  "cutoffs": {
    "lastBad": 442,
    "lastBad14": 406,
    "zero": [
      12,
      24
    ],
    "min14": "2/35"
  },
  "loaded": [
    {
      "B": 6,
      "N": 5040,
      "res": 5040,
      "full": 29,
      "ct": 32,
      "partials": [
        [
          99,
          182
        ],
        [
          59,
          154
        ],
        [
          1,
          2
        ]
      ],
      "measure": [
        52621,
        10090080
      ]
    },
    {
      "B": 7,
      "N": 35280,
      "res": 35280,
      "full": 214,
      "ct": 216,
      "partials": [
        [
          43,
          182
        ],
        [
          17,
          154
        ]
      ],
      "measure": [
        183959,
        35315280
      ]
    },
    {
      "B": 8,
      "N": 70560,
      "res": 490,
      "full": 428,
      "ct": 430,
      "partials": [
        [
          99,
          182
        ],
        [
          45,
          154
        ]
      ],
      "measure": [
        122687,
        23543520
      ]
    },
    {
      "B": 9,
      "N": 211680,
      "res": 1470,
      "full": 1286,
      "ct": 1288,
      "partials": [
        [
          141,
          182
        ],
        [
          3,
          154
        ]
      ],
      "measure": [
        122687,
        23543520
      ]
    },
    {
      "B": 10,
      "N": 211680,
      "res": 1470,
      "full": 1286,
      "ct": 1288,
      "partials": [
        [
          141,
          182
        ],
        [
          3,
          154
        ]
      ],
      "measure": [
        122687,
        23543520
      ]
    },
    {
      "B": 11,
      "N": 2328480,
      "res": 16170,
      "full": 14156,
      "ct": 14157,
      "partials": [
        [
          43,
          182
        ]
      ],
      "measure": [
        2208379,
        423783360
      ]
    },
    {
      "B": 12,
      "N": 2328480,
      "res": 16170,
      "full": 14156,
      "ct": 14157,
      "partials": [
        [
          43,
          182
        ]
      ],
      "measure": [
        2208379,
        423783360
      ]
    },
    {
      "B": 13,
      "N": 30270240,
      "res": 0,
      "full": 184032,
      "ct": 184032,
      "partials": [],
      "measure": [
        1278,
        245245
      ]
    }
  ]
}
```
All calculations can be replayed without enumerating huge N: use the full-strip count formula and the at-most-two end intervals obtained at j=floor(Na/D), floor(Nb/D), plus their adjacent j. For N=1..455 use the displayed intersection numerator, looping j from floor(Na/D)−1 to floor(Nb/D)+1.

## Upgrade critical-seven exclusion to uniform nonzero normalized width

Use [S253 movable-anchor pair-star proof](https://github.com/eliottcassidy2000/each-problem/commit/785e87ce28f26bef333697b54bacd47f3384a78d), ALL eight actual G decks. Let x=max outsider, V=min outsider, y another, g=#components≤24, M=|G|>1/6. S253 shows each pair overlap is at least m−c/V in one of its three address lanes and g/(7V) is the star charge. For the low q lane every m≥1/2600 (smallest exact integral 35444681395200/91221504108134400>1/2600). For the high q lane m=(23/2940)M>1/2600, for p=0 m=(1−6/120)M/49>1/2600. The strict cutoff calculations give (c+g/7)/m<24266 for every address and every core. Therefore each of the six star terms exceeds
 |G∩D_x∩D_y|−g/(7V) ≥ (1/2600)(1−24266/V)
 for V≥24266.

For every t, *including uncovered points*, Σ_{y≠x}1_{D_x∩D_y} ≤ max(k(t)−1,0), k=#danger memberships. Integrating, |G_safe|=M−Σ_v|G∩D_v|+∫ max(k−1,0). The same primitive oscillation subtracts at most6g/(7V). Hence the true strict safe measure is at least
 6/2600·(1−24266/V).
In particular V≥48532 gives measure ≥3/2600. On (0,1/2), each danger set has at most floor(v/2)+1 intervals; subtracting their union from G leaves at most g+Σ_v(floor(v/2)+1)≤31+7x/2 components. Therefore the largest raw safe arc L obeys
 x L ≥ (3/2600)/(7/2+31/48532)>1/3100.
This is a literal all-height normalized arc floor and uniform positive mass on the eight critical tails, even without top-balanced hypotheses. It does not close the finite-small-first-speed menus or the global HYP-3088 normalization theorem. The simple pointwise star inequality remains valid outside the cover assumption, which is what makes the measure transfer legitimate.

Three roots: S255's divisor-loading refutation, [S47 translated AP witness clocks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md) (raw finite denominators are not margins), [S250 actual common Farey interval](https://github.com/eliottcassidy2000/each-problem/commit/17013b38042f82e0e33c1666c05f8deafa3c8a4d) (keep literal endpoints). Peer Bram's mac-mini S66 affine ruler explicitly separates lattice phase from Haar measure: our period D gives a precise endpoint register and when its corrections vanish. The critical-tail star inequality is the other route, requiring no phase independence.

LRC14 remains open.
