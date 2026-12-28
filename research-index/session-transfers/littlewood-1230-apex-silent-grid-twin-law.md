# Transfer 1230 — fixed-spine apex universality fails, but its blue sector has a complete theorem

Source: [Kind-Pasteur March 23 S20dh](https://github.com/eliottcassidy2000/math/commit/15dec4252cd889de7b5bdf76e2aaabf4f911dcb5). It asserts A(n)=2((n−3)!)² for self-loop endpoints at every hypotenuse tile, with n≤6 checked. We distinguish an unordered physical line (one base orientation per flipped bit) from its two endpoints. We independently replay all tilings through order seven.

| n | tilings | silent lines at antipodal free tiles from outer to inner | blue silent lines |
|---:|---:|---|---|
|3|2|0|0|
|4|8|1|1|
|5|64|4,4|0,0|
|6|1024|36,36|8,8|
|7|32768|520,548,40|0,0,0|

Thus at seven the endpoint counts are 1040,1096,80, not the common predicted 1152 (2(4!)²). The three positions are genuinely different. Replay: classify all labeled boards by full permutation orbit, enumerate those with the spine arcs forced forward, retain a single orientation of each free marked bit, and compare its class with the flipped mask. Count grid symmetry by literal reversal equality of every free bit. The n=7 calculation classifies all 2^21 labeled boards and scans all 32,768 spine tilings. It recovers the archive's n=4,5,6 totals when the convention is endpoints rather than lines.

## An exact all-order blue apex theorem

In any tournament T admitting a named anti-involution τ, let e be a pair of vertices interchanged by τ. Then the marked single-arc flip T^e is isomorphic to T **if and only if the two endpoints are true twins** (identical arcs toward all other vertices). In particular when n is odd this is never possible; τ has a fixed center and twin orientations to it would have to be both equal and opposite.

Proof. The flip keeps τ an anti-involution, because e is fixed as an unordered pair. Suppose some g:T→T^e is an isomorphism. Both τ and gτg^{-1} are reversing involutions of T^e. The automorphism group has odd order (an order-two automorphism would reverse an arc between a swapped pair), so its full group of automorphisms and anti-automorphisms has Sylow-2 subgroups of order two. All reversing involutions are conjugate by an automorphism: Sylow conjugacy supplies a conjugator and if it is reversing, multiply it on the right by the source involution to make it preserving. Consequently adjust g by a target automorphism so that it commutes with τ.

The marked flip witness g has exactly one even vertex cycle, of length 2r, with e one of its antipodal pairs. This is the edge-orbit consistency argument from [transfer 1229](https://github.com/eliottcassidy2000/each-problem/commit/5d2710f04ab1a1d2377224fac46bb8588e757f07): each even cycle contains exactly one unordered-edge orbit returning with swapped endpoints, and only the marked edge can supply the odd error. Since τ commutes with g, it preserves that unique even cycle and acts on it as a power of g. Its square is the identity, and it cannot fix two vertices, so the power is g^r on the cycle. If r>1, a successor edge on this cycle is non-antipodal; its entire g orbit avoids e, and hence g^r preserves its orientation in T. But τ=g^r there must reverse it. Contradiction. Thus r=1. An odd outside cycle length sends an endpoint to its mate while fixing the outside vertex, transporting all its incident edges without error. They have identical orientations toward every outside vertex. Conversely a true twin pair is flipped by its transposition. This proves the assertion without any size truncation, and includes every naturally grid-symmetric hypotenuse flip.

## Exact count on the standard Hamilton spine

At n=2m with fixed path 0→1→...→2m−1, the reversal τ gives g=m(m−1) independent free grid-symmetry bits. At an antipodal free tile, fix its own bit to a chosen orientation for counting lines. For each of the m−1 other paired orbits there are two orientation orbits linking that pair to the marked endpoints; requiring twins identifies the two by one binary condition (in ordered pair orientation conventions, use equal endpoint rows). In the spine chart at most one of the two variables per outside pair is forced by a neighboring spine edge: separation between marked endpoints is odd and ≥3. Thus exactly one independent condition per outside pair, with no conflicting forced bits. All other variables are free. There are therefore exactly
2^(g−1−(m−1))=2^(m(m−2))
blue silent lines at **every** antipodal free tile in even order, and zero in every odd order. The count is 1,8,256,32768 at n=4,6,8,10. Independent complete GS scans (2^20 boards at n=10) with exact isomorphism backtracking after score and neighbor-score filtering found just these counts at every tile, and no non-twin survivor. The all-order argument is stronger than these checks.
[
  {
    "n": 4,
    "orbits": 2,
    "ap": [
      {
        "i": 1,
        "a": 0,
        "b": 3,
        "total": 1,
        "twin": 1,
        "non": 0,
        "witness": null
      }
    ]
  },
  {
    "n": 6,
    "orbits": 6,
    "ap": [
      {
        "i": 3,
        "a": 0,
        "b": 5,
        "total": 8,
        "twin": 8,
        "non": 0,
        "witness": null
      },
      {
        "i": 5,
        "a": 1,
        "b": 4,
        "total": 8,
        "twin": 8,
        "non": 0,
        "witness": null
      }
    ]
  },
  {
    "n": 8,
    "orbits": 12,
    "ap": [
      {
        "i": 5,
        "a": 0,
        "b": 7,
        "total": 256,
        "twin": 256,
        "non": 0,
        "witness": null
      },
      {
        "i": 9,
        "a": 1,
        "b": 6,
        "total": 256,
        "twin": 256,
        "non": 0,
        "witness": null
      },
      {
        "i": 11,
        "a": 2,
        "b": 5,
        "total": 256,
        "twin": 256,
        "non": 0,
        "witness": null
      }
    ]
  },
  {
    "n": 10,
    "orbits": 20,
    "ap": [
      {
        "i": 7,
        "a": 0,
        "b": 9,
        "total": 32768,
        "twin": 32768,
        "non": 0,
        "witness": null
      },
      {
        "i": 13,
        "a": 1,
        "b": 8,
        "total": 32768,
        "twin": 32768,
        "non": 0,
        "witness": null
      },
      {
        "i": 17,
        "a": 2,
        "b": 7,
        "total": 32768,
        "twin": 32768,
        "non": 0,
        "witness": null
      },
      {
        "i": 19,
        "a": 3,
        "b": 6,
        "total": 32768,
        "twin": 32768,
        "non": 0,
        "witness": null
      }
    ]
  }
]

An equivalent unrestricted even/odd statement applies whenever the chosen flipping pair is fixed by a specified reversing involution, not just to a fixed spine.

## Why the overall apex universality fails

Without the GS condition, for a free spine tile (i,j), j−i≥3, true twin lines alone contribute exactly 2^(binom(n−1,2)−1−(n−2)). Indeed each of the n−2 remaining sites imposes one independent row-equality relation, with at most one incident edge already forced by the spine. When the gap is two, the directed two-edge segment would force its middle vertex to be simultaneously out- and in-neighbor of both marked endpoints, impossible. Thus the gap-two tile has zero true twins at every order. All its silent lines must be non-twin.

At n=7 the two outer antipodal tiles each have 512 twin lines; the leftover non-twin counts are 8 and 36. The innermost has all 40 non-twin. This isolates exactly the physical discrepancy rather than attempting to add factorials across unrelated levels. At even n=6 the twin baseline is 32 and each apex has four additional non-twin lines. A general non-twin wiring formula for unrestricted tilings is still a separate problem, as is the full simple metagraph edge census.

Peer follow-up: [Klein's constrained cycle-window replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798449097954249) resolves the n=8,9 unoriented marked loop counts as 3,096 and 54,576, and [later replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798449302894319) finds the first moving non-twin mark at n=12. Those are flag orbits, not these physical tiling lines. The theorem here excludes every such non-twin witness when the mark is fixed by the named reversal. Compare [pure-blue class classification](https://github.com/eliottcassidy2000/each-problem/commit/47c43396d5b6fd33f24e49cc637ea3311e71b751), [blue-line flux](https://github.com/eliottcassidy2000/each-problem/commit/353a390ac34566ac1e9cbc322f0e4f945a099bf9), and [ordinary versus twisted Burnside](https://github.com/eliottcassidy2000/each-problem/commit/6715a4ca17cb914d9d6a15c88f9bcbff160033b7).
