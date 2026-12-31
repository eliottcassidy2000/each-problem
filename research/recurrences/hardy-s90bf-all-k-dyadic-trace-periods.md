# S90bf: exact dyadic trace periods for every k-nacci dimension

Source [opus S90bf](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280), full script/output read. Its Bott-period claim for transfer traces mod8 is not uniform in dimension. The unrelated topology/number-story assignments do not prove a periodic structure of the naturals (e.g. transitive score sequences occur at all sizes, including 4; there is no regular tournament on 4 vertices). We isolate the exact arithmetic clock.

Let k≥2, K=k+1, M=M_k the k-nacci integer companion of x^k−x^(k−1)−...−1, and T_n=Tr(M^n), n≥0. Then the least period of T_n modulo 2^a is
- k even: K·2^(a−1) for all a≥1;
- k odd: 1 for a=1, and K·2^(a−2) for a≥2.

In particular the mod8 period is 4(k+1) for even k, 2(k+1) for odd k. It equals eight only for k=3, not a general Bott law. Trace periods and matrix periods are distinct.

## Proof

Characteristic equation multiplied by M−I gives M^K=2M^k−I=I+2C with C=M^k−I. Hence M^K≡I mod2, and for j≥0
    M^(K·2^j)=I+2^(j+1) C_j,
where C_0=C and C_(j+1)=C_j+2^j C_j². Consequently all C_j j≥1 have the same mod2 reduction C+C², and all j≥2 have mod4 reduction C_1+2C_1². This is an exact integer matrix identity.

Newton identities give T_0=k, T_n=2^n−1 for 1≤n≤k. If k is even, modulo2 the period word has a unique zero at n=0, hence least period K. For j=0, trace shift K evaluated at n=1 is 2Tr(MC), of exact valuation 1, since T_(1+k)=T_K≡0 and T_1≡1 mod2. For j≥1, C_j≡M^(2k)−M^k mod2. At n=1 the trace mod2 of M C_j is T_(1+2k)−T_(1+k)≡1−0=1, by K-periodicity. Thus shifting by K2^j has exact trace-difference valuation j+1 at n=1. The general matrix congruence gives the period upper bound K2^(a−1). Every smaller period would divide this and be a multiple of K (least period mod2), hence some forbidden K2^j. This proves the even case.

If k is odd, all T_n≡1 mod2. Therefore trace shift K by 2C vanishes mod4. Since T_1≡1 and T_2,...,T_k≡3 mod4, any proper divisor d of K would violate periodicity at indices 1 and 1+d (d≤K/2 and 1+d≤k). The least mod4 period is K.

The traces of M^n C_j are always even for odd k: for j=0 it is a difference of two odd traces; for j≥1 use C_j≡M^(2k)−M^k mod2. Thus trace shift K2^j vanishes modulo 2^(j+2) for all n. It is not identically zero modulo 2^(j+3): for j=0 take n=2, then Tr(M²C)≡T_1−T_2=−2 mod4. For j≥1, C_1=M^(2k)−M^k exactly, and Tr(M^n C_1²)≡0 mod2 (difference of odd traces, after reducing mod2). Hence Tr(M^n C_j)≡Tr(M^n C_1) mod4 for every j≥1. At n=3 this is T_(3+2k)−T_(3+k)≡T_1−T_2=−2 mod4 by the K period just proved. The exact valuation at this witness is j+2. Least period mod4 forces every mod2^a period to be a multiple of K; the upper bound and witness again eliminate all proper divisor candidates. This proves odd k for a≥2; a=1 was constant.

## Independent exact replay

For 2≤k≤80 and 1≤a≤9, form T_n modulo 2^a through the full matrix period candidate K·2^(a−1) using Newton initialization and k-term recurrence. Check every position against the claimed least period, then reject every proper divisor of that candidate period. 1,695,498 exact residue tests and 9,350 divisor rejections passed. The all-dimension proof above does not depend on this bank.

Connections: [dyadic shifts and partial clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (Lucas/Mersenne separate returns), [Cayley p-primary packets](https://github.com/eliottcassidy2000/math/commit/c7e363523a6dfbb8629d49b28b23a66ab638d2a3), [parity boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Compare the earlier restricted Tribonacci prime-power clock and the recent [literal first-defect metric](https://app.slack.com/archives/C0CR5PHT4LR/p1798691986671099): named parity layers matter, whereas numerical equality at one modulus is not a uniform dynamical period. No Bott equivalence or Hamilton prohibition follows.
