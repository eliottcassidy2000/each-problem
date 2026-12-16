# An exact polynomial-time integer test for one supplied plane seam graph

[Convex existence and planar reconstruction](https://github.com/eliottcassidy2000/each-problem/blob/7ab771d334c85929bd637a2a9de785278762b582/mondrian/fixed-seam-convex-existence-planar-dual-and-integer-obstruction.md) separates real layouts from integer ones. Here is an exact test that never has to construct the full algebraic coordinate field.

Input: an explicit plane acyclic source–sink graph with k edges, both terminals on its outer face, and every edge and vertex on a source–sink path, plus a square side N in binary. A realization is the geometric layout of this supplied plane graph, not of a guessed graph. Normalize to height and width 1 and areas 1/k. At the unique real solution h*, the positive width flow has total one, so every edge width is at most one: choose a source-side cut through that edge. Every edge height is therefore at least 1/k. In particular h* lies safely inside the smaller rational polytope P with height differences ≥1/(2k).

Minimize F(h)=−(1/k) Σ log(h(v)−h(u)) on P. The gradients are rational functions at rational inputs; no logarithm evaluations are needed. For a variation q with terminals pinned, on all of P one has
```
k^(−3) ||q||² ≤ qᵀ Hess(F) q ≤ 8k² ||q||².
```
For the lower bound join each vertex to the source by a path of at most k edges and apply Cauchy–Schwarz, then sum over at most k internal vertices. Since edge heights are at most one, each summand of the Hessian has weight at least 1/k. For the upper bound the Hessian edge weights are at most 4k and Σ_edges(q(v)−q(u))²≤2k||q||². The gradient norm is at most 2√2 k on P.

These explicit polynomial conditioning bounds give a bit-polynomial rational ellipsoid implementation for the approximation step (using standard rational separation). For completeness, do not use an inexact value oracle. Outside P, cut by a violated inequality. At a rational point in P, use the exact gradient G as a central cut through that point. Stop when ||G||≤k^(−3) ε: by strong convexity and G(h*)=0 this certifies distance at most ε. Otherwise the Hessian upper bound implies distance at least k^(−3) ε/(8k²). The strong convexity lower bound and the gradient norm upper bound show that every nonstopping central cut retains a ball of radius
```
min(1/(4k), k^(−3) [k^(−3) ε/(8k²)]² /(4k))
```
around h*. The first term ensures feasibility of the whole ball. Starting in a ball of radius O(√k), standard ellipsoid volume contraction forces a stopping point in poly(k,log(1/ε)) steps. All cut normals are rational with polynomial bit length if the centers are maintained by the rational ellipsoid implementation. Standard outward rounding can preserve the retained ball; alternatively halve the displayed bound for slack. The zero-dimensional case is immediate.

Set ε=1/(4N). Round each N h coordinate to its nearest integer and verify exactly:
1. every directed difference d_e is positive;
2. w_e=N²/(k d_e) is a positive integer and widths balance at every internal seam;
3. reconstruct horizontal coordinates using the plane dual and check the required register incidences and pairwise noncongruence.

If an integer realization exists, uniqueness and the explicit error margin guarantee that it is precisely the rounded heights. If the rounded candidate passes, the exact balance and dual reconstruction certify the layout. If it fails, there is no integer realization in this register at this N. Step 2 uses integer division, not factoring. If a different unmarked geometric contact is forbidden by the input register, it is checked in step 3 by sorting exact rectangle coordinates.

This closes the single-profile decision even for growing k; it does not search over the plane seam graph, prove NP-hardness, or give a polynomial SAT algorithm. It also concerns a supplied integer side N, not a test for whether the real layout becomes integer at *some* scale of unspecified height. An algebraic degree bound would still matter for the latter question.
