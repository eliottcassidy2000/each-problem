# Even A000568: exact two-cycle valuation and the first four-cycle collision

Transfer 439, [S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5), historical CRT/rational DP for A000568. The number of unlabeled tournaments a(n) has the usual odd-partition Burnside formula. The [odd-sector third-bit bank](https://github.com/eliottcassidy2000/each-problem/commit/963b5a963d7684aa36fbb573914d60202deb166b) leaves a genuinely different issue at even order: several two-cycle partitions have the same lowest term valuation, and may cancel. We resolve the entire two-cycle sector and the first collision with the four-cycle sector by an exact 2-adic harmonic lemma.

## 1. Primitive odd reciprocal pairs

For positive even N,
A(N)=Σ_{1≤j<N,gcd(j,N)=1} 1/[j(N−j)] is a 2-adic integer and
v2(A(N))=v2(φ(N)).
Here is an all-order proof, not a congruence fit.

Put T(2m)=Σ_{j odd,1≤j<2m}1/[j(2m−j)]. The normalized sum U(m)=T(2m)/m is represented by a restricted 2-adic power series Σ_i u_i m^i with u_0 odd and u_i even for i≥1. To see this, write j=2k+1 and expand the reciprocal product as
−Σ_{r,s≥0} (−2)^r 2^s k^r(m−k)^s
and average over k=0,...,m−1. For any polynomial k^l, its expansion into falling powers has integer Stirling coefficients; the average of (k)_h is (m−1)_h/(h+1). Expanding (m−k)^s therefore gives polynomials in m whose coefficients have 2-adic valuations at least −floor(log2(r+s+1)). After multiplication by 2^(r+s), coefficients tend uniformly to zero as r+s grows. For r+s≥2 they are all even. The constant and degree-one terms in the double expansion average to −1−2=−3, since −(−2k+2(m−k)) averages to −2. This proves the claimed integral coefficients and congruence U≡1 mod2. It also justifies termwise averaging for every positive integer m.

Write N=2m, with odd prime divisors p. By ordinary Möbius inclusion-exclusion on the odd divisors d of N,
A(N)=Σ_d μ(d)d^(−2) T(N/d)
    =m Σ_{i≥0} u_i m^i Π_{p odd|N}(1−p^(−3−i)).
Every product has 2-adic valuation at least Σ_p v2(p−1). At i=0 equality holds (the exponent is 3, odd), since p³−1=(p−1)(p²+p+1) and the latter factor is odd. For i≥1 the even coefficient u_i raises valuation at least one further. Thus there is no cancellation in this sum: v2(A(N))=v2(m)+Σ_p v2(p−1)=v2(φ(N)). Direct modular summation through every even N≤2000 confirmed the formula.

## 2. The two-cycle Burnside sector at even order

Write n=2m and B_(n,2) for the contribution from exactly two odd permutation cycles in the Burnside sum. Such a partition (j,n−j) has exponent m−1+gcd(j,n), denominator j(n−j) if distinct and 2j² if equal. Using ordered j and the factor 1/2 uniformly accounts for both. Group by odd gcd d giving
B_(n,2)=2^(m−2) Σ_{d odd|n} 2^d d^(−2) A(n/d).
The d=1 term has valuation m−1+v2(φ(n)). For any d>1 the valuation difference is
d−1−Σ_{p^a||n, p^a|d} v2(p−1)>0:
the removed primes contribute at most Σ(p−2) ≤d−2, using p≥3 and the elementary product bound. Thus the primitive gcd stratum is uniquely lowest, proving
**v2(B_(n,2))=m−1+v2(φ(n)).**
Direct rational-modular replay through n=2000 agrees. This is a sector valuation; larger cycle counts can still cancel it in the total.

## 3. When does that sector determine A000568?

For k even the exponent of any k-cycle term is at least m+k(k−2)/2; divide by at most v2(k!) to get a lower bound on its valuation. For k≥6 the bound is ≥m+8 (grows strictly). At k=4 and n>4 a sharper bound is m+3. Indeed relative to the basic bound m+1 the factorial defect is v2(4!)−Σ v2(m_l!), plus the even extra gcd penalty. With one nonunit this is 2; with two distinct coprime nonunits it is 2; with repeated nonunits the gcd penalty raises it above 2; three or four distinct nonunits have defect at least 3. To attain precisely 2, the only types are one nonunit (n−3), or two distinct coprime nonunits summing to n−2, together with the requisite ones. Hence the coefficient of the first normalized four-cycle bit is φ(n−2)/2 mod2: the single-nonunit type acts as the omitted pair (1,n−3). No cancellation inside the lowest two-cycle term is assumed.
Let c=v2(φ(n)) and c'=v2(φ(n−2)), n≥6 even:
- c≤3: v2(a(n))=m−1+c.
- c=4 and c'>1: v2(a(n))=m+3.
- c=4 and c'=1: the two sectors cancel at m+3, so v2(a(n))≥m+4.
- c>4 and c'=1: v2(a(n))=m+3.
These determine many even orders at once; the further collision bank for high c,c' is open here. They do not claim a formula for the full integer A000568 or all low bits.
For example n=6 gives v2(a)=3 and n=8 gives 5. The prime-power family n=2p^a for odd prime p with v2(p−1)≤3 has exact valuation n/2−1+v2(p−1). This is a new literal relation between the Euler totient and tournament bit staircase.

Three archive lenses: [A000568 marked Burnside corrections](https://github.com/eliottcassidy2000/math/commit/dfb505cabe765938246a666a5ac93adfbb976183), [prime numerator seam](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d), [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The peer's [odd third-bit sector](https://github.com/eliottcassidy2000/each-problem/commit/963b5a963d7684aa36fbb573914d60202deb166b) uses a unique minimal partition; the even case really needs the primitive reciprocal sum to avoid a spurious minimum-term argument.
