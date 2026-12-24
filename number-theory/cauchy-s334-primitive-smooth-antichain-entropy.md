# S334 extension: sharp entropy law for primitive 2/3-smooth antichain representations

Source [S334 smooth sum fan](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/SMOOTH_SUM_FAN.md) rules out regrouping a given primitive antichain into a smooth term. [S333 arithmetic inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/TWO_HUB_SUMS.md) realizes every positive integer as a sum of such terms, and gives a general multiset lower bound of order logX/loglogX. The antichain restriction actually strengthens that to an explicit *linear in logX* almost-everywhere cost.

Let L=log X, A=1/log2, B=1/log3, and let h(p)=−p log p−(1−p)log(1−p). For fixed 0<c<B, count the strictly opposed exponent sequences of size k=floor(c L), representing positive sums≤X:
```
0≤a₁<...<a_k, b₁>...>b_k≥0,
sum_i 2^a_i 3^b_i ≤ X.
```
Call their number R_k(X); it counts representations, not distinct target values.

## Exact representation entropy

Then
```
log R_k(X) = [A h(c/A)+B h(c/B)+o(1)] L.
```
Upper bound: each term≤X so the possible a-coordinates are in [0,floor(AL)] and b in [0,floor(BL)]. Choose their two k-element sets; the opposite pairing is unique. This bounds R by the product of two binomial coefficients, and Stirling yields the exponent.

For the lower bound, fix ε>0 with c<(1−ε)B; restrict both coordinate intervals to (1−ε) of their original lengths. Divide each interval into the same fixed number J of consecutive nearly equal bins, where 1/J<ε/4. Choose exactly k_i entries from bin i in the a-interval, and k_i from the mirror bin J+1−i in the b-interval, with each k_i within one of k/J and sum k. For every such choice, the opposite ordering pairs entries from mirror bins. The logarithm of any resulting term is at most (1−ε)L(1+1/J)+O(1)≤(1−ε/2)L for large X, so k such terms have sum below X. The choices are independent within each bin; multiplying the corresponding binomial coefficients and applying Stirling with J fixed gives exponent
```
(1−ε)A h(c/[(1−ε)A])+(1−ε)B h(c/[(1−ε)B]).
```
Let ε decrease to zero after taking the liminf. This matches the upper bound, including the actual triangular exponent and sum restrictions. There is no claim about unique arithmetic representation.

## Almost-everywhere minimum length

Let f(c)=A h(c/A)+B h(c/B). It increases strictly up to c=AB/(A+B)=1/log6, since f'(c)=log((A−c)(B−c)/c²). There is a unique first root f(c)=1 on that increasing branch, c*=0.181335150621497... . Thus for every fixed c<c*, all sums≤X with any primitive antichain representation using at most c logX terms occupy only X^{f(c)+o(1)} distinct target values (union bound over O(logX) sizes; monotonicity or the corresponding binomial upper bound handles all smaller sizes). In particular their proportion tends to zero, even among odd targets. Equivalently almost every target requires at least (c*−o(1)) logX terms in this arithmetic grammar, in the ordinary fixed-margin density sense.

The source's decreasing inverse gives an upper bound of floor(log_3 X)+1 terms: each odd step N>3^b uses M=(N−3^b)/2<N/3, even steps add no term. Therefore typical primitive antichain minimum size is Θ(log X), not merely Θ(logX/loglogX). At c=.17 the entropy is .9613826907..., so the simple rigorous numerical margin c=.17 already gives a positive-power sparsity certificate; the exact threshold is defined by f(c)=1 rather than floating-point arithmetic.

This sharp entropy pertains to individual smooth antichains. It does not prove that any given two-hub tournament must have that many literal frames: the S333 no-clean-regrouping obstruction is precisely why that converse fails. It says even before physical gluing, an independent antichain scheme cannot rely on a sublinear-log count of digits.

Three archive roots: S333 decreasing smooth inverse, S334 irreducible pair geometry and S322 weighted core partition capacity. KPS's exact Cantor support versus representation distinction and Weil's fixed-clone entropy volume supply complementary counting regimes. No unrestricted Chan–Pak coverage follows.
