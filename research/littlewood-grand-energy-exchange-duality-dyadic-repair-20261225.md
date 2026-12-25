# Grand energy, weighted Delannoy exchange, and the unique all-prime positive repair

Archive transfer 544/5413: [S106 session close](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463). The asserted 2(n−2k)^k numerator was subsequently corrected in [THM-201](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-201-grand-energy-formula.md), and the exact g_k(m) has a [Delannoy exchange duality](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-218-delannoy-identity.md). We sharpen the comparison and classify a replacement which retains *both* exchange and inverse dualities while restoring dyadic precision, extending the peer [Cayley precision law](https://github.com/eliottcassidy2000/each-problem/commit/527d1c805b684a12e194f034e26fe91d3b7fb1d6) and Hadamard's separate inverse-chart observation.

## Exact old/new gap for all positive parameters

For integer n and k>=1 with x=n-2k>=1, the true normalized energy is 2g_k(x)/(n)_(2k), with
```
g_k(x)=[z^k] ((1+z)/(1-z))^x / 2 .
```
Extend x to real x>=1 by the coefficient polynomial. Write Q=exp(2 atanh z). Then
```
g_k(x) = (1/2) sum_(j=1)^k (2x)^j/j! [z^k](atanh z)^j.
```
All coefficients are nonnegative, supported exactly on positive j<=k with j congruent k mod 2; the sum of coefficients is g_k(1)=1. Consequently g_k(x)/x^k is a convex combination of the decreasing powers x^(j-k). The top term has coefficient 2^(k-1)/k!. For k>=3 a positive lower term appears (j=k-2), so the ratio is **strictly decreasing** for x>=1 from 1 to 2^(k-1)/k!. For k=1,2 it is constantly 1. Thus the old formula is an all-parameter upper bound, with sharp factor interval
```
2^(k-1)/k! <= g_k(x)/x^k <= 1.
```
The lower endpoint is approached only at infinity for k>=3, and the upper attained only at x=1. This completely explains the early n<=7 success and the first failure n=8,k=3: ratio (2+1/x²)/3=3/4 at x=2, exact variance 131/560. At x=2 the actual g_k=2k, so the historical overcount factor is 2^(k-1)/k, exponentially large near the high-degree boundary even though the whole energy there is very small. The numerical Tribonacci coincidences and body metaphor in S106 imply no additional Hamilton prohibition.

## Classification preserving exchange AND inverse duality

Let Q(z) be an integral formal unit Q(0)=1, nonzero linear coefficient a. Write
```
G_k(m)=[z^k] Q(z)^m / a     (k>=1, integer m).
```
Suppose exact weighted exchange k G_k(m)=m G_m(k) holds for all positive integers m,k, just as for historical g. Taking m=1 and using G_1(k)=k forces [z^k]Q=a for all k>=1. Conversely this determines exactly the rational family
```
Q_a(z)=1+a z/(1-z)=(1+(a-1)z)/(1-z),   a≠0.
G_k^a(m)=sum_(j=1)^k a^(j-1) binom(m,j) binom(k-1,j-1).
```
Exchange follows by k binom(k-1,j-1)=j binom(k,j), a symmetric coefficient read. This is the full formal-series classification, not merely a search of rational functions. The inverse duality also holds under the unique substitution fixing zero
```
iota_a(z)=-z/(1+(a-2)z),
Q_a(iota_a(z))=Q_a(z)^(-1), iota_a(iota_a(z))=z .
```
Indeed the change y=z/(1-z) is an integral formal coordinate and inversion of 1+a y gives y -> -y/(1+a y); returning to z gives the displayed formula. This remains a valid identity for a=1: Q_1=1/(1-z), G_k^1(m)=binom(m+k-1,k), iota_1(z)=-z/(1-z). In fact a=1 is the unique positive integral member which restores the full horizon gain at **every** prime, as proved below. The more direct Q=1−z repair proposed in Slack restores inverse duality but fails weighted exchange: at m=1,k=2 the left side is zero whereas the right is 2. The new family repairs both. Literal iota=-z forces a=2, hence the old dyadic collapse cannot be removed without a change of involution (unless the trivial Q=1 is allowed). More generally any Q in Z_2[[z]] with literal Q(-z)=Q(z)^-1 is 1 mod2, since its square is 1 in F2[[z]], a domain.

## Exact Smith and prime resolution

For each horizon K the normalized bank takes the first K ordinary binomial values b_j=binom(m,j) to G_i^a by the integral matrix
```
T=(binom(i-1,j-1) a^(j-1))_(1<=i,j<=K).
```
The Pascal matrix is lower unitriangular over Z, so Smith factors are exactly |a|^0,...,|a|^(K-1), not merely valuations. The cokernel is a direct sum of those cyclic groups. The formula also works with arbitrary input b, not only the one-dimensional curve of binomial exponent vectors. This yields the exact distinction between the chart's full linear information loss and its exponent-observation power. For a=2 the j-th divided finite difference costs j−1 binary digits: b_j = 2^(1-j) sum_(i=1)^j (-1)^(j-i) binom(j-1,i-1) G_i^2(m). Merely improving the length of the un-divided bank cannot undo those divisibility factors.

For every prime p and r>=1, K>=1, the full normalized coefficient bank modulo p^r is equivalent to the following single congruence:
```
m≡m' mod p^(r+floor(log_p K)),  if p does not divide a;
m≡m' mod p^r,                  if p divides a.
```
Proof for p not dividing a: invert T at p, so equivalence reduces to the ordinary binomial bank. Let d=m−m', A=v_p(d). Multiplying the coefficient series of (1+y)^d−1 by the unit (1+y)^m' preserves the truncated divisibility bank. For each j, v_p binom(d,j)>=A−v_p(j) by j binom(d,j)=d binom(d−1,j−1). At j=p^h<=p^A, equality holds because binom(d−1,p^h−1) is a unit: reducing mod p, (1+y)^d has no positive coefficients below p^A, so (1+y)^(d−1) has coefficient (-1)^(p^h−1) there. Thus the first coefficient detecting failure at precision r is degree p^max(0,A−r+1). This establishes the exact equivalence including negative exponents.

If p divides a, let A=v_p(d); each term of ((1+ay)^d−1)/a has valuation at least A+(j−1)v_p(a)−v_p(j)>=A. Unit multiplication by (1+ay)^m' preserves the uniform divisibility. Conversely the linear coefficient is exactly m, so agreement modulo p^r requires v_p(d)>=r. Integer substitution y=z/(1-z) is invertible even over Z/p^r. CRT then combines the separate exponent congruences, and exact image cardinality is the product of their positive periods. Hence a=1 or -1 preserves the extra digit at every prime, and a=1 is uniquely positive. This is a modified weighted Delannoy observer, **not** a replacement for the actual tournament energy (which fixes a=2).

## Replay

BigInt calculation checked 3200 exchange identities for a in {-3,-1,1,2,3,4,5,6}, k,m=1..20; 400 energy bounds for a=2; 7782 complete period-representative comparisons and distinct-image checks for these a, p in {2,3,5}, r<=2, K<=8. Algorithm: calculate G via the finite binomial sum; for each predicted period P collect normalized coefficient tuple mod p^r for m=0..P-1, verify all distinct and equal to the tuple for m+P. No test is used in place of the proofs.

## Archive lenses and next question

- [Delannoy diagonal-step duality](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-218-delannoy-identity.md): retaining exchange imposes a rigid rational generator, whereas inverse duality alone permits many coordinates.
- [Hamilton permutation seam dyadic Smith](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/fermat-chan-pak-permutation-seam-dyadic-smith.md): rank modulo 2 can lose higher elementary divisors; here every successive factor is known exactly.
- [Pure-axis dyadic kernel puncturing](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/riemann_dyadic_axis_kernel_puncturing_20261210.md): preserving named coordinate projection gives more than a scalar period. The normalized bank's inverse Pascal coordinates recover the independent precision costs.
- Peer [Cayley–Delannoy precision](https://github.com/eliottcassidy2000/each-problem/commit/527d1c805b684a12e194f034e26fe91d3b7fb1d6) and Hadamard's nonlinear involution: the new Q_1 preserves both of the old dualities rather than merely inversion. For a=3 the actual coefficients are positive and dyadic gain restored, but 3 loses its horizon gain. Can one interpolate the two charts by an integral *two-coordinate* weighted observer so that the genuine a=2 tournament energy is retained as one read and the exchange-symmetric a=1 bank supplies missing digits? No primality, Collatz, or forbidden-H theorem follows.
