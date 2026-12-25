# Two rooted spacing registers in the modular Walsh top band

This extends the [Delannoy spectator shell](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) and [named modular top band](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542).

## The two registers

Write the degree as 2k, the spectator count as g=n−2k, and the number of nontrivial even path components as c. Choose a forest under either the squared-Walsh energy measure or uniform physical support, conditional on c. Independently order its nontrivial components uniformly. Their ordered positive half-lengths L are uniform on compositions of k into c parts. Indeed, fixing the length vector, every injective list of the 2k+c used vertices determines such an ordered forest by segmenting it into blocks of the prescribed odd vertex lengths. Exactly 2^c lists give each ordered forest; the count is independent of the vector. Both measures agree conditional on c, since the absolute coefficient depends only on g,c.

Now augment an ordered forest by an independent uniform c-subset of g cyclic slots and a uniform distinguished member of this subset. Place the first ordered path at the distinguished slot, and the rest in the positive cyclic direction. The successive positive slot gaps G are a uniform composition of g into c parts, independent of L. For any composition there are exactly g choices of absolute starting slot in the decorated count; the identity is c C(g,c)=g C(g−1,c−1). This augmentation deliberately keeps the auxiliary phase separate from the named physical vertices.

For any positive thresholds a_i,b_i, the exact joint survival probability is
```
C(k-1-sum_i(a_i-1),c-1) C(g-1-sum_i(b_i-1),c-1)
 / (C(k-1,c-1) C(g-1,c-1)).
```
A binomial with upper index less than the lower one is zero. This follows by subtracting the prescribed nonnegative offsets from the compositions. The full rooted spacing law exchanges when (k,L) and (g,G) exchange, not merely the c-histogram. The exchange can be made unconditional for any fixed positive per-component tilt u because the c-weights u^c C(k−1,c−1) C(g,c) exchange up to the constant g/k. It does not exchange the actual named edges with spectator labels.

## Odd prime-power filtration

Let p be odd and a≥1. The coefficient of any named even-path forest is a sign times 2^(c−n+1) g!. It is nonzero mod p^a exactly when v_p(g!)<a. Consider the normalized **ordinary real squared coefficient measure restricted to these surviving supports**, not a probability measure on modular values. For fixed p,a and parity of n, let b be the largest positive g of that parity with v_p(g!)<a. If there is a second admitted positive g it is b−2. The fraction of this restricted energy off shell b is
```
(b−2)/(b n²) + O_(p,a)(n^−3)
```
when b−2 is admitted; with only one positive shell it is identically zero for large n. Indeed energy on a fixed g is g! A_((n−g)/2)(g)/n!, and its numerator has leading term g 2^g ((n−g)/2)^(g−1). Thus the nearest admitted shell gives the displayed ratio; all smaller shells total O_(p,a)(n^−4) relative to shell b. Different c values within b are still governed by their own tilted law and have a different first-defect scale. This neither bounds the unweighted signed sum at t=1 nor transfers modular reconstruction to an unlabeled setting.

The marked composition identity and one-coordinate joint threshold formula were replayed in 19,360 cases (k,g≤10).

## Three archive transfers at indices 557–559

- [S90ch](https://github.com/eliottcassidy2000/math/commit/a515249796bbd68311101a24f14207627e448604): the Fibonacci–Lucas product is a useful control for a split register: F_{2m}=F_m L_m by Binet, but the product alone does not in general preserve a factorization gauge. In the present chart retain L and G rather than multiplying their weights.
- [S90ci](https://github.com/eliottcassidy2000/math/commit/a740585d01f30c909a72080e9f4cbb3dd508ea22): the apparent no-skip assertion for the Lucas map x↦x²−2 is false. Its t-th iterate is 2T_(2^t)(x/2) by Chebyshev composition. This gives the exact iterate formula, not constant bit complexity; it does not recover a discarded sign. Likewise the gap composition is an exact read without reconstructing the named forest.
- [S90cj](https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab): log prime gaps telescope, so their mean in a named finite block is the endpoint log ratio divided by the number of gaps. It cannot see the order of the gaps. Here checking joint threshold reads, not just total k and g, certifies the actual auxiliary spacing law. No assertion about prime-gap asymptotics is needed.
