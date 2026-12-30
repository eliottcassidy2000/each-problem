# Erdős #142: the additive-square seam tariff compounds under block summation

Let w(n) be the minimum total weight of a length-n nonnegative integer word with no two adjacent nonempty blocks of equal lengths and equal sums. The [exact minimum table](https://github.com/eliottcassidy2000/each-problem/commit/e99687c2aed7ac7db5e41eea6a7ee6c2752b160a) gives w(62)=73. The corresponding asymptotic lower slope improves from 73/62 to **73/61**, without a longer search. The point is that constant-subtracted block sums must themselves avoid additive squares.

For b≥2 and n=bq+r, 0≤r<b, take the q consecutive complete blocks of length b. Their sums S_j are at least w(b). If the q-letter word S_j−w(b) contained an additive square, concatenating its corresponding b-blocks would give an additive square of the original word: the two removed constants agree because the two block counts agree. The tail has weight at least w(r). Thus
```
 w(bq+r) ≥ q w(b) + w(q) + w(r).
```
This also gives w(bq)≥q w(b)+floor(q/2) even if only the adjacent-block restriction is used; the exact recursive bound uses all additive-square lengths.

Writing the base-b expansion as n=Σ_j d_j b^j and s_b(n)=Σ_j d_j, iteration gives
```
 w(n) ≥ [w(b)/(b−1)]·(n−s_b(n)) + Σ_j w(d_j).
```
In particular at b=62 its leading coefficient is 73/61, with only O(log n) finite-digit loss. At powers of 62 the explicit bound is 73(62^k−1)/61. Previously known superadditivity alone treats all complete 62-blocks independently and misses this extra term. At a given n it is valid to take the maximum of this bound over b in the checked table, the old disjoint-block bound, or a recursive mixture of bases.

## Transfer to the actual extremal function

By the [contiguous-seam barrier dual](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909), a positive gain r_3(qn+s)−q r_3(n)>0 with 1≤s≤n forces an occupied monotone barrier across q+1 rows in width s. Consecutive column differences are a nonnegative length-q word with weight at most s−1. An additive square in that word gives three equally spaced physical marked positions in arithmetic progression; hence its weight is at least w(q). Therefore, with the known digit values d_j,
```
 s ≤ (73/61)(q−s_62(q))+Σ_j w(d_j)   ⇒   r_3(qn+s)≤q r_3(n).
```
This is an upper bound (no positive seam gain), not an equality or a signed-power mean estimate.

The same block-sum principle applies to any compressed sampled run whose increments are at least 1: subtract 1 first, which preserves additive-square avoidance, and its rise is at least (1+73/61)L−O(log L) for L increments instead of (1+73/62)L−O(1). This asymptotically sharpens the per-run slope in the [coarsening argument](https://github.com/eliottcassidy2000/each-problem/commit/9795d36dfa18965ae7973c7a8eb0cbe6382ba1f9); it does not erase the loss for short fragmented runs. Neither signed mean nor the fixed-length equivalent follows.

Archive lenses: [exact radix clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2231-relation-carry-completion-and-exact-radix-clock.md) keeps the carry rather than a raw digit; [four/five gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/absolute_radix_four_five_gluing_20261209.md) keeps receipts across levels; [factorial dual block closure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3478-factorial-dual-seven-exit-block-closure-through-r2603.md) distinguishes a certified block bound from unresolved residual degrees.
