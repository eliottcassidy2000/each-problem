# Transfer 917: weighted succession variance has an exact p-adic clock

Source: [kind-pasteur S16d](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d), 2026-03-21. This extends the score-observation variance transfer, not the unrestricted Chan–Pak question.

Let W_n be the sum of 2^a over permutations with no unit descent and a unit ascents, and D_n=W_n−n!. The normalized Hamilton-path variance is D_n/n!.

## Exact identity
Expand a permutation weight as the product over the n−1 named reference edges of (1+I_+−I_-), where the indicators mean the reference edge appears forward/backward. For a selected set of 2k edges, contiguous selected runs must each be coherently oriented, with signed sum 1+(-1)^length. Hence only even runs contribute. Contract the selected runs; there are (n−2k)! permutations. If there are r runs, the positive half-lengths sum to k, and the gaps give binom(n−2k,r) placements. Thus
```
D_n = sum_{1<=k<n/2} sum_{1<=r<=min(k,n-2k)}
      2^r binom(k-1,r-1) binom(n-2k,r) (n-2k)!.
```
The reduced numerator first ceases to be 1 or prime at n=12: 9743981=13·749537. At n=10,11 the numerators are 3121,3523279, both prime by trial division. The earlier plateau 131 is not an enduring prime structure; the arithmetic has an exact local substitute.

## All prime-power rails
Fix modulus p^a and let M be the smallest j with p^a | j!. Put j=n−2k. For n>=M, only j<M of the parity of n survive modulo p^a. On either parity rail, write n=2h+e (e=0 or 1); the term for j and r is an integer-coefficient polynomial in h: k=(n−j)/2 is an integer affine function of h, and the denominator (r−1)! in binom(k−1,r−1) divides j!. The polynomial formula also correctly gives zero for 1<=k<r. Thus D_n mod p^a is periodic with period 2p^a in n on the tail (a divisor may suffice).
For a=1 and p>=5, the minimal period in h is exactly p on each rail: the greatest j<p of the proper parity is p−1 or p−2; its r=j contribution has degree j−1 with nonzero leading coefficient 2^j j!/(j−1)! mod p. All other contributions have lower degree. It is nonconstant as a function on F_p (degree <p), so no nonzero additive translation fixes it. At p=3 the odd rail is constant 2, the even rail has exact period 3.

## Unique dyadic root, not random prime behavior
For odd n>=3, j=1 gives 2, while every j>=3 term is divisible by 4; hence v2(D_n)=1 exactly.

For even n=2h+2, j=2 gives 8h. Define F(h) over the 2-adic integers as the sum of all even j>=2 of the polynomial terms divided by 8, using k=h+1−j/2. For j>=4, every coefficient before division by 8 has valuation at least v2(j!)+1: the factor 2^r/(r−1)! has valuation >=1, and binom(j,r) is integral. Thus every other polynomial belongs to 2Z_2[h], with coefficient valuations going to infinity. The series converges uniformly. It has form F(h)=h+2G(h) with G 1-Lipschitz, so
```
v2(F(h)-F(h'))=v2(h-h').
```
The unique zero alpha exists by lifting the unique root one bit at a time (or contraction h->−2G(h)). For even n>=4 and v2(n!)>=a+2, omitted terms j>=n vanish modulo 2^(a+3) before division by 8. Therefore
```
2^(a+3) divides D_n  iff  (n−2)/2 = alpha (mod 2^a).
```
This is an exact single residue on the even rail for each depth, with explicit onset. It describes divisibility of the unreduced numerator, not divisibility after arbitrary factorial cancellation.

Root residues alpha mod 2^a, a=1..18:
[0,0,0,8,8,40,104,232,488,488,488,2536,2536,10728,10728,43496,43496,43496].
In particular n=18 mod 32 is the first depth-four rail and n=86994 mod 524288 at depth 18.

## Integer replay
```python
from math import factorial, comb, gcd, isqrt
def D(n):
    return sum(2**r*comb(k-1,r-1)*comb(n-2*k,r)*factorial(n-2*k)
               for k in range(1,(n+1)//2)
               for r in range(1,min(k,n-2*k)+1))
def vb(x):
    return (x & -x).bit_length()-1
def gc(x,r):
    a=1
    for i in range(1,r+1): a=a*(x-i+1)//i
    return a
def F(h,a):
    s=sum(2**r*gc(h-j//2,r-1)*comb(j,r)*factorial(j)
          for j in range(2,2*a+9,2) for r in range(1,j+1))
    assert s%8==0
    return (s//8)%(2**a)
roots=[]
h=0
for a in range(1,19):
    if F(h,a): h+=2**(a-1)
    assert F(h,a)==0
    roots.append(h)
for n in range(3,12):
    d=D(n); u=d//gcd(d,factorial(n))
    assert u==1 or all(u%q for q in range(2,isqrt(u)+1))
assert D(12)//gcd(D(12),factorial(12))==13*749537
checks=0
for n in range(4,101,2):
    for a in range(1,16):
        if vb(factorial(n))<a+2: continue
        assert (D(n)%2**(a+3)==0)==(((n-2)//2-roots[a-1])%2**a==0)
        checks+=1
assert checks==673
```
The polynomial root compiler and finite 673 checks are independent of prior simulation. Analogy to the signed parity-lane work: the even-run block sign acts as a selection rule, then the factorial tail cuts off deeper residues; this is stronger than simply associating prime divisors with a topology.
