# S61: repair the shared-x midpoint integration, preserve the coherent partition maximizer

Transfer codex:2026-06-20:S61. Actual [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52914) and [source script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_single_block_extremality_margin_codex_s61.py) read. Its source function p0_decorr evaluates the product/union distribution of several blocks at each slow-cell midpoint, then multiplies by the cell length. This is not in general exact: each block's interval probabilities are affine, but their products need not be! The main conclusion fortunately survives an independent exact polynomial integration.

## Exact result and correction
In the source's anchored-0, coherent consecutive independent-shift blocks with ONE shared slow coordinate, for every partition of m=7,...,11 the product must be integrated exactly. The original single block is still uniquely best, and [m-1,1] still the unique runner-up, with exactly the old values. The singleton probability is constant and hence both of those particular integrals are legitimately midpoint-exact. General partitions are NOT midpoint-exact. For instance m=7, partition [4,3]: the original midpoint integration on the actual source's wall grid gives 461/6174, whereas its correct limit is 103/1323. These are not equal; no false claim of the entire archived table being exact.

Recomputed all 165 partitions using integer-affine distributions and exact coefficient integration. The top four per m (ordered descending) are:
```
[
  {
    "m": 7,
    "cells": 84,
    "parts": 15,
    "top": [
      {
        "part": [
          7
        ],
        "value": "283/1470"
      },
      {
        "part": [
          6,
          1
        ],
        "value": "29/343"
      },
      {
        "part": [
          4,
          3
        ],
        "value": "103/1323"
      },
      {
        "part": [
          5,
          2
        ],
        "value": "10523/148176"
      }
    ]
  },
  {
    "m": 8,
    "cells": 126,
    "parts": 22,
    "top": [
      {
        "part": [
          8
        ],
        "value": "629/2058"
      },
      {
        "part": [
          7,
          1
        ],
        "value": "799/3430"
      },
      {
        "part": [
          4,
          4
        ],
        "value": "1511/9261"
      },
      {
        "part": [
          5,
          3
        ],
        "value": "3833/24696"
      }
    ]
  },
  {
    "m": 9,
    "cells": 154,
    "parts": 30,
    "top": [
      {
        "part": [
          9
        ],
        "value": "16969/41160"
      },
      {
        "part": [
          8,
          1
        ],
        "value": "4955/14406"
      },
      {
        "part": [
          7,
          2
        ],
        "value": "271751/926100"
      },
      {
        "part": [
          7,
          1,
          1
        ],
        "value": "19993/72030"
      }
    ]
  },
  {
    "m": 10,
    "cells": 196,
    "parts": 42,
    "top": [
      {
        "part": [
          10
        ],
        "value": "30551/61740"
      },
      {
        "part": [
          9,
          1
        ],
        "value": "128351/288120"
      },
      {
        "part": [
          8,
          2
        ],
        "value": "9006023/22689450"
      },
      {
        "part": [
          8,
          1,
          1
        ],
        "value": "193969/504210"
      }
    ]
  },
  {
    "m": 11,
    "cells": 224,
    "parts": 56,
    "top": [
      {
        "part": [
          11
        ],
        "value": "71111/123480"
      },
      {
        "part": [
          10,
          1
        ],
        "value": "226271/432180"
      },
      {
        "part": [
          9,
          2
        ],
        "value": "44457811/90757800"
      },
      {
        "part": [
          9,
          1,
          1
        ],
        "value": "27683/57624"
      }
    ]
  }
]
```
So the archived best values and closest-split gap are now rigorously confirmed on this finite coherent partition quotient, after repairing its numerical method. Not arbitrary shape extremality, and not general physical multi-carrier decorrelation.

## Exact polynomial compiler
Let H=7*lcm(1,...,m-1), use the common slow walls j/(7a) for a=1,...,m-1, and write x=(l+(r-l)t)/H, t∈[0,1] on a cell with integer endpoints l,r. For a block of size b, let M_b(S,t) be the phase fraction where every inner sector in S is missed. The moving walls y+jx=s/7 mod1 never cross inside a slow cell; their order and each interval's sector hit mask are constant. All interval lengths affine, so each M_b(S,t) affine. Conditional shifts across distinct blocks are independent, and the missing event for the union is their intersection. Thus the instantaneous coverage probability is exactly
```
sum_(S subset {1,...,6}) (-1)^|S| product_(b in partition) M_b(S,t).
```
It has degree at most the number of parts, not necessarily degree one. Integrate each monomial t^j as 1/(j+1).

For exact independent replay use Q=3H and evaluate at the two interior slow points t=1/3,2/3, whose x numerators on Q-grid are 2l+r and l+2r. At either point all phase boundaries are jQ/7-a*x_num modulo Q for 0<=a<b. Sort them with 0,Q and read midpoint hit masks. Accumulate integer numerator histograms of the six-bit MISS mask on the Q-grid. Apply upper zeta transform (for each bit, add its present bucket into the absent bucket) to obtain M_b(S) numerators. If its two reads are U,V then the affine numerator is (2U−V)+3(V−U)t. Multiply these integer linear polynomials for each subset S, sum with the inclusion-exclusion sign, integrate divide by j+1 and Q^r (where r is the number of parts), and weight by (slow interval length)/H. All polynomial arithmetic used BigInt; the physical interval coordinates fit exact integers. There is no approximation or numerical quadrature in this computation.

## Distinct source comparisons
The earlier [S58 missing-set transfer](https://github.com/eliottcassidy2000/each-problem/commit/625b2033072618c69b2fa50ece19c47d6f774898) keeps the conditional mask before mixing. [S55 private-wall integration](https://github.com/eliottcassidy2000/each-problem/commit/4d5161c21142234cc5e9e56cfb66a5368ed8b05f) integrates a single affine strip, which explains why that midpoint read was legitimate there but not a product of independent conditional strips. [Littlewood's two-track affine shear](https://github.com/eliottcassidy2000/each-problem/blob/7de5da5dfd5419222dbdeab51f582434a404c586/lonely-runner/transfer-2389/README.md) similarly retains the literal slow coordinate. This is a correction and recovery of a finite central extremality claim, not an extrapolation in m.
