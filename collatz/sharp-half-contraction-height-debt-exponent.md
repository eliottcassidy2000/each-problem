# Sharp weight exponents for half-contraction on the Collatz 3-unit basin

Use the shortcut T and absorb {1,2} as one root. Work on positive 3-units that reach the root. Let D(n) be the nonnegative maximum of 7 times the number of odd departures minus 4 times the number of steps, over prefixes before absorption. Off the root the recursion is D(n)=3+D(Tn) at odd n and D(n)=(D(Tn)-4)_+ at even n. Set a*=7/(3-4 log_2(3/2)) and b*=(a*-1)/4.

**Claim.** Among weights uniformly comparable to n^a 2^(bD(n)), with a,b nonnegative, whose one-step contraction factor is 1/2, the least possible a is a*. It is attained with b=b*. The metric is max of the two weights at different points, zero on the diagonal, with zero root weight.

## Sufficient and attained

Every n>2 in this basin reaches 4 before entering the root. Stop at its first 4 and let C(n) be the product of 1+1/(3x) over all odd departures in that segment (C(4)=1). The segment is simple, so the [archived all-order reciprocal certificate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-collatz-all-order-one-extra-halving-contraction.md) gives 1 <= C(n) < 4, uniformly. Set H(n)=n C(n). The exact ratio H(Tn)/H(n) is 1/2 on an even edge not entering the root, and 3/2 on an odd edge: the current odd factor is exactly the quotient between the actual affine and homogeneous multipliers. Thus U(n)=H(n)^a* 2^(b*D(n)) has even ratio at most 2^(-a*+4b*)=1/2 and odd ratio exactly (3/2)^a* 2^(-3b*)=1/2. The metric is proper and complete because U(n)>=n^a* off the root. The bound on the correction is 4^a*.

## Necessary

There are 3-unit terminating starts y with arbitrarily long all-odd initial runs of length k. For instance choose e=3^(k-1) or 5 times that, so q=(2^e+1)/3^k is integral and a 3-unit by LTE. The two choices change q mod 3 by a factor 2 (factor the fifth power at -1), so choose the one making y=2^k q-1 a 3-unit. Its first k steps lead to 2^e and strictly grow. Consequently D(y)-D(T^k y)=3k, while T^k y/y>=(3/2)^k. For any fixed bounded multiplicative correction, a contraction over such runs forces 3b-a log_2(3/2)>=1 by taking k to infinity.

For any m choose such a y with D(y)>=4m and consider m even steps from 2^m y to y. The debt increases by exactly 4m while physical height drops by the factor 2^m. A bounded multiplicative correction therefore forces a-4b>=1. The two inequalities yield a>=a*, with b=b* forced at equality.

## Scope

This attains the endpoint within the marked height/debt weight class. It does not construct an arithmetic height coordinate on unknown components, certify global finiteness of debt, or prove Collatz. A local weight need not be specified on an unknown basin to verify this exact statement on the actual terminating basin.
