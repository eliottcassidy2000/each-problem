# Exact shared outside reservoir on unit phase rails

This audited version corrects the dyadic-index sentence in the [initial note](https://github.com/eliottcassidy2000/each-problem/commit/915df2579efd4f4f36c04994d663735fd53ec86b). The exact outside-LCM formula and leading coefficients are unchanged.

For any integer base A>=2, any finite nonempty set R of positive phase depths, and out removing powers of 2 and 3, define
```
D(R) = {m>=1 : r/m is a positive odd integer for some r in R}.
```
Then
```
lcm_{r in R} out(A^r+1) = product_{m in D(R)} out(Phi_(2m)(A)).
```
This prices exactly the arithmetic reservoir on the u=1 specialization of the [general fixed-quotient lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798582404221109), not any actual L527 transport. The prefix asymptotic is the all-plus case of [Sanna, On the least common multiple of shifted powers](https://arxiv.org/abs/2103.07967); the following gives the stripped exact formula and a physical starting-window coefficient.

For an odd prime p not dividing A, an occurrence in A^r+1 requires even multiplicative order 2h and r/h a positive odd integer. In that case LTE gives v_p(A^r+1)=v_p(A^h+1)+v_p(r/h). The factorization A^r+1=product_{m: r/m odd} Phi_(2m)(A) uniquely determines the p-valuations of these factors by induction on r. The description is v_p(A^h+1) at m=h, one at m=h p^j for each positive j, and zero elsewhere, since these assignments give the LTE sum for every r. If h p^j belongs to D(R), the same sampled r activates every smaller h p^i because p is odd. Thus the product of active factors has valuation equal to the maximum valuation among the sampled terms. Primes dividing A never occur, and the removed primes 2 and 3 need not be compared.

Uniformly in m, log Phi_(2m)(A)=phi(2m) log A+O_A(1), by taking logs in the Möbius product and using the absolute sum of log(1-A^(-j)). Removing 2 and 3 from the product costs O_A(log(2+max R)) in the logarithm: each same-prime active valuation chain is nested as above for 3, and for 2 an odd A gives v_2(A^r+1)=v_2(A+1) on odd r and one on even r, so the contributing indices are m=2^j: at m=1 the valuation is v_2(A+1), and at every m=2^j with j>=1 it is one, by A^(2^j)+1=Phi_(2^(j+1))(A). For a fixed active bank there are only O(log(2+max R)) such indices. For R=[1,N], D(R)=[1,N]. From phi(2m)=2phi(m)-1[m odd]phi(m) and elementary Möbius summation,
```
sum_{m<=N} phi(2m) = (4/pi^2) N^2 + O(N log N).
```
The all-m and odd-m summatory coefficients are 3/pi^2 and 2/pi^2 respectively; the latter follows by summing odd multiples in phi(m)=m sum_{d|m} mu(d)/d and the odd Euler product. Thus log_A of the stripped reservoir is (4/pi^2)N^2+O_A(N log N), improving the elementary coefficient 1/4 for u=1.

For a fixed starting ratio alpha>=0 and R=[floor(alpha N)+1, floor(alpha N)+N], the coefficient is likewise explicit. Form the union I of (0,1/2] with intervals [alpha/j,(alpha+1)/j] for positive odd j<=2(alpha+1). Every integer m<=N/2 is active because its odd multiples have gap 2m<=N. Above N/2 only this finite list of odd multipliers matters. After rescaling, I describes D(R) up to O_alpha(1) endpoint integers. For disjoint component intervals [lo,hi] of I the coefficient of N^2 in log_A is (4/pi^2) sum(hi^2-lo^2), with O_(A,alpha)(N log N) error. The coefficient counts the union once, not overlapping activations independently.

Exact BigInt replay: for A=2,3,5,7, all depth intervals inside [1,80] and all nonempty subbanks of [1,9], 15,004 comparisons agreed. Cyclotomic values were recovered by exact division of A^j-1 by earlier divisor factors; the other side used Euclidean gcd. No factoring of the reservoir or cryptographic target is involved.