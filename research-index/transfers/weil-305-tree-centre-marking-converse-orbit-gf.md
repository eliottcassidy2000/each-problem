# Centre-marked trees: exact all-size involution census by rooted height

Chronological transfer 305/5415, manifest index 4950. Source: [archived session](https://github.com/eliottcassidy2000/math/commit/d4f0bad0b451087f7d147c3e2e1dc398e1b2b333).

S11 reconciles its tree/tournament three-chain identification with the opposite orientation from the end-defect grading: the marked middle is canonical, the orientation is not. Its centre-marked tree Z/2-set matches tournament converse through order 4 only. Here is a generating-function computation of the full centre-marking involution, independent of individual tree enumeration.

Let R_h(x) count ordinary unlabeled rooted trees of exact height h (edges), R_0=x. Let M_h(x)=exp(Σ_{j≥1}R_h(x^j)/j) count unordered multisets of rooted trees of exact height h, with empty multiset included. Then the rooted-tree height recursion is R_h=x (∏_{i=0}^{h−2} M_i)(M_(h−1)−1) for h≥1, interpreting empty product as 1. This uses the unique multiset of children and at least one of maximum allowable height.

The ordinary unlabeled trees with a UNIQUE central vertex have OGF

 U(x)=x+x Σ_{h≥0}(∏_{i=0}^{h−1}M_i)[M_h−1−R_h].

Indeed a nontrivial central root of radius h+1 must have at least two branches of exact height h, otherwise the longest diameter does not pass through it as its unique midpoint. Conversely two maximal branches give diameter 2(h+1) and force this root as center.

A bicentral tree is obtained by joining the roots of two rooted trees of the same height. Equality of heights is necessary because deleting the central edge leaves either side with equal maximum root distance, and sufficient because the two farthest leaves have odd distance 2h+1 and all same-side distances are ≤2h. Centre-marking picks an ordered pair of rooted trees up to each rooted isomorphism; swapping the central mark swaps this pair. Hence

 C_marked(x)=U(x)+Σ_{h≥0}R_h(x)^2,
 C_fixed(x)=U(x)+Σ_{h≥0}R_h(x²),
 C_swapped_pairs(x)=1/2 Σ_{h≥0}[R_h(x)^2−R_h(x²)].

The unmarked tree generating function is C_fixed+C_swapped_pairs. All coefficients are integers: swap fixes precisely equal rooted halves. For odd total order the diagonal terms R_h(x²) vanish, so every bicentral tree contributes one swapped pair whereas every uniquely central tree is fixed. This is the exact hidden middle-mark mechanism at every order, not just the 5-vertex fork. In particular it does not require orienting the diameter grading one way or the other.

All operations are coefficientwise finite: height h requires at least h+1 vertices, so summations truncate automatically. This describes centre marks, NOT oriented diametral paths (which may have many different orbits on the same tree). It also does not identify the tournament converse GF beyond the archived coincidence threshold; the common involution is a two-type mechanism rather than a matching asymptotic count.
