# Math transfer 407–409: the sharp exponential scale of the strong signed observer

Archive: [S72d, eighth-order Betti concentration and its exception](https://github.com/eliottcassidy2000/math/commit/61f68d4f81028974f3cbad88293ecb1f9195aab0); [S89c, finite Walsh digits and Poisson scale](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4); [S90, nearly transitive Hamilton counts](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039). The cross-topic use is respectively to price exceptions, separate finite weights from limiting rates, and replace one global closing arc by local closing arcs.

Let w0 be the half-skew signed Hamilton count, H the ordinary count, and a_n=|n![t^n]2 tanh(t/2)|. For odd n, let M_n be the maximum of |w0|/H over strong tournaments. Write h_n for the exact minimum ordinary Hamilton count of a strong tournament, given by [Busch's theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3). Then, as odd n grows,

    (1−O(1/n)) a_n/h_n ≤ M_n ≤ (a_n/h_n) exp(O(n log log n / log n)).

In particular the limit (M_n/a_n)^(1/n) is 5^(−1/3). This settles the sharp exponential rate, not the exact extremizer or even the multiplicative equivalent for the maximum.

## Upper bound

From the [signed tangent observer](https://github.com/eliottcassidy2000/each-problem/commit/fd991f6f245fad693671e9a1f09c0ec13bc3f159), write w0=Σ_d B_d γ_(n−2d), H=Σ_d B_d, where B_d sums 2^r over odd-cycle packs with r cycles and total size 2d+r. Uniformly at positive odd m, a_m is bounded above and below by absolute constant multiples of m! / pi^(m+1), by the tangent expansion and the even-zeta formula ([DLMF tangent series](https://dlmf.nist.gov/4.19#E3), [DLMF zeta special values](https://dlmf.nist.gov/25.6)). Consequently, for d≤D=floor(n/log n), a_(n−2d)/a_n ≤ C_0(C_1/n²)^d, and a_(n−2D)/a_n=exp(−2n+o(n)). The tangent numbers of odd index beyond 3 are increasing, so this is also an upper envelope for all d>D, for n large.

For d≥1, count ordered choices of r lengths by compositions of d, and ignore the factor from cyclic rotations for an upper bound. Then

    B_d ≤ Σ_{r=1}^d binom(d−1,r−1) (2^r/r!) n^(2d+r) ≤ 4^d n^(3d)/d!.

Here r! removes the ordering of distinct cycles and n^r/r! is increasing up to r=d≤n. The contribution from d≤D to |w0|/a_n is at most O(Σ_{d≤D}(C n)^d/d!)=exp(O(n log log n/log n)); use d!≥(d/e)^d and that the terms increase through D for n sufficiently large. The tail divided by H costs at most exp(−2n+o(n)). Now H≥h_n=exp((log 5)n/3+O(1)), so dividing the first part by H and absorbing the tail proves the upper bound.

## A matched-rate witness

Take checkpoints 0=b_0<b_1<...<b_k=n−1, with gaps 3 except for zero, one, or two gaps of 2 as needed by n mod 3. Orient all edges forward except the k backward edges b_(i+1)→b_i. Each individual interval between checkpoints is strong, and neighboring intervals meet at a checkpoint, so the whole board is strong.

At an interior checkpoint v, all arcs from the strict left to strict right point right. On each side of v along a Hamilton path, left and right therefore occur in that order. Restrictions to the two overlapping shores are Hamilton paths. To check the only possible failure, the last left vertex before v could be the previous checkpoint (the only left vertex beaten by v) if a right segment intervenes. Then no left vertex can occur after v, since v's only left outneighbor has already been used. This would force a Hamilton path of the strict left ending at the previous checkpoint; impossible since the strict left has the sink v−1, distinct from that checkpoint. Dually, if the first right vertex after v were the next checkpoint, all strict-right vertices would have to be after v, but its source v+1 is distinct and must be first there. These checks also apply inside any truncated checkpoint interval. Conversely, gluing the two paths by left-then-right on each side of v creates the unique path with those restrictions. Thus H is exactly the product of the block counts, which are 5 for gap 3 and 3 for gap 2 by the single reversed endpoint-edge formula. The product is h_n.

A directed cycle's minimum and maximum are checkpoints because its minimum needs an incoming backward edge and its maximum an outgoing backward edge. If it spans m checkpoint gaps, it must traverse the unique backward arc across each gap. These m arcs form its contiguous backward segment. The rest is an increasing selection of interior noncheckpoint vertices, at most 2m such vertices. Thus there are at most n j 4^j directed cycles of length j. Counting packs as above, now choosing r cycles in at most n^r exp(O(d)) choices for fixed lengths, gives B_d ≤ (C n)^d/d! with absolute C. Therefore the nonempty low-defect contribution relative to a_n is O(Σ_{1≤d≤D}(C'/n)^d/d!)=O(1/n); the tail is at most H exp(−2n+o(n))=o(1/n). The signed numerator on this witness is a_n(1+O(1/n)) in magnitude. This is the lower bound.

The remaining sharp question from the [second-best result](https://github.com/eliottcassidy2000/each-problem/commit/fd991f6f245fad693671e9a1f09c0ec13bc3f159) is whether near-minimal H enforces comparable cycle sparsity, or whether a different class of strong boards gains a subexponential factor. The distinction is like the [aligned concentration fence](https://github.com/eliottcassidy2000/each-problem/commit/f2a8c2ce87e4e57a81f6893278aa585dc355c48d): a correct global scale does not locate its exact binding configuration.
