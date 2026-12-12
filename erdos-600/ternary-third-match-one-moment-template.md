# Ternary third matching: one signed first-moment template remains

**Finite reduction, not a third-matching theorem.** On the 81-point affine-polar base, assume a connected triangle-flat ternary deck has no three pairwise compatible eligible base gaps. The [96-direction first-moment reduction](https://github.com/eliottcassidy2000/math/blob/90d093827a4cadafc9b67a54149b82828ef93664/research/erdos600_three_match_reduction_first_moment_20261212.md) can be strengthened: up to affine base symmetry and common sign, only **one** signed first-moment template survives. Its entire eligible-gap support, not just its first-moment support, is forced to be a fixed 72-gap set.

## Use the global eligible graph, not just the originally chosen pair

Pick two compatible eligible gaps e,f by the known two-insertion theorem. The allowed gaps are the union of their two conflict sets, since a gap compatible with both would already complete a triple. The forced eligible gaps are e,f together with every nonzero first-moment entry; among six ternary witnesses a nonzero first moment implies eligibility. Every eligible gap has [at least three compatible eligible neighbors](https://github.com/eliottcassidy2000/math/blob/7a8801f5d21eedfd3b40684454ae0d4d1f5becbe/research/erdos600_regular_and_permutation_escape_minimum_degree_three_20261212.md). Also the induced compatibility graph on every true eligible set is triangle-free under the hypothesis.

Iterate only the following sound implications:
1. Exclude a gap that would form a compatibility triangle with two already forced gaps.
2. Exclude an allowed gap with fewer than three allowed neighbors.
3. For a forced gap with exactly three allowed neighbors, force all three.

Any forced exclusion is inconsistent. The census on the fixed anchor (0,4) is:
```
projective first-moment directions                       96
without a compatible triple already in first support     44
remaining after forced/allowed propagation               18
signed affine classes of those 18                         1
```
In each of the eighteen surviving cases the forced and allowed sets coincide with the first-moment support and have size 72. Canonicalize the signed skew support by translating a maximum-degree vertex to zero, applying the 2,880 linear orthogonal similitudes, sorting the oriented entries, and allowing simultaneous sign reversal. The similitude beyond the orthogonal group may be taken as (a,b,c,d)↦(2a,b,c+d,c−d), which multiplies Q by 2.

The surviving support has unique degree-36 vertex, two degree-18 vertices, and ordinary degree-one and degree-two vertices. The complete signed representative is printed by the [standalone replay](https://github.com/eliottcassidy2000/math/blob/fa9327314fddf67af8040871897c16b9a48c331d/research/replays/erdos600-third-matching-one-ternary-moment-template.mjs), which reuses the earlier exact moment-panel generator. Thus the remaining lifting question can use one right-hand side, not ninety-six; a counterexample must realize this support with no other eligible gaps.

In particular the quadratic second moment must vanish off exactly these 72 gaps. The 73-dimensional affine voltage fiber still has to be tested. This reduction does not infer impossibility from the first moment, nor from linearizing its quadratic monomials as independent variables.
