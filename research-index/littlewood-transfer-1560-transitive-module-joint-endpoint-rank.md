# Transfer 1560 — joint endpoint matrix, not just the anti-palindrome marginals

Source: [Opus May29 S10](https://github.com/eliottcassidy2000/math/commit/105fca7233f54c5b2a5e00980d1863870fa1dfbe),
actual index 1296, raw ordinal 1297. S10 replaces the abstract
anti-palindrome and endpoint partition axioms with Lean proofs
using the reversed-permutation bijection and fiberwise counting,
and verifies the two order-eight H=63 classes. The new theorem
below extends the [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/c482aec9bf2b718e373693afa2b9bd75d062e125);
it is an independently audited combinatorial proof, not a new
Lean build or a reassertion of the archived H=63 census.

Let \(J_{ij}\in\mathbf F_2\) count Hamilton paths starting at i
and ending at j mod 2, for a tournament T of order at least 2.
Replace v by the size-t transitive fiber F, t>=2,
with uniform contacts. Let h be the parity of the number of
directed Hamilton cycles of T (cyclic rotations counted once).
Let \(K_j\) count legal skeletons starting v, ending at external j,
with v repeated once in the middle and all external labels once.
Let \(L_i\) be the dual end-v skeleton count for external i,
all mod 2.

## Exact matrix

Write B for J restricted to exterior vertices.
Let \(u=(L_i)_i\), \(v'=(J_{iv}+L_i)_i\) be column vectors
and \(p=(J_{vj}+K_j)_j,\ q=(K_j)_j\) row vectors.
Then the inflated matrix consists of:
- exterior B unchanged;
- exterior-to-fiber columns u at the top and v' at the bottom,
  all middle columns zero;
- fiber-to-exterior rows p at the top and q at the bottom,
  all middle rows zero;
- internal block **h A(P_t)**, the ordinary undirected path
  adjacency matrix on the transitive order.

This is an endpoint joint law. In particular even when the marginal
start support stays small, the joint rank can grow without bound.

### Proof

Compress maximal runs in F to v. For external endpoints all skeletons
with >=2 runs cancel by swapping the contents of the first two
runs, since contacts are uniform and each bin must be sorted
internally. For just one endpoint in F, contributions with >=3
runs cancel by swapping two bins not containing the named endpoint
(see transfer 1559). One-run paths require the fiber source or sink;
two runs have odd multiplicity precisely at the two extremes.
This proves the three exterior formulas.

For both endpoints x,y in F, x≠y, >=4 runs cancel by swapping
two interior run sets. Three runs have skeleton \(v A v B v\)
with A and B disjoint nonempty strings of external labels.
Swapping the two strings is fixed-point-free and preserves all
arcs, and each skeleton has exactly the same assignment count
for fixed x,y,t. Thus their total cancels. One run cannot contain
external vertices while starting and ending in the fiber.

Two runs now have skeleton \(v A v\), precisely a Hamilton
cycle of T rooted at v. For a given cycle assign F vertices
to first and last runs, forcing first run to start at x and
last to end at y. If x<y in the transitive order, elements
before x must be in the last run, those after y in the first,
and the y−x−1 between them may be in either; hence
\(2^{y-x-1}\) choices. If x>y, elements strictly between them
cannot fit in either; there is one assignment if x=y+1 and
none otherwise. The result is odd exactly when |x−y|=1.
This proves the internal path block, including t=2.
Diagonal entries are zero because n>=2.

If T has an anti-automorphism fixing v, its action on the
inflated tournament reverses the transitive fiber. Thus
the same joint matrix also respects the stronger
\(J_{ij}=J_{\phi(j),\phi(i)}\), as it must from path reversal.

## Exact rank growth over F_2

When h=0, only the two extremal sites of F occur in the matrix,
and the rank is independent of t>=2.

When h=1 and t even, the path adjacency is invertible. Its
inverse has zero same-end corners and opposite-end corner 1.
Indeed the path determinant satisfies D_t=D_(t−2) mod 2,
D_0=1, D_1=0, and the corner entries follow by solving the
alternating recurrence \(z_{i-1}+z_{i+1}=b_i\) with boundary zero.
The Schur complement gives
\[
 \operatorname{rank}J_{\rm new}
     =t+\operatorname{rank}(B+u q+v' p).
\]
For odd t>=3, eliminate the first t−1 fiber sites (an invertible
even path block). Its same corner properties leave the exterior
block B unchanged, change the last column to v'+u=J_{iv},
the last row to q+p=J_{vj}, and leave its diagonal zero.
The resulting matrix is precisely J. Hence
\[
 \boxed{\operatorname{rank}J_{\rm new}
       =t-1+\operatorname{rank}J \quad (h=1,\ t\ {\rm odd}).}
\]
This is an exact all-order parity-rank read, not an assertion
about real singular-value rank or the Hamilton count itself.
For example the directed C3 has h=1; arbitrary odd transitive
inflation of one vertex yields unbounded joint rank even
though the number of odd-start sites remains exactly three.

## Replay

Enumerate every labeled tournament of order 2..5 by unordered
arc bits, every v, and t=2..4. Compute exact joint parity by
Held–Karp D[mask,last] for each prescribed starting vertex,
and compare the block formula. Generate K,L by all permutations
of exterior labels and the second-v insertion position, and h
by the anchored v A v test. This gives **793,088 coordinate checks**,
zero mismatches. The independent proof audit also verified the
two Schur complements and the r=3 segment swap. No isomorphism
quotient or floating arithmetic is used.

Three archive lenses:
[three-step boundary walk](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean),
[mandatory named triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e),
and [endpoint-return residual](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd)
all distinguish an individual incidence from an aggregate.
The peer's [maximal twin-path contraction](https://github.com/eliottcassidy2000/each-problem/commit/2449c90da622cd177a1dc3279ce231bcbba35ec7)
supplies the corresponding physical modules; and the
[two-feedback endpoint product limit](https://github.com/eliottcassidy2000/each-problem/commit/68d1a979744422ba1b8ad2dcdf68e9215d7ff7a6)
preserves a different joint endpoint register rather than
assuming parity gives the whole numerical count.
