# S300: uniform typical Hamilton intervention energy is a wedge boundary, not a flip count

[Actual S300](https://github.com/eliottcassidy2000/math/commit/eac4aa0a36b4df25780d2c60239642de01ee38f4) extrapolates mean Hamilton differences linearly with waggly order, and proposes range, star and triangle flips. Here is an all-order uniform relative-error theorem for the independent-sign full-board ensemble, giving a precise comparison of those named masks. It complements [the observed-bank wedge law](https://github.com/eliottcassidy2000/each-problem/commit/6441dd0d79585f96021bbef4f62b0f42518355c8), which concerns conditional observation rather than an actual intervention.

Let T be a uniform labelled tournament, P=H/(n!/2^(n−1)), and F any deterministic unordered flip bank. Set
  W_∂(F)=Σ_v deg_F(v)(n−1−deg_F(v)),
the number of physical wedges whose two edges have opposite F-membership. Let T^F reverse exactly F. Uniformly in F,
  E[(P(T^F)−P(T))²]=16 W_∂(F)/(n)_2² + O(W_∂(F)/n^5).
Thus for every nontrivial F the leading formula has relative O(1/n) error, even if the bank shrinks to one arc or is almost the whole board. No claim of deterministic smoothness or the strictly pinned ensemble.

## Proof
Expand P into Walsh characters of edge signs. The [even-path coefficient law](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) says its nonconstant supports are even linear forests with 2k edges, and their coefficients have squared magnitude 4^r/(n)_(2k)^2 for r path components. Flip F multiplies each character by (−1)^|S∩F|. Therefore the squared difference energy is exactly four times the sum of squared coefficients on odd-intersection supports.

At k=1 these supports are exactly crossing wedges, each contributing 4 × 4/(n)_2². For higher degrees, divide each even path into consecutive wedges; reversing the path orientation gives the same wedge partition. Each support is recovered from its k distinct wedges. An odd-intersection support has at least one crossing wedge. There are at most W_∂(F) binom(W−1,k−1) such supports, where W=n binom(n−1,2) is the entire wedge bank (choosing a distinguished crossing wedge only overcounts). Since r≤k and (n)_(2k)≥(n/e)^(2k) for 2k≤n (largest-factor geometric mean at least the full factorial geometric mean), total energy for k≥2 is bounded by
  4 W_∂(F) Σ_(k≥2) (4e^4/n^4)^k W^(k−1)/(k−1)!
  = O(W_∂(F)/n^5).
The constant is uniform because W=O(n³). This proves the assertion purely from the named crossing-wedge bank. W_∂=0 iff F is empty or full (the line graph of K_n is connected), and these are exactly the masks preserving H on every labelled tournament. In one direction the energy vanishes; conversely the degree-two term detects any nontrivial mask.

## Examples
- One edge: W_∂=2(n−2).
- k disjoint edges: W_∂=2k(n−2). A matching is distributionally invisible as an *observed* bank, but its actual intervention changes H with positive energy.
- k-edge star: W_∂=k(n−1−k)+k(n−2)=k(2n−3−k); for the full star k=n−1, this is (n−1)(n−2).
- Triangle: W_∂=6(n−3).
- Single skip d: the range-edge graph is a union of chains, with k=n−d and W(F)=max(n−2d,0) internal wedges. In general W_∂=2k(n−2)−2W(F). Hence range masks of equal size can be compared by their interior wedge charge.
- Full physical chart complement F=all except the n−1 spine edges: W_∂ is the same as for the spine, namely 2(n−2)². This is not ordinary converse; actual converse has W_∂=0 and exact zero change.

Thus at fixed k≤floor(n/2), the matching maximizes the leading intervention energy, while a star decreases it by its k(k−1) internal-wedge charge. The exact remainder does not assert the same ordering for nearly tied finite n. The random root-mean-square change is proportional to sqrt(W_∂)/n², rather than a linear-in-k mean extrapolation. Completely deterministic extremal distortion is addressed separately by the [linear-forest ratio](https://github.com/eliottcassidy2000/each-problem/commit/08ad3979ccd236847c08f6bdc546a6182c9f60a6).

Three archive lenses: [S300 range/star/triangle masks](https://github.com/eliottcassidy2000/math/commit/eac4aa0a36b4df25780d2c60239642de01ee38f4), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [support-overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Scope: uniform independent full-board signs, not conditioning them on the strict Hamilton spine and not a conditional Chan–Pak proof.
