# S111c — the correction reaches its unique maximum at order ten

[Archived S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0), read whole message and diff: the rejected grand formula overcounts the normalized second moment at n=8 by 1/7!, at n=9 by 1/3780, ratio 4/3. The numerical ratio has a precise finite combinatorial cause rather than a need to invoke a cyclotomic coincidence.

Let m=n-2k, A(m,k)=[u^k]((1+u)/(1-u))^m, and
```
Delta_k(n) = [2m^k-A(m,k)]/(n)_(2k), k>=1, m>=1
Delta(n)=sum_k Delta_k(n).
```
The k=0 term agrees and the m=0 end is zero. This is the discrepancy between the archived surrogate and the actual squared Walsh energy (hence relative variance). See [corrected Poisson shell](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae) and [S111b false critical shell](https://github.com/eliottcassidy2000/each-problem/commit/e3f67c6265f8121959478c0065105065893da4e9).

**Theorem.** Delta(n)=0 for n<=7, positive for n>=8. It increases strictly from n=7 through n=10, then decreases strictly forever. The unique maximum is Delta(10)=31/113400. Moreover
```
Delta(n) = 2/(3n^3) - 2/(3n^4) + O(n^-5).
```
This is an all-order property of the *error in a rejected formula*, not the true variance's extremal problem.

Proof. The falling-factorial expansion is
```
2m^k-A(m,k)=sum_(r=1)^k [2 S(k,r) - (2^r/r!) binom(k-1,r-1)] (m)_r,
```
where S(k,r) is the Stirling number of the second kind. Every coefficient is nonnegative: r!S(k,r) counts all onto labeled words, grouped by their positive occupancy compositions of k into r parts. Each composition has multinomial count at least r! >=2^(r-1) (the r! distinct concatenations of its nonempty constant-letter blocks). Thus all Delta_k>=0. Delta_1=Delta_2=0; the first strict correction is k=3,m>=2. Expanding exp(m(2u+2u^3/3+...)) gives
```
Delta_3(n) = (2/3)(m^3-m)/(n)_6
           = (2/3)(n-6)(n-7)/(n)_5,
Delta_4(n) = (4/3)(m^4-m^2)/(n)_8.
```
In the second line m=n-8. In the first, cancellation of n-5 and evaluation at 8,9 yields the ratio (3*2)/(2*1) * 4/9=4/3, precisely the reported echo.

For any fixed k and r<=k, the positive term (n-2k)_r/(n)_(2k) decreases once n>=4k-1: ratio at n+1 vs n is (m+1)^2/[(m-r+1)(m+2k+1)], at most 1 iff (2k-r)(m+1)>=2kr. For Delta_4 one may apply this at n>=15; its falling-factorial numerator is (4/3)[(m)_4+6(m)_3+6(m)_2]. For n>=18 Delta_3 has drop exactly
```
Delta_3(n)-Delta_3(n+1)
 = 2(n-6)(n-9)/[(n+1)(n)_5].
```
From the paired falling-factor bound of S111b, each Delta_k(n)<=2/n^k. Hence the entire k>=5 tail at n+1 is <=2/[n(n+1)^4]. The displayed Delta_3 drop strictly exceeds this upper bound: equivalently (n-6)(n-9)(n+1)^3>(n-1)(n-2)(n-3)(n-4); for n>=18 the left side is >=n^5/3 while the right side<n^4. Add the nonincreasing Delta_4 term and the nonnegative current higher-degree tail. This proves strict descent for every n>=18. For n<=18 exact integer comparisons of numerator D_n difference divided by n! close the finite gap; the complete differences n=8..18 are
```
8,96,992,10176,108568,1227264,14797840,190625472,2621446152,38410112736,598204533504.
```
The maximum is 992/10!=31/113400. Finally Delta_3=2/(3n^3)-2/n^4+O(n^-5), Delta_4=4/(3n^4)+O(n^-5), and higher shells total O(n^-5), yielding the asymptotic. No tail extrapolation from the first two recorded numbers is used.

Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [polynomial source slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md). The [peer's marked finite/infinite exchangeability split](https://github.com/eliottcassidy2000/each-problem/commit/dbc86359a8692461f7bcc2d03f8efb54be24402d) similarly distinguishes a finite statistic from an infinite law; this proof uses actual positive coefficient bounds and does not claim a deterministic Hamilton estimate.
