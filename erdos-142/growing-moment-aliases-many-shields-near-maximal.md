# Growing moment aliases at many marked shields of near-maxima

[Euclid's translation repair](https://github.com/eliottcassidy2000/each-problem/commit/3fa92b050b274fd72ec0c81a4cac896b3a75481f) implants a fixed marked [physical moment collision](https://github.com/eliottcassidy2000/each-problem/commit/89ba621e4a24ef78eedc28b6f83584ffcb293fd5) at near-maximum size. Both the number of certified moments and the number of bad-for-recovery shields can in fact grow.

Write R=r₃(N), d=R/N, and fix an integer B≥16. For sufficiently large N there are two equally large AP-free sets of size (1−o(1))R in [1,N], with a common set of K=⌊d^(−1/8)⌋ disjoint marked shields. At each shield their positive-weight raw two-sided blocker laws agree through m=⌊¼√log_B(1/d)⌋ moments, yet their zero proportions differ by 1−O(1/B). Every exterior blocker at these marks is still in the original planted matching. This is a marked-population obstruction, not a positive proportion of all shields.

## Bound the carrier of a growing alias

Use nodes 0,1,B,…,B^m and the Lagrange weights w_i of the cited construction. Put P_m=∏_{j=1}^m(B^j−1). Every weight denominator divides Δ=B^(m(m+1)/2) P_m²: factor pair differences into powers of B times differences of the form B^j−1. For a fixed nonzero node, each j occurs at most twice, and the sum of the powers of B used is at most 0+1+…+m by assigning each difference to its other node. At the zero node the stated power of B already suffices. Thus the equally weighted multiset size of each law is at most (m+2)Δ (each absolute weight is ≤1). The Fejér pairing gives H at most twice this number, maximal blocker count B^m. The number S of protected sites, including both gadgets and their whole shield, is O((m+2)Δ(1+B^m)). In particular S≤B^(2(m+2)^2) eventually, hence S≤d^(−1/4) at the stated m for large N. The greedy gadget span is O(S²).

The zero atom remains large uniformly in m: for i≥2, the ratio |w_i/w₀| is at most B^(−i(i−1)/2) times ∏_{j≥1}(1−B^(−j))^(−2), by grouping nodes smaller and larger than x_i. The series over i≥2 is O(1/B), proving the zero-mass assertion after normalization. The other law does not include zero.

## Simultaneous repair

Take an exact maximum filler E. Place the K gadget unions by translations τ_i one at a time, keeping all their protected sites distinct and forbidding any progression with protected sites in two or more distinct copies. At step i, coincidence or cross-copy progression excludes O(S³(i+1)²) shifts: a relation with one or two sites of the new copy has a nonzero coefficient in its translation, and there are at most that many named constraints. The span O(S²) and excluded shifts are o(N). Indeed, the ternary {0,1} digit construction gives R≳N^log_3(2), and S³K²≤d^(−1). So there are Θ(N) available shifts at each step.

Among them choose a translation minimizing the following filler-deletion cost. Two filler points and a new protected point cost O(S R²/N) on average by the three completion maps. Two new protected points and one filler point cost at most O(S²), as does direct cleanup of the protected sites themselves. A new protected point and an old protected point generate at most three affine completion locations for the filler; each is a nonconstant map of τ_i, so the expected number landing in E is O(i S² R/N). Delete an endpoint of every counted filler pair, and every counted single filler site. Summing over steps deletes
```
O(K S R²/N + K S² + K² S² R/N) = o(R).
```
At each step the bound may use the original E, so earlier deletions cannot raise the price. The union of the retained common filler and either choice of each gadget is AP-free; this follows by classifying a progression by the number of filler points and by whether its protected sites come from different copies. The identical argument with a marked target instead of one parent point forbids all undesired blockers; the full shield was in the protected union. All choices have the same cardinality. All limits use d→0 (Roth) and the elementary Cantor lower bound above.

This does not control exact extremizers, automatic averages over their shields, or generic growing physical windows. In particular it settles neither signed mean in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Archive lenses: [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) keep the actual adjacency; [the Paley seven-site exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) is a warning against global-to-local inheritance; [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) suggests controlling local pieces before combining them, here with literal cross-copy progressions charged rather than presumed absent.
