# S331: exact extremal loss for a nearly complete crossing-port bank

Archive index 5389. Source: [matching sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/MATCHING_SECTIONS.md). At the first visible layer r=d+1 the exterior has d out-ports and d in-ports, and the top coefficient is d! permanent(M), where M records the directed O→I crossing edges. The following prices missing ports exactly, not just the matching-number cutoff or maximum coefficient.

## Sharp fixed-omission theorem

Let M be a d×d binary matrix with h zero cells, 0<=h<=d−1, d>=2. Then

d!−h(d−1)! <= per(M) <= sum_(j=0)^h (−1)^j binom(h,j)(d−j)!.

For h>=2 the lower equality holds exactly when all the zero cells lie in a single row or column; the upper equality holds exactly when the zero cells form a nonattacking rook matching. For h=0,1 all arrangements tie. Thus for h>=2 the extremizer multiplicities among literal labelled matrices are 2d binom(d,h) and binom(d,h)^2 h!, respectively.

Lower bound: a uniform permutation touches a specified missing cell with probability 1/d. Union bound gives the inequality. Equality means no two missing events can co-occur, i.e. every two missing cells share a row or column. Such a pairwise-incident edge set in the row-column bipartite graph is a star. A missing star of h cells attains equality.

Upper bound: suppose row i has two or more missing cells, including (i,c),(i,e). Since h<d some row k is entirely allowed. Transfer (i,c) to (k,c). Condition on the assignment of all other rows. If c is not in the two unused columns, nothing changes. Otherwise let the other column be u. Before, the only possible assignment is i→u,k→c, which works exactly when u was allowed at row i. After, i→c,k→u always works, and i→u,k→c is forbidden. Thus the total permanent cannot decrease. It strictly increases: choose unused columns c,e; the remaining (d−2)×(d−2) submatrix has at most h−2<d−2 missing cells, so admits a permutation by the lower bound (for h>=2 necessarily d>=3). This assignment contributes 0 before and 1 after. Repeat until missing rows are all distinct, then transpose and do the same for columns (preserving distinct rows). The final missing rook matching gives the claimed upper value by inclusion-exclusion over its h disjoint cells. This proves uniqueness of the equality types as well.

All these extremizers can be realized by strong uniform contexts: since h<d the lower bound is positive, relabel a permitted perfect matching to the diagonal, and each diagonal edge lies in a directed triangle T→o_i→i_i→T. Thus the quotient is strong regardless of the within-shore orientations. The actual top-slot coefficient has the same inequalities multiplied by d!.

## Counting the missing register from the absolute read

The full rook identity for arbitrary omitted cell sets is
per(M)=sum_j (−1)^j R_j(d−j)!,
where R_j counts j mutually nonattacking missing cells. In particular the first two corrections are h(d−1)! and R_2(d−2)!: avoiding two named omitted ports is the exact joint term, not the product of two independent marginal counts.

When binom(h+1,2)<d−1, the possible permanent interval at h omissions is strictly above every value with >=h+1 omissions. Indeed delete all but h+1 missing marks for an upper bound, then the first two inclusion-exclusion corrections give at most d!−(h+1)(d−1)!+binom(h+1,2)(d−2)!, strictly below the h-star minimum. Consequently at the top of the scale, for all h satisfying this displayed strict inequality, the numerical top coefficient actually determines how many port cells are missing (though not their positions). The first possible loss from d! is exactly (d−1)! at h=1. At two holes the difference between same-shore collision and disjoint holes is exactly (d−2)!; multiply by d! for the physical response difference. These are genuine integer grade gaps at the opening slot, not statements about all lower response coefficients.

## Replay

{
  "checks": 459728,
  "rows": [
    {
      "d": 2,
      "h": 0,
      "low": 2,
      "high": 2,
      "lc": 1,
      "hc": 1
    },
    {
      "d": 2,
      "h": 1,
      "low": 1,
      "high": 1,
      "lc": 4,
      "hc": 4
    },
    {
      "d": 3,
      "h": 0,
      "low": 6,
      "high": 6,
      "lc": 1,
      "hc": 1
    },
    {
      "d": 3,
      "h": 1,
      "low": 4,
      "high": 4,
      "lc": 9,
      "hc": 9
    },
    {
      "d": 3,
      "h": 2,
      "low": 2,
      "high": 3,
      "lc": 18,
      "hc": 18
    },
    {
      "d": 4,
      "h": 0,
      "low": 24,
      "high": 24,
      "lc": 1,
      "hc": 1
    },
    {
      "d": 4,
      "h": 1,
      "low": 18,
      "high": 18,
      "lc": 16,
      "hc": 16
    },
    {
      "d": 4,
      "h": 2,
      "low": 12,
      "high": 14,
      "lc": 48,
      "hc": 72
    },
    {
      "d": 4,
      "h": 3,
      "low": 6,
      "high": 11,
      "lc": 32,
      "hc": 96
    },
    {
      "d": 5,
      "h": 0,
      "low": 120,
      "high": 120,
      "lc": 1,
      "hc": 1
    },
    {
      "d": 5,
      "h": 1,
      "low": 96,
      "high": 96,
      "lc": 25,
      "hc": 25
    },
    {
      "d": 5,
      "h": 2,
      "low": 72,
      "high": 78,
      "lc": 100,
      "hc": 200
    },
    {
      "d": 5,
      "h": 3,
      "low": 48,
      "high": 64,
      "lc": 100,
      "hc": 600
    },
    {
      "d": 5,
      "h": 4,
      "low": 24,
      "high": 53,
      "lc": 50,
      "hc": 600
    },
    {
      "d": 6,
      "h": 0,
      "low": 720,
      "high": 720,
      "lc": 1,
      "hc": 1
    },
    {
      "d": 6,
      "h": 1,
      "low": 600,
      "high": 600,
      "lc": 36,
      "hc": 36
    },
    {
      "d": 6,
      "h": 2,
      "low": 480,
      "high": 504,
      "lc": 180,
      "hc": 450
    },
    {
      "d": 6,
      "h": 3,
      "low": 360,
      "high": 426,
      "lc": 240,
      "hc": 2400
    },
    {
      "d": 6,
      "h": 4,
      "low": 240,
      "high": 362,
      "lc": 180,
      "hc": 5400
    },
    {
      "d": 6,
      "h": 5,
      "low": 120,
      "high": 309,
      "lc": 72,
      "hc": 4320
    }
  ]
}

All 459,728 missing masks through d=6 with 0<=h<d enumerated. Compute the permanent independently by subset DP on choices of columns, compare both extrema and their literal counts. The proof gives the all-dimension results independent of this census.

Three roots: [physical signed slot lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/PHYSICAL_LATTICE.md), [rooted split rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/ROOTED_SPLIT_RIGIDITY.md), [square-switch surfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md). The user's [mixed-apex port matching](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) has a genuinely different residual matching count; this theorem transfers the exact missing-cell geometry to the opening path-cover coefficient, not that particular quadratic trace constant. No arbitrary-target coverage, Moore nonexistence or definitive full tournament reconstruction follows.
