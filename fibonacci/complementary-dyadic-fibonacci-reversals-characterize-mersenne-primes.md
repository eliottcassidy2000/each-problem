# Complementary Fibonacci–dyadic reversals characterize a Mersenne-prime subfamily

A new exact consequence of the 63-address comparison. Let r>=2, N=2^(2r)-1, L=2^r-1, R=2^r+1, and F=[[1,1],[1,0]]. Write pi(d)=ord_d(F), the Pisano matrix order (so F^pi=I). The dyadic involution 2^r is +1 on L and -1 on R. The question is when the global Fibonacci half-period is its complementary reversal:
    F^(pi(N)/2) = -2^r I mod N.

**Theorem.** This holds iff r=2, or L=2^r-1 is a Mersenne prime and r=3 mod4. In particular the original r=3 modulus 63 is the first odd-exponent example, not an accidental coincidence. No assertion about the infinitude of this prime subfamily is needed.

## Local order marks

Write k(p)=v_2(pi(p)) for odd primes. For a prime power p^e, k(p^e)=k(p), since the reduction kernel in GL_2(Z/p^e) is a p-group. For p!=5:
- if 5 is a square mod p, F diagonalizes over F_p, and pi(p)|p-1;
- if 5 is nonsquare, its two eigenvalues alpha,beta are conjugates under Frobenius with alpha beta=-1. Thus alpha^(p+1)=-1=beta^(p+1), hence pi(p)|2(p+1) but pi(p) does not divide p+1. Consequently k(p)=v_2(p+1)+1.
At p=5, direct multiplication gives pi(5)=20, and at p=3, pi(3)=8.

Put K=max_(p|N) k(p). If K>=2, the global half-period is scalar at every p^e, with sign -1 exactly when k(p)=K and +1 otherwise. Indeed for lower k the full local order divides pi(N)/2. For equal k, the half-period local matrix is a nonidentity involution with determinant 1 (exponent even), over an odd prime-power ring, and hence equals -I. The involution splits via the idempotents (I±F^half)/2; a nontrivial split with one line of each sign would have determinant -1, while rank two of the -1 space gives -I. CRT now shows that the proposed complementary reversal is equivalent to
    k(p)=K for every p|L, and k(p)<K for every p|R.
For this family K>=2 automatically since 3 divides N.

## Odd r: necessity

If r is odd, then 3 divides R, so K>=4 in a complementary example. For p|L, the order of 2 mod p divides the odd integer r. Hence 2 is a quadratic residue mod p, so p=1 or 7 mod8. Also 5 does not divide L. At p=7 mod8 a split 5 gives k(p)<=1, impossible; hence such primes are inert and k(p)=v_2(p+1)+1=K. At p=1 mod8 an inert 5 gives k(p)=2, impossible; hence these primes split and p=1 mod 2^K.

Therefore every prime factor of L is of one of two marked types:
    p=1 mod 2^K,
    or p=2^(K-1)-1 mod 2^K.
Since L=7 mod8, the second type occurs with odd total multiplicity. Its residue is an involution mod 2^K. Multiplying the prime factors gives L=2^(K-1)-1 mod 2^K. But L=2^r-1; if K<=r this would be -1 mod 2^K, a contradiction. Thus K>r. At least one inert prime p divides L, and p+1 is divisible by 2^(K-1)>=2^r. Since p<=L=2^r-1, p must be L itself, i.e. L is prime. For that prime, 5 is nonsquare exactly when r=3 mod4 (reduce 2^r-1 mod5 and use quadratic reciprocity). This proves necessity.

## Odd r: sufficiency

If L is a Mersenne prime with r=3 mod4, it is inert at 5 and hence k(L)=r+1. The odd r>=3 implies 3|R, so every prime factor p|R is strictly less than 2^r+1. For p not 5, its split bound p-1 or inert half-order divisor 2(p+1) cannot have 2-adic depth >=r+1: in the split case p-1<2^r, and in the inert case depth >=r+1 would require p+1>=2^r, forcing p>=2^r-1, impossible because L does not divide R and R is composite (indeed each p<=R/3). The possibility p=5 is harmless. Thus the p-adic marks satisfy the complementary criterion.

## Even r: exactly r=2

Here 3|L. If a complement exists, K=k(3)=3 and every p|L has depth 3. If 4|r then 5|L has depth 2, impossible. So r=2m with m odd. If m>=3, L has the odd factor 2^m-1=7 mod8. Its prime factors have 2 a square because their 2-orders divide m. At least one is 7 mod8, and that prime has depth at most 1 if split at 5, or at least 4 if inert at 5. Neither is 3. Thus m=1. Directly pi(3)=8, pi(5)=20, pi(15)=40, F^20=11I mod15, and 11=-4 mod15.

## Exact finite checks

The prime-factor criterion was independently checked for every r=2..60 using integer Fibonacci fast doubling, factoring 2^r±1 and dividing their local order candidates by prime factors. Hits were exactly 2,3,7,19,31. The proof above explains the entire pattern, not just this range. The same/local dyadic orientation never appeared in that finite bank; that is not a theorem about all same-orientation cases.

```python
from sympy import factorint,legendre_symbol
from functools import lru_cache
def fib(n,p):
    if not n:return 0,1
    a,b=fib(n//2,p)
    c=a*((2*b-a)%p)%p;d=(a*a+b*b)%p
    return (d,(c+d)%p) if n&1 else (c,d)
def v2(n):return (n&-n).bit_length()-1
@lru_cache(None)
def pi(p):
    if p==5:return 20
    v=p-1 if legendre_symbol(5,p)==1 else 2*(p+1)
    for q,e in factorint(v).items():
        for i in range(e):
            if fib(v//q,p)==(0,1):v//=q
            else:break
    return v
hits=[]
for r in range(2,61):
    L,R=factorint(2**r-1),factorint(2**r+1)
    l=[v2(pi(int(p))) for p in L]
    s=[v2(pi(int(p))) for p in R]
    K=max(l+s)
    if all(t==K for t in l) and all(t<K for t in s):hits.append(r)
assert hits==[2,3,7,19,31]
```

Archive lenses: [signed Pisano matrix period](https://github.com/eliottcassidy2000/each-problem/commit/af7950f8aaa6be3552838f033e33bc7646ecefb2), [dyadic golden Lucas–Mersenne detection](https://github.com/eliottcassidy2000/each-problem/commit/07748a8105317f0fb51ed6317ee50002696a4acc), [doubling prime chain](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41). These connect the two clocks via the actual prime-power CRT signs. This is an exact equivalent computational test for a special Mersenne-prime family; no solution of the Fermat-prime, Mersenne infinitude, Collatz or Chan–Pak problems follows.
