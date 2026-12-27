# Actual gate frequencies sharpen the leading-phase obstruction

Under the [variable-clock binary leading-phase assumptions](https://github.com/eliottcassidy2000/each-problem/commit/272a93db06f19d959773e3563be10eea0ab19633), assume in addition that each gate type has a limiting empirical frequency on the hypothetical infinite positive orbit. Write ā,b̄ for the resulting average odd and total step counts, and L=ā log₂3−b̄>0 for the mean base-2 log expansion. A necessary condition is

`SJ ≥ b̄/(ā L).`

For the [full named 11/14/34 bank](https://github.com/eliottcassidy2000/each-problem/commit/b134a338b0d711470a83e9332a39dc46253caab7), let f be the limiting combined frequency of 34-step gates (only the frequencies of the three length types are needed). With at most four state-by-wall slots, f must be at least 0.20389013265… in the worst mixture; in particular a limiting merge fraction at most 1/5 is impossible. This does not show an actual trajectory has the required frequencies or bound the number of 34-step gates used by an arbitrary controller.

## Synchronize height, phase, and the word budget on the same clean interval

As before, arbitrary fixed real endpoints permit intervals [l,h] of exact agreement with the ideal phase controller having h/l→∞. Choose k→∞ along these intervals with l=o(k) and any prescribed fixed multiple of k eventually less than h. At all indices j≤Ck, empirical convergence gives the prefix sums of a,b and log₂ r as āj+o(k), b̄j+o(k), and Lj+o(k) uniformly. Indeed each prefix error is o(j), and the maximum of finitely many initial errors is O(1). Thus the total odd count in every observed word of k gates starting at j≤(C−1)k is at most ā k+o(k), while its halving exponent is at least b̄ k−o(k). Positivity bounds the absolute logarithmic height by Lj+O(1)+o(k).

Truncate the ideal phase coding whenever its cumulative odd count exceeds āk+o(k). Its boundaries among feasible prefixes are β_i−u log₂3 with integer u in that range, so for each starting state it has at most J(āk+o(k)) length-k words respecting that budget. All actual words in the selected interval qualify. If SJā<b̄/L, take C large enough, and compare more than SJāk+o(k) starts beginning at l and ending before (b̄/L−ε)k. Two starts share a complete actual word. Their distinct heights are both <2^(b̄ k−o(k)), but their difference is divisible by exactly the dyadic denominator of the common word (at least 2^(b̄ k−o(k))). Contradiction. This uses joint uniform control for j=O(k); it does not assert the corresponding global finite-factor complexity bound for starts at j≫k.

## Exact threshold and a rational certificate

Let p be the frequency of (a,b)=(9,14), and f of (22,34); the remaining frequency is (7,11). At fixed f, replacing 11- by 14-step gates changes (ā,b̄) in direction (2,3). For λ=b̄/(āL), its log derivative in this direction is
`(3ā−2b̄)/(āb̄) − (2 log₂3−3)/L < 0`,
since 3a−2b∈{−1,−1,−2} for the three types. Thus the smallest necessary slot count at fixed f is
`G(f)=(14+20f)/[(9+13f)((9+13f)log₂3−14−20f)]`.
It decreases strictly, since 20(9+13f)−13(14+20f)=−2 and L increases with f. Its unique G(f)=4 root is 0.20389013265… . In particular G(1/5)>4 is equivalent to 3^6728<2^10665, an exact integer inequality. This is a frequency fence, not a Collatz descent theorem.
