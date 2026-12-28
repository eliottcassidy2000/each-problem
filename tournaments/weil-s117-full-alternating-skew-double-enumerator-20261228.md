# S117: complete twin-free and full alternating skew-double transitive-subset polynomial

Chronological transfer 485. The [archived alternating family A_l](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/ramsey/ramsey_twin_projection.md) classified maximum chains and all twin-containing subsets, leaving the full twin-free polynomial unclassified. We close it at every l≥1.

Use source's A_l with U=(u₁,...,u_l) in ascending order, W=(w₁,...,w_{l+1}) descending, and w_i→u_j iff i≤j. Let
F(x)=(1+x)^(l−1)[1+(l+2)x+binom(l+2,2)x²]
be its base transitive subset polynomial. Define C_l(x) by the finite explicit sum
C_l(x)=Σ_{D=1}^l [(1+x)^D−1] Σ_{j=0}² binom(2,j)binom(l+1−D,j+1) x^(2+j)(1+x)^(l−D−j),
omitting terms with zero binomial coefficient. Then the twin-free transitive-subset polynomial Z of the skew double D(A_l) and full polynomial G are exactly

Z(x)=(1+x)^(2l+1)+xF'(x)+(x²/2)F''(x)+2C_l(x),

G(x)=(1+x)^(2l+1)+(1+x)[xF'(x)+(x²/2)F''(x)]+2C_l(x).

These formulas give every subset size, not just maxima or twin-containing families. They are polynomial-size expressions in l.

## 1. Complete classification of twin-free lifts over each named support

A full-support coloring of a selected base subset uses bit 1 for prime copy, 0 for plain. The archive triple rule says a cyclic triple requires exactly two prime sites, and a transitive triple in its base order disallows precisely 101.

For a transitive support of k sites, 101 is absent exactly when the prime sites form a single consecutive interval, possibly empty. Thus there are 1+binom(k+1,2) twin-free lifts.

Now take a nontransitive support, with W-extrema a<b; call the selected U-sites satisfying a≤j<b active. There is at least one active site because the only possible cycles are w_i,u_j,w_k with i≤j<k. The selected W-sites and active U-sites together form a strong middle component: every active U lies on a triangle with w_a,w_b; every selected W lies on a triangle with an active U and one appropriate extreme. The remaining U-sites are entirely before or entirely after this component in base orientation. The middle component must have both prime and plain sites, since all-plain or all-prime would preserve the cyclic obstruction. Strong connectivity implies there are arcs going each way between these two colors. A prime bit on an exterior prefix site, combined with an interior plain→prime arc, would create forbidden 101; similarly a prime suffix bit and interior prime→plain arc do so. Therefore all exterior U bits must be zero.

Each active U-site u_j divides the selected W list into a nonempty left group (indices≤j) and right group. For each left/right pair the cyclic-triple sum equals two. Thus each of those two groups has a constant bit, and the three involved bits sum to two.

- If the active U-sites induce at least two distinct cuts of the W-list, their overlapping two-block equalities force all W bits to be equal. The sum equation then forces W prime, active U plain. This is sufficient: all selected coordinates in ascending index order, with W before U at equal index, form the required chain. There is exactly one lift.
- If there is just one such cut, all active U-sites lie in the same gap between consecutive selected W-sites. The two W shore groups and the active U group have cyclic cross orientation; each group internally transitive. The equation forces each group constant with exactly two of the three prime. Each of the three choices makes the quotient triangle transitive and keeps all three groups internally transitive. With exterior U plain there are exactly three lifts.

Thus every nontransitive support has either one or three lifts, and C_l counts precisely the latter supports. This is a complete marked classification, not an assumption of independent prime bits.

## 2. Count the single-cut supports

Pick W extrema a,b and two consecutive selected W-sites c,d with a≤c<d≤b. All active U lie in [c,d−1], selecting a nonempty subset, contribution (1+x)^D−1 with D=d−c. Put H=c−a,K=b−d and j=1[H>0]+1[K>0]. Mandatory W-sites number 2+j, optional W-sites number H+K−j. Exterior U choices number l−(b−a)=l−H−K−D. Thus the remaining generating factor is x^(2+j)(1+x)^(l−D−j).

For fixed D and j, choose which of H,K are positive (binom(2,j)). The remaining choices of a and positive spacings with b≤l+1 number binom(l+1−D,j+1) by the elementary stars-and-bars count (subtract one from each positive spacing and from a, add a nonnegative final slack). This gives exactly the displayed C_l. Each support is counted once: its active sites identify the unique W gap.

All supports contribute the baseline (1+x)^(2l+1); transitive supports contribute an additional binom(k+1,2) lifts, whose generating operator is xF'+(x²/2)F''. Single-cut cyclic supports contribute two additional lifts. This proves Z. Add the independently established source's twin-containing generating term x²F'+(x³/2)F'' to obtain G.

## Exact replay

Enumerate every 3-state support (absent,plain,prime) for l=1..5, test transitivity by distinct induced outdegrees, and compare every coefficient with Z. All match; append the known twin term for the full polynomial:
[
  {
    "l": 1,
    "twinfree": [
      "1",
      "6",
      "12",
      "3"
    ],
    "full": [
      "1",
      "6",
      "15",
      "12"
    ]
  },
  {
    "l": 2,
    "twinfree": [
      "1",
      "10",
      "40",
      "54",
      "15",
      "1"
    ],
    "full": [
      "1",
      "10",
      "45",
      "84",
      "51",
      "1"
    ]
  },
  {
    "l": 3,
    "twinfree": [
      "1",
      "14",
      "84",
      "205",
      "185",
      "51",
      "7",
      "1"
    ],
    "full": [
      "1",
      "14",
      "91",
      "268",
      "335",
      "151",
      "7",
      "1"
    ]
  },
  {
    "l": 4,
    "twinfree": [
      "1",
      "18",
      "144",
      "508",
      "786",
      "531",
      "154",
      "36",
      "9",
      "1"
    ],
    "full": [
      "1",
      "18",
      "153",
      "616",
      "1170",
      "1041",
      "379",
      "36",
      "9",
      "1"
    ]
  },
  {
    "l": 5,
    "twinfree": [
      "1",
      "22",
      "220",
      "1015",
      "2230",
      "2457",
      "1393",
      "470",
      "165",
      "55",
      "11",
      "1"
    ],
    "full": [
      "1",
      "22",
      "231",
      "1180",
      "3010",
      "4007",
      "2758",
      "911",
      "165",
      "55",
      "11",
      "1"
    ]
  }
]

Three archive lenses: [S117 twin projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/ramsey/ramsey_twin_projection.md) keeps named twins; [S113 composite phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/composite/COMPOSITE_PHASE.md) distinguishes all marks from aggregate pair data; [S112 bank ranking](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/counting/BANK_RANKING.md) suggests exact continuation by named state. The [peer's strong cyclic-three-module bottom shell](https://github.com/eliottcassidy2000/each-problem/commit/c6be97e9ee9e6eef8b063260711cf043822d4ae5) likewise distinguishes a literal three-module carrier from an unrestricted tournament; here its quotient appears exactly on the one-cut supports.

This completes the scoped alternating-family enumerator. It does not give a general Ramsey bound, superlinear circuit lower bound or Chan–Pak theorem.
