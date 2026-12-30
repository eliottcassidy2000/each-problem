# Transfer 1484: exact chain correction and compatible Zeckendorf aggregate

Archive [Oracle 2026-05-01 S2](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709) gives a product approximation with open multi-chain correction, plus weighted pair transfer. The odd-length leftover in its code actually works: one remaining bit updates total F+C to F(1+h)+C; the count update with h=1 gives Fibonacci F_{m+2}. The new result is an exact physical Hamilton subclass, not merely that approximation.

Take the transitive natural-order tournament, reverse arcs (b,a), a-b>=2, with their closed windows [b,a] having disjoint **interiors** (endpoints allowed to touch). They form disjoint chains of successive touching windows. For one chain of k tiles with endpoints v_0<...<v_k, let r_i=v_i-v_(i-1), x_i=2^(r_i-1).

A directed cycle containing a chain arc must use every backward arc that crosses a cut between its minimum and maximum vertex: each such cut has exactly one available backward arc. It cannot cross a gap between chains. Thus its used backward arcs form exactly one nonempty consecutive run [i,j]. Those backward arcs must be consecutive in the directed cycle because shared intermediate endpoints occur just once. The return forward path goes from v_(i-1) to v_j and uses any increasing subset of the free interior sites, excluding the intervening chain endpoints. There are sum(r_l-1) free sites across the run. For singleton runs the empty subset is forbidden (the direct forward arc is reversed), but the odd-cycle parity requires a nonempty odd subset anyway. For longer runs the direct forward arc exists. The odd-cycle condition is that the number of chosen sites and the run length have the same parity. Exactly half the subsets qualify, since at least one free site exists. Thus the number of odd cycles using that run is (product_{l=i..j} x_l)/2.

Two distinct runs can be in a disjoint packing iff they have no common endpoint, which means at least one unchosen chain arc separates them. Their free supports are then also disjoint. For any selected arc subset, its maximal runs uniquely prescribe the possible cycles. Consequently the full odd-packing polynomial of a chain is
[
 \sum_{q\ge0}\alpha_q z^q=\sum_{A\subseteq[k]} (z/2)^{\#\operatorname{runs}(A)}\prod_{i\in A}x_i.
]
Take the product over disjoint chains. At z=2 the tournament's odd-packing identity gives the **exact** H=product (1+x_i) over all active tiles, even for arbitrarily many touching endpoints. The two-tile archive correction is the local exchange between a nonexistent pair of disjoint cycles and the merged cyclic run; its weighted contribution is preserved. Under H-weighted sampling the selected arc indicators become independent Bernoulli p_i=x_i/(1+x_i). The packing component count is the number of run starts, mean sum p_i(1-p_(i-1)), p_0=0, and its variance is the sum of Bernoulli run-start variances minus twice the adjacent mean products (distinct nonadjacent run-start indicators are independent). This retains the named run register and explains why a product H does not imply independent cycle counts.

## Exact aggregate on the compatible Zeckendorf subclass

Let D_j sum exact H on all interior-disjoint tile families using vertices 0,...,j, without the Zeckendorf filter. Last interval recurrence:
[
 D_0=D_1=1,\qquad D_j=D_{j-1}+\sum_{i=0}^{j-2}(1+2^{j-i-1})D_i.
]
It counts the case no tile ends at j and every unique last ending tile [i,j], allowing prior intervals to end at i. Maintain an ordinary prefix sum and a doubling prefix sum for O(j) arithmetic operations. GF is (1-3z+2z^2)/(1-4z+2z^2+2z^3). The corresponding unweighted family count E_0=E_1=1,E_j=2^(j-1) for j>=1.

In the archive's range-first, left-to-right diagonal order, two consecutive tiles of the same range have overlapping interiors. The **only** Zeckendorf violations in the compatible subclass arise across a diagonal boundary: last tile of range r ends at n-1 and first tile of range r+1 starts at 0; both fit iff 2r+2<=n. Such a violation is unique in any family, because only one tile can end at n-1. The allowed middle families live on [r+1,n-r-1]. Hence the true Hamilton aggregate on this subclass is exactly
[
 D_{n-1}-\sum_{2\le r\le (n-2)/2}(1+2^{r-1})(1+2^r) D_{n-2r-2},
]
and the number of families is E_{n-1}-sum E_{n-2r-2}. This is an O(n) arithmetic formula, unlike a product approximation over all Zeckendorf boards. For n=5 count=8, aggregate=38, for n=6 count=15, sum=105, n=7 count=31,sum=365, n=17 count=31403,sum=36261399.

Replay: independently enumerate every interior-disjoint family at n=3,...,8 (126 instances) and all vertex permutations; exact Hamilton counts match the product. Enumerate compatible Zeckendorf families at n=3,...,17, compare weighted sums and family counts against the last-window formula; all match. The approximation outside this subclass still has genuine overlapping-window errors, including the source's n=5 H=5 versus product9. No formula for arbitrary overlapping tiles asserted.

Atlas move: [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) and [cross-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) suggest keeping the run-start and diagonal-boundary marks rather than a scalar product. Three historical lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). Erdős's [quarter-fold endpoint gap](https://github.com/eliottcassidy2000/each-problem/commit/714ff805f50ecb33171a1f4f64fd2eabae27df91) likewise retains a named contact invisible to scalar counts; the contact here is an entire run, not just an endpoint coefficient. Scope: exact chain/window subclass, not arbitrary Zeckendorf conjecture.
