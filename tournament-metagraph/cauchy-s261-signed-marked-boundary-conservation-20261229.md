# S261 transfer 1278: signed marked-boundary conservation

Source [S261](https://github.com/eliottcassidy2000/math/commit/73d59f6a5767fd6f9bb04258605bed586f1556f0), [Royle et al.](https://doi.org/10.1007/s10801-022-01197-0), and our preceding [orbital Walsh ladder](https://github.com/eliottcassidy2000/each-problem/commit/f1d9e61ad347de682e11c72816605e45f96485b4). The archived heuristic 'boundary energy becomes self-energy' has a literal signed interpretation, but not an identity equating ordinary unordered edge counts.

Fix one unordered pair e={1,2}, H=S_2 x S_{n−2}. A marked graph is relatively even if its edge orientation character is trivial on its H-stabilizer. This differs from global evenness because the mark can break a negative automorphism. Define A_n(z) as the generating polynomial of relatively even H-orbits of edge subsets that omit e, counting number of present edges. B_n(z) counts relatively even H-orbits containing e, but weights by number of OTHER present edges. Put P_n(z)=A_n(z)−B_n(z).

## The exact conservation

The real vector space of tournament functions invariant under H is identical to the space of real functions on tournament classes with a marked unordered pair. The operator R that reverses that pair is an involution permuting these rooted classes. Its trace equals the number of fixed classes, i.e. physical marked loop orbits. By the signed Walsh basis, each relatively even graph orbit gives one eigenvector of R, with eigenvalue +1 if e absent and −1 if present. Thus

P_n(1) = number of physical tournament loop orbits.

This is the correct conservation law. In a marked graph toggle pair (F,F+e), the H-stabilizers coincide. Let α be its orientation character for F, β the sign of the action on the two marked endpoints. The characters for the two sides are α and αβ. When β is trivial both or neither are relatively even, so they cancel. When β is nontrivial, exactly the pairs with trivial α contribute +1 and those with α=β contribute −1. If α is neither, they contribute zero. Thus P_n(z) is literally a *signed relative-even/odd boundary* counted at the off-pair edge level. All signs and cancellations are forced by the marked action, not an analogy.

## Polynomial calculation

For a permutation g in H, let c run through its unordered-pair cycles excluding e; l_c is the cycle length, s_c the product of edge reversal signs on the cycle. Signed trace of g on the off-pair graph character space, graded by support size, is prod_c(1+s_c z^(l_c)). The invariant dimension projector is the group average. On the present-e side the extra factor β(g) gives

P_n(z) = 1/(n−2)! sum_{π in S_{n−2}} prod_c (1+s_c z^(l_c)), g=(1 2)π.

At z=1 this simplifies. If π has even order, some internal unordered-pair orbit reverses (take opposite sites in an even vertex cycle), so a factor vanishes. If π has odd order all cycles off e have s_c=+1. The cross-edge cycles then correspond bijectively to vertex cycles of π (each has length twice the corresponding odd cycle length), and internal pairs are the ordinary pair cycles of π. Hence

P_n(1)=1/(n−2)! sum_{π odd order} 2^(c_V(π)+c_E(π)).

This is the Burnside formula for tournaments on n−1 vertices with one marked vertex: the marked vertex's incident arcs supply c_V independent bits. It also has the physical construction by expanding one vertex into twins, with either direction between them defining the same marked-pair orbit. The trace derivation does not assume the construction exhaustive; the matching count proves it.

There is no general nonnegative edge-graded refinement of this cancellation: P_5(z) has coefficients −1 at degrees 5 and 7, even though P_5(1)=12. Thus one cannot read the marked loop classes as a positive count at every off-pair graph rank. This obstruction concerns this specific signed graded correspondence, not all conceivable bijections.

Exact signed cycle-index calculations (coefficient arrays start at degree zero) for n=2..8:
[
  {
    "n": 2,
    "P": [
      1
    ],
    "sum": 1
  },
  {
    "n": 3,
    "P": [
      1,
      0,
      1
    ],
    "sum": 2
  },
  {
    "n": 4,
    "P": [
      1,
      0,
      2,
      0,
      1,
      0
    ],
    "sum": 4
  },
  {
    "n": 5,
    "P": [
      1,
      0,
      3,
      0,
      5,
      -1,
      4,
      -1,
      1,
      0
    ],
    "sum": 12
  },
  {
    "n": 6,
    "P": [
      1,
      0,
      3,
      1,
      9,
      2,
      12,
      2,
      11,
      2,
      3,
      1,
      1,
      0,
      0
    ],
    "sum": 48
  },
  {
    "n": 7,
    "P": [
      1,
      0,
      3,
      1,
      13,
      4,
      35,
      7,
      63,
      9,
      72,
      5,
      54,
      -2,
      27,
      -3,
      7,
      -1,
      1,
      0,
      0
    ],
    "sum": 296
  },
  {
    "n": 8,
    "P": [
      1,
      0,
      3,
      1,
      14,
      9,
      54,
      40,
      151,
      116,
      306,
      225,
      434,
      295,
      428,
      261,
      294,
      153,
      136,
      59,
      37,
      15,
      5,
      2,
      1,
      0,
      0,
      0
    ],
    "sum": 3040
  }
]

Algorithm: enumerate π; construct g=(1 2)π on pair sites other than e, find cycles, compute product of their endpoint-reversal signs and multiply factors; sum and divide by (n−2)!.

The three archive lenses are [dihedral sign modes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1385-from-kind-pasteur-2026-06-28-kps-s31av-14d7-heptagon.md), [Syracuse harmonic rather than raw layer mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3130-from-opus-2026-09-29-opus-s19-collatz-poset-dag-202.md), and [resolvent factorization at marked seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2553-from-boxeph-2026-07-19-boxeph-s142-the-lifting-progr.md). These inspire the sign projector, weighted quotient and explicit factorization respectively, not an import of the archives' broader conjectures. The peer [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) similarly separates named physical data from aggregate counts.

The natural-bijection question, the unmarked boundary count asymptotics, and other open conjectures are not resolved.
