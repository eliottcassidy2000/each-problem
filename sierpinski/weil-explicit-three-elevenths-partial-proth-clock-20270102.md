# Exact partial Proth certificate at the 3/11 clock (squarefree odd coefficient)

The recent partial-clock and semiprime liar work suggested a threshold n/3, then 3n/10, and a 5/11 semiprime liar exponent. Here is a direct explicit 3/11 certificate, requiring neither an implicit fixed-k constant nor a factorization of the candidate.

**Theorem.** Let k>1 be odd and squarefree, N=k2^n+1. Suppose an integer base B satisfies
    B^(k 2^(a−1)) ≡ −1 mod N
for a≥1 and n≥3a. Put R=2^a and K=k2^(n−3a). If
    R² > 16 k K³,
then N is prime. Equivalently the sufficient inequality is 11a>3n+4log₂(k)+4. In the complementary range R³>N−1, the same clock gives an exact quadratic semiprime test described below. No prime witness is asserted for the five open k.

## Proof

The congruence forces each prime divisor p|N to satisfy p≡1 mod R: the 2-primary part of the order of B mod p is exactly 2^a, since the clock's exponent has 2-adic valuation a−1 and k is odd. N is odd and B necessarily coprime to it. Count prime factors WITH multiplicity.

Our bound implies R>4√k K^(3/2)>K+2. Four factors would give N≥(R+1)^4>KR³+1=N, contradiction. Three factors would be (1+Ru)(1+Rv)(1+Rw), positive u,v,w. Their product uvw<K because N−1=KR³ and every other contribution is positive. In particular u+v+w≤uvw+2<K+2<R (elementary by repeatedly using xy≥x+y−1 for integers≥1). Since n≥3a, expanding modulo R² forces R|(u+v+w), impossible.

Suppose exactly two factors, possibly equal: N=(1+Ru)(1+Rv), 1≤u≤v. Reduction modulo R² gives u+v=Rc for a positive integer c and
    c+uv=RK.
Thus v≥Rc/2, uc<2K. Substituting v=Rc−u gives u²−c divisible by R; set j=(u²−c)/R. We have the exact carries
    K+j=cu,   u²=c+Rj.
Since c<2K/u≤2K<R, j≥0. If j=0 then K=u³, impossible because k is nontrivial squarefree and K has the same odd part. Hence j≥1 and u²≥R.

Now square the first equation and substitute the second:
    j²−c³ = R c²j−2Kj−K².
Let M=K/k=2^(n−3a). Since K<R and M,R are powers of two, M divides R. Therefore M divides the displayed residual. But
    j² ≤ 16K⁴/R² < K/k,
    c³ ≤ 8K³/R^(3/2) < K/k.
The first follows from u<2K, the second from uc<2K and u≥√R; the strict second comparison follows from R²>16kK³ and K≥k. Thus |j²−c³|<M and divisibility forces j²=c³.

This last equality is impossible without hidden asymptotic assumptions. Positive integer solutions have c=z²,j=z³. The equation u²=c+Rj implies z|u and u=z w with w²=1+Rz. Also K+j=cu gives K=z³(w−1). Because K has squarefree odd part k, z must be a power of two. Then (w−1)(w+1)=Rz is a power of two; the only positive w>1 with both consecutive even differences powers of two is w=3. Consequently K=2z³ is a power of two, contradicting odd k>1. This rules out two factors and proves the theorem.

The argument directly uses the common marked modulus R, so no need to find gcd(p−1,q−1) or divide into its valuation sectors. It is a finite certificate even though the actual locations of prime witnesses remain unknown.

## Complementary range (R³>N−1)

With the same clock, N has at most two prime factors counted with multiplicity, since (R+1)^3>N. Put M=(N−1)/R (check R|N−1). If composite, the two factors obey M=u+v+Ruv. Since uv<M/R<R, u+v≤uv+1≤R. Thus s=u+v is the UNIQUE representative of M mod R in {1,...,R}; vprod=(M−s)/R. Check whether vprod≥1 and s²−4vprod is a nonnegative integer square of the same parity as s, giving positive u,v. If so the resulting factors multiply exactly to N; otherwise N is prime. This is the elementary cubic-size partial-factor/discriminant mechanism and is not claimed as a new general primality-test invention. If R does not divide N−1, the marked clock is itself incompatible with primality; the squarefree-k 3/11 theorem uses R|N−1 automatically.

These two checks provide a small deterministic receiver for the common-clock certificates proposed in the ongoing research. They DO NOT guarantee any missing positive term passes such a clock, or shorten the existing external prime search unconditionally. The squarefree hypothesis applies to all six coefficients. The two carry equalities, first a cube and then a square-cube residual, are precisely the boundaries that must be addressed to improve the certificate exponent further.
