# Perfect-matching reads work at every even order

The [eight-mark Smith result](https://github.com/eliottcassidy2000/math/blob/fa151324e4fd71c550fe723cac3be4e2832e3279/research/erdos600_eight_mark_matching_perspective_sharp_dyadic_budget.md) gives one finite instance of a general reconstruction. On 2k named marks, an unordered balanced split crosses a matching if it separates the two ends of every edge. The register reports the weighted count of splits crossing each queried matching.

## Full matching reads are injective over Q for every k

For a partial matching E of size d, sum the full-register readings over all perfect matchings containing E. A split crossing E contributes precisely (k−d)! times: among the unused labels, its two sides still have the same size, so any bijection between them completes E. A split not crossing E contributes zero. Divide by (k−d)! to recover the partial-matching reading. This step uses balance essentially.

Now pair the labels of an even set I in any way. Write c_uv for the indicator that (u,v) crosses. The Walsh monomial on I is exactly ∏_(uv in E)(1−2c_uv). Expanding expresses its weighted sum in the recovered partial-matching readings. In fact reads of partial matchings of size at most floor(k/2) suffice by the [sharp interaction threshold](./balanced-split-interaction-order.md), and matchings smaller than this cannot suffice: their expansion only sees the lower Walsh degrees. The reconstruction uses a finite family of named matchings and does not depend on the weights' signs.

## A uniform integral bound from the same proof

For each size d≤floor(k/2), full readings modulo 2^(k+v₂(k!)) determine the partial readings modulo 2^k, because v₂((k−d)!)≤v₂(k!). Hence they determine the required Walsh moments modulo 2^k. To detect a named split, fix one half A and one vertex a in it, and use the indicator ∏_(i in A−{a})(1+ε_aε_i)/2. Its numerator is a sum of invariant monomials of degree at most 2 floor(k/2); the denominator is 2^(k−1). The reconstructed numerator modulo 2^k therefore gives the weight parity. This bound is not asserted sharp; the eight-mark exact Smith computation is better.

One useful explicit obstruction is the constant histogram: its full-matching readings are all 2^(k−1), since each edge independently chooses one endpoint for the first side, and orientation of the split is forgotten. Thus full readings alone always need at least k binary digits for parity recovery from signed or binary weights. This already explains the lower bound modulo 16 at eight marks; determining whether the constant obstruction is always worst remains a separate integer-lattice problem.
