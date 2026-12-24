# The positionwise divisibility conjecture fails at nine
Archive pass opus:2026-03-07:S35c11. [Source](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3).

Let D_R count vertex permutations whose arcs run forward at all the selected adjacent-position indices R⊆{1,…,n−1}. Write a(R) for the number of pairs of consecutive indices in R and C=binom(n,3). For k=|R|≤3 there is an exact all-order formula:
`D_R = n!/2^k + 2^(3−k) (n−3)! a(R) (t₃−C/4)`,
for n≥3. In particular the old aggregate D₃ linearity follows with slope (n−2)(n−3)(n−3)!.

Proof: expand each forward indicator as (1+B)/2. In any resulting skew-sign monomial, a run of j consecutive selected factors can be reversed on its j+1 positions, holding all other runs fixed. Thus any odd run cancels in the sum over permutations. For k≤3 only the empty term and adjacent pairs survive. On each triple of vertices the number of directed two-edge orders is 1+2 times its triangle indicator. The skew pair sum on all permutations is four times that forward-forward count minus n!, since each first-order indicator sums to n!/2. This is 8(n−3)!(t₃−C/4). For the aggregate slope, each of the n−2 adjacent pairs appears in n−3 triple selections.

The old proposal that D_R mod 2^(n−1−k) is universally constant is false at n=9, already for R={1,2}. A transitive tournament versus one made by reversing the edge at distance two differs by one directed triangle and hence by 2·6!=1440 in D_R, congruent to 32 mod64. This is an exact counterexample with both rows explicitly defined. More generally, for adjacent |R|=2 and n≥3, the optimal universal modulus (the gcd of all differences) is 2(n−3)!, since the same flip creates one triangle. Its dyadic exponent is n−2−s₂(n−3), so the proposed exponent n−3 works precisely when s₂(n−3)≤1 in this two-position family. The adjacent pair detects the same binary threshold from the original session's signed trace, not a stronger pointwise congruence at all orders.

The independent run reversal is the position-space counterpart of reversing a contracted marked path in the single-cycle Walsh formula. It allows a support-first calculation for any R: retain only subsets whose selected runs all have even length, keeping the locations until the path embeddings are summed.
