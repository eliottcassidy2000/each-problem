# A 3/11 prime-divisor order-height fence for odd noncube Proth coefficients

For an odd positive integer k which is not a cube, put L=ceil(log_2(2k)). Assume n>=22L and N=k 2^n+1 is composite. Then every prime divisor p of N has
```
11 v_2(p-1) <= 3n+4 log_2(k)+4.
```
The same holds for any proper nontrivial divisor, not just a prime. In particular its 2-primary multiplicative-order height is at most this bound. This extends the preceding 1/3 and 2/7 bounds by a second simultaneous carry in the exact product identity. It does not prove the existence of a Fermat return, a prime exponent, or Sierpinski minimality.

## First product and first carry

Let h=v_2(p-1). First h<n: if h>=n then both p and N/p are 1 mod 2^n, because p is a unit modulo 2^n. As each is >1 they are at least 2^n+1, contradicting N=k2^n+1<2^(2n). Since h<n, both factors have exactly valuation h after subtracting 1. Write the smaller odd coefficient a and the larger A0 so N=(1+a2^h)(1+A0 2^h), with 1<=a<=A0 odd. The exact equation is
```
k2^n = 2^h(a+A0)+2^(2h)a A0.
```
If 2h>n, then a+A0 is divisible by 2^(n-h), hence a+A0>=2^(n-h), and a A0>=a+A0-1. Dividing by 2^n yields k>=1+2^h-2^(2h-n)>=1+2^(h-1), since h<n. This contradicts n>=22L and h>n/2. So 2h<=n.

Now a+A0 is divisible by 2^h. Write d=n-3h and K=k2^d, possibly rational temporarily. Since A0>=2^(h-1), the product equation gives a<=2K. Put P=1+a2^h. From P|N and a2^h=-1 mod P we get, by multiplying the product residue by a³, P|(a³-k2^d) if d>=0; if d<0, P|(2^(-d)a³-k). The latter expression is odd for d<0, and equality at d=0 would make k a cube. For d<=0 the nonzero difference forces 2^h a<P<=max(2^(-d)a³,k), and hence 2^h<4k² since a<=2K; but h>=n/3>2log_2 k+2. Thus d>=1.

For d>=1 the same congruence is nonzero and gives 2^h a<P<=max(a³,K), hence 2^h<4K². This recovers 7h<2n+2log_2 k+2; in particular d>(n-6log_2 k-6)/7>2 under n>=22L.

## Second carry

Suppose, towards contradiction, 11h>3n+4log_2 k+4, equivalently 2h>3d+4log_2 k+4. It also gives h-d=4h-n>log_2 k+2 by the n cutoff. Thus K<2^h<P, and
```
b=(a³-K)/P
```
is a positive odd integer: its numerator cannot be negative of magnitude >=P and cannot vanish. Introduce the second integer carry
```
c=a²-b2^h = (K+b)/a.
```
The latter expression is positive, and c is odd. Since a²>b2^h>=2^h, we have a>2^(h/2). Therefore
```
0 < b < a²/2^h <=4k² 2^(2d-h),
0 < c < k2^(d-h/2)+2k2^(d-h) <=2k2^(d-h/2).
```
The asserted forbidden range forces b²<2^d and c³<2^d: for the latter use h>1.5d+2log_2 k+2, giving c³<2^(3d-1.5h+3+3log_2 k)<2^(0.75d)<2^d.

The two marked equations combine EXACTLY:
```
(K+b)² = b c² 2^h+c³.
```
Reduction mod 2^d, using h>d, gives b²=c³ mod 2^d. Both positive values are below 2^d, so b²=c³ literally. Unique factorization gives b=t³,c=t² for a positive odd integer t. Substitution and cancellation give
```
k²2^d+2kt³ = t^7 2^(h-d).
```
The left side has 2-adic valuation exactly 1 because d>=2 and k,t odd; the right side has valuation h-d>=2. Contradiction. This proves the fence.

All five remaining candidate coefficients 21181, 22699, 24737, 55459, 67607 are odd noncubes, as is immediately verified between consecutive integer cubes. The theorem excludes a broader high-height interval in any hypothetical composite Fermat return, with explicit n cutoff. A remaining proof obligation is forcing an actual primality witness rather than merely excluding many possible composite orders. No finite-cover, independence, or heuristic prime-distribution assumptions are used.
