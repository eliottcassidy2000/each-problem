# Finite moments and odd wheels cannot decide a dyadic half-gap apex

Write D(a)_i=|a_{i+1}-a_i|. For every m≥1, odd modulus M, and arbitrarily large dyadic depth n=2^k>m, there are two positive half-gap tapes a,b of length n+1 with the same indexed moments through degree m−1 and the same pointwise mod-M values, whose offset tuples are both admissible. Yet (D^n a)_0=1 and (D^n b)_0 is even. The tapes agree through index n−m−1. This concerns the odd-prime half-gap cone, not the original anchored prime wall.

Let L be a positive odd multiple of M and of all odd primes ≤n+2. Set C=L(1+max_j binom(m,j)), a_0=C+1 and a_i=C for i>0. Put
```
sum_i (b_i-a_i) z^i = L z^(n-m)(z-1)^m .
```
All entries are positive. Applying (z d/dz)^j and setting z=1 gives the indexed moment identities, and all differences are multiples of M. For either tape g, use offsets t_0=0 and t_{i+1}=t_i+2g_i. There is only one class mod 2, at most two classes (0,2) at every odd prime ≤n+2, and too few offsets to fill any larger prime. In fact both offset tuples agree pointwise on this wheel. The baseline becomes (1,0,…,0) after the first difference. Modulo 2, D=I+S, so at dyadic n the apex is g_0+g_n. The perturbation does not touch g_0, and its last coefficient L is odd. Thus the parity changes even though the finite moments and wheel agree.

The order of quantifiers matters: the finite wheel grows with n and the input scale grows with it. The example does not give any pair of actual consecutive-prime prefixes, and does not refute Gilbreath. It excludes a proof that must infer the dyadic half-gap apex from these observations alone on all admissible tapes. The next prime-specific test is to impose an independent upper bound on the largest input gap relative to the tested wheel and depth, or to use the anchoring at 2 rather than an unanchored stencil.

## Smith-clock transfer without exponentially many blocks

Use the [marked three-slot construction](https://github.com/eliottcassidy2000/math/blob/3226b6021d3d8eb244f71edba23e268e759b1741/research/marked-smith-clock-arbitrary-order-single-number-field.md). Its proof depends on a signed moment cancellation in the profile scales; binomial multiplicities are only one way to obtain it. For cutoff m≥2, among subsets of {0,…,N−1}, the number of vectors of moments of orders 0,…,m−1 is at most 2^m N^(m(m+1)/2). For N=ceil(16m² log₂(2m)) this is below 2^N: writing h=log₂(2m)≥2, N≤32m²h and log₂N≤4+3h≤5h. Thus m+m(m+1)log₂N/2 <16m²h. Two distinct subsets collide, and deleting their common elements leaves two nonempty equal-size disjoint sets. Vandermonde invertibility guarantees some moment of order d between m and N−1 separates them. The same block calculation and globalization build a marked single-field witness of rank at most 3N/2. The first distinguishing order is at least m, not necessarily exactly m. This does not identify any Project 11 spectrum.

## Atlas and three historical tests

The [Pascal wheel card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-pascal-wheel-symmetric-monodromy.md) studies actual output collisions of a homogeneous polynomial wheel. Here the stronger pointwise wheel agreement still loses a dyadic boundary bit.

- [Collinear B-spline pole separation](https://github.com/eliottcassidy2000/math/blob/9d9bd1c6c12494086a3d25280c50165ba20ea276/01-canon/theorems/THM-3251-fc3-collinear-pure-power-spline-residue-exclusion.md): keep the residue block labels before taking the sum; conflating them would erase the analogue of the signed endpoint coefficient.
- [Divisor-fiber balance](https://github.com/eliottcassidy2000/math/blob/79f9e0f44129327845f13196b3502a94091ee252/05-knowledge/results/arithmetic_braids_20260917_divisors.md): the repeated-factor diagonal distinguishes a prime from a prime square after deleting witnesses; test endpoint deletion here before comparing any bulk statistic.
- [Cooper–Apéry half-period](https://github.com/eliottcassidy2000/math/blob/afd2430733dede632aac3ba65c984caf1030e59d/01-canon/theorems/THM-4669-cooper-s7-and-apery-numbers-agree-at-the-half-period-modulo-p-squared.md): a matched mod-p² coefficient need not survive mod p³; the exact last-bit probe likewise distinguishes a projection certificate from a reconstruction.
