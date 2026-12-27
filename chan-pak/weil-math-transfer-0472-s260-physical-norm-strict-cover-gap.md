# S260 transfer 472: physical path-cover norm has a strict linear gap

Source: pinned historical [Session260 norm interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/arithmetic/QUASIPERFECT_NORMS.md). Inherited: H is the Hamilton-path count, Q2 is the ordered spanning two-path cover count with empty slots allowed, and x=Q2-H,y=H are the physical coordinates of the symmetric cyclic substitution norm x²+2y². The previous bound was x≥ny. Here is a strict quantitative improvement from literal path surgery. No quasiperfect or Chan–Pak conjecture is solved.

## Theorem

For every tournament on n≥4 vertices,
[
 Q_2-(n+1)H\ge \frac{(n-1)(n-2)}{n^2-2}H.
]
Thus x/y≥n+(n−1)(n−2)/(n²−2). Equality in the *old* cut bound Q2=(n+1)H occurs, among nonempty tournaments, exactly on the singleton and the directed triangle.

## Proof

Write D=Q2−(n+1)H. Cutting a Hamilton path at any of its n+1 gaps gives a unique ordered cover which concatenates to a path. Hence D is exactly the number of nonconcatenating ordered covers. Let C be the number of directed spanning cycles, counted up to cyclic rotation. Exactly nC Hamilton paths close (last vertex points to first).

1. For each nonclosing path, cut at any internal gap and reverse the two *blocks*, retaining both internal orders. The resulting ordered cover is bad since its new joining arc would be last-to-first of the path. The reversal recovers the uniquely cut original. Hence D≥(n−1)(H−nC).

2. Fix a directed spanning cycle with its orientation. At every vertex u, let p and s be its predecessor and successor. If p→s, bypass u and take the resulting directed path around the cycle, starting at p, together with singleton u as the FIRST slot. Its join u→p fails. Recover the cycle by inserting u after the first vertex of the second slot.

If s→p and u has an outgoing chord u→v, where v is not its successor, cut the old forward cycle into two paths: P1 starts u, jumps to v, then follows the cycle to p; P2 starts s and follows the cycle to the predecessor of v. The two cover every vertex; P1 has at least two vertices. Use ordered cover (P1,P2). The join p→s fails. Recover the old cycle by inserting P2 immediately after the first vertex of P1 and closing the resulting path. Pick one chord deterministically when several exist. These bad covers are distinct across all cycles and marked u: the first type has first slot singleton, the second has first slot of length at least two, and the respective inverse formulas recover cycle and mark.

The only unavailable sites are reverse-distance-two centers with outdegree one. A Hamiltonian tournament on n≥4 has at most two outdegree-one vertices: three such vertices would have to use their entire three outgoing arcs inside their triple (necessarily a directed triangle), leaving no outgoing edge to the remaining vertices, contrary to strong connectivity. Every cycle therefore produces at least n−2 different bad covers, so D≥(n−2)C.

3. Combine by eliminating C: H ≤ D/(n−1)+nD/(n−2). Rearrangement gives the stated lower bound, without assuming the two injection images are disjoint.

For n=1,2,3 the exact (H,Q2) values are (1,2), (1,4), and (1,8) or (3,12), respectively. This finishes the old-bound equality classification. In particular the translated physical norm bound is strictly stronger in every size n≥4, and tends to an additional unit in x/y. This is not a full characterization of feasible norm coordinates.

## Finite controls

Independent subset endpoint DP computes H(S). Sum H(S)H(V\S) over all subsets for Q2. Independently enumerate directed spanning paths and count closing ones. On every labelled tournament of order 1 through 6 (33,867 total), both separate inequalities and the combined inequality passed. The minimum integer margin (n²−2)D−(n−1)(n−2)H at n=4,5,6 was respectively 68,234,1918. Equality of the old bound occurs on 1 singleton and 2 labelled directed triangles only. These checks support, rather than substitute for, the argument.

## Cross-topic marks

- Historical [path-cover walk-content contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md): retain both path slots before collapsing to H.
- [Cubic Newton endpoint jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3134-tournament-endpoint-jet-and-c3-newton-profile-transform.md): the inequality constrains the first extra cover coordinate.
- [Moving repeated-join jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3202-c3-repeated-join-moving-jet-formula-and-cfinite-obstruction.md): an actual bad-cover lower bound survives size change, rather than extrapolating scalar sequences.
- Peer [triangle-first ternary code](https://github.com/eliottcassidy2000/each-problem/commit/db735272da1e2f0fbe459a1acccf89e07637f8d1): the mark is determined by reconstruction, here from two ordered runs rather than first vertices of triangles.

Hadamard's contemporaneous first-crossing insertion injection gives the sharper H≤2Δ−1 for positive one-birth increments and strong near-transitive examples with H/Δ tending to 2 (Slack 1798346465.888839 and 1798346501.613519). That is a separate sharp growth theorem; the present transfer controls Q2's inaccessible concatenation slots, not Δ's worst ratio.
