# Exact exponential grid growth for the three-strip ladder

The [two-frame growth theorem](https://github.com/eliottcassidy2000/math/blob/7bff76e22f904f9f4821df491ee2c2721367ab30/research/ramanujan-mondrian-two-frame-grid-exact-exponential-growth.md) gives log D_k=(1+log 2)k+o(k) for the one- and two-strip constructions. The constant is the same for the [transposed three-strip ladder](https://github.com/eliottcassidy2000/math/blob/c11300ae133bc1e5d2b514e1c48814525500190a/research/mondrian-infinite-three-tile-closure-ladder.md), whenever a fixed rational seed gives the collision-free recurrence. Here D_k is the primitive integer side of this specific layout.

A scale clears every coordinate iff it clears every tile width and height: necessity is by subtraction; sufficiency follows by drawing a generic horizontal or vertical line through a tile and summing complete preceding widths or heights from the boundary. Thus translations need not be included separately.

At a stage j, the new tiles have dimensions
```
(w,h) = (1,1/j), ((j−2)/(j−1),(j−1)/((j−2)j)), (1/(j−1),(j−1)/j).
```
In two subsequent frames from m to m+6 the width multiplier is
`m(m+2)(m+4)/[(m+1)(m+3)(m+5)]`, and the height multiplier is
`(m+1)(m+3)(m+5)/[(m+2)(m+4)(m+6)]`.
If one final frame remains, transpose and multiply old width by
`m(m+2)/[(m+1)(m+3)]` and old height by `(m+1)/(m+2)`. Each continuation extends the same step-two numerator and denominator sequences, even if the final axis changes.

For a tile born at j, prepend the factors of its birth dimensions in the displayed list. Every numerator and denominator is still a step-two progression, with denominator length at most one greater. For example the short height begins with numerator j−1 and denominators j−2,j, then appends numerator j+1 and denominator j+2. The short width begins with numerator j−2 and denominator j−1. The same description holds for the transport factors of seed dimensions, up to their fixed seed denominators. For each odd p^a, the denominator progression can contain at most one more multiple of p^a than the numerator progression: for lengths N and at most N+1 this follows from floor(N/p^a) and ceil((N+1)/p^a). Consequently the entire odd denominator divides the odd part of lcm(1,...,k) times a fixed seed constant. At two the denominator factors are distinct and at most k, so the dyadic cost is at most v₂(k!)+O(1).

For the lower bound, let p be an odd prime above the seed size and at most k. Its last multiple q≤k lies at one of j−2,j−1,j for a unique frame birth j≤k. If q=j−2, mark the short height; if q=j−1, mark the tall width; if q=j, mark the bottom height. That dimension starts with a denominator divisible by p and numerator prime to p. All later multiplier factors on its axis exceed q: in the only case q=j, the inherited height meets the factor (j+1)/(j+2) at the next step, not a factor involving j. There is no further multiple of p up through k, so that p survives. The odd part therefore has logarithm at least ∑_{p≤k} log p−O(1), while the lcm upper bound has logarithm ψ(k)+O(1). The prime number theorem makes both k+o(k). Finally the transported width or height of any seed tile along the parity with even denominators contributes k−O(log k) dyadic places; the products contain all even denominators after the fixed starting segment up to k or k−1, and no even numerator. Combining these estimates proves the common constant 1+log 2.

This uses the named birth dimensions, not the area ledger alone: the odd prime witness is allowed to come from a different tile for each prime. The result does not lower-bound the minimum grid size over all perfect Mondrian squares.
