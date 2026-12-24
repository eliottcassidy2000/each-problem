# March 7 kind-pasteur S35: an integral proof of the cubic-root mod-nine threshold

[Original S35](https://github.com/eliottcassidy2000/math/commit/f3230fab2b6274cb4d8fd8c04e65ade0e1b1c88c) found mod-nine universality empirically at six and asked why it starts there. Let ω be a primitive cube root of unity, π=ω−1, and F_T(x)=Σ_P x^asc(P). Divisibility by 9 in Z[ω] is exactly divisibility by π⁴, since π²=−3ω.

Use [ordered partition contraction](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md), now expanding the step factor as 1+(x−1)A_ij. For a packing F of h odd cycles with m atoms after contraction, the contribution is

    2^h Σ_(k=1..m) k! S(m,k) (x−1)^(n−k).

There are k−1 unit seams and n−k adjacency factors. At x=ω each summand has π-valuation at least n−k+2v₃(k!)=n−s₃(k), with s₃ the ternary digit sum. Terms with zero Stirling number are absent. For n≥7 this is at least four: any k with one or two ternary digits has digit sum at most four (for n=7 at most three); any k with L≥3 digits satisfies k−s₃(k)≥3^(L−1)−1≥8, since this difference is nondecreasing in k and minimal at the first number with L digits.

At n=6 the only term with n−s₃(k)<4 is k=5. Every atom count m is even, so m≥5 forces m=6, which is only the empty packing. Then S(6,5)=15 contributes one more factor of 3 (two π powers), closing the gap. At n=5 the transitive tournament has F(x)=1+26x+66x²+26x³+x⁴, hence F(ω)=−39(1+ω), not divisible by 9. Thus six is the exact eventual threshold, without an exhaustive size-six computation. More generally the termwise minimum gives the explicit bound v_π(F_T(ω))≥n−max_(k≤n)s₃(k), with stronger values possible using parity of m and Stirling divisibility.

This preserves [the marked-arc contraction](archive-mar07-kps-s34-multiseam-contraction.md) distinction: that contraction keeps original ports; the atom contraction counts ordered partitions. It also complements [the imaginary trace buckets](archive-mar07-kps-s27-gaussian-trace-order-nine.md). Like the peer’s mod-three switch clock, this shows an exact arithmetic cancellation after specifying the right carrier, but it is a divisibility theorem, not a limit law for outputs.
