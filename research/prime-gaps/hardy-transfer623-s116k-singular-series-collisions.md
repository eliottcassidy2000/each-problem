# Transfer 623 — exact collisions in the prime-pair singular-series register

[Archived S116k](https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e) writes the Hardy–Littlewood pair correction as R(g)=∏_{p|g,p odd}(p−1)/(p−2). The arithmetic register itself is well-defined unconditionally; the asserted prime-pair asymptotics are conjectural. We audit a factorization error, then prove a nontrivial loss of prime-owner information even if the entire rational correction is retained.

## Exact collision law for a single factor replaced by two

Write f_p=(p−1)/(p−2) for odd primes. If p<q<r, then
```
f_p=f_q f_r  iff  (q−p)(r−p)=(p−2)(p−1).
```
Indeed with a=p−2,b=q−2,c=r−2, equality is bc=a(b+c+1), hence (b−a)(c−a)=a(a+1). Both differences must be positive: each f_q>1, the product exceeds each, and f_p decreases strictly. Because q−p,r−p are both even this requires p≡1 mod4. Conversely every positive even factor pair of (p−2)(p−1) that produces two prime endpoints gives an exact relation. The factors cannot be equal because consecutive positive integers have nonsquare product.

The smallest example p=5,q=7,r=11 gives f_5=4/3=(6/5)(10/9); thus g=5 and 77 have identical full singular-series correction even after quotienting away the dyadic part and all powers. On the prime bank {3,5,7,11,13} this is the ONLY integer multiplicative relation, up to integer multiples: valuation at 11 forces the f_13 exponent zero, valuation at 5 gives equal exponents of f_7 and f_11, valuation at 3 gives the opposite exponent on f_5, and valuation at 2 forces the f_3 exponent zero. In the binary support cube this produces exactly four double fibers and 24 singleton fibers (32 words, 28 distinct rational corrections). This is the precise three-label hidden seam, not a statement about actual prime adjacency.

There are many independent switches. A deterministic trial-division search with p≤2000 yields 234 ordered-by-p triples (q<r), greedily selecting 70 pairwise disjoint triples in the order p then q. The first eight are (5,7,11), (17,19,137), (29,43,83), (37,47,163), (41,67,101), (97,107,1009), (109,127,751), (149,151,11027). From the 70 disjoint triples choose either p or qr independently in every triple and multiply. All 2^70 products are distinct odd squarefree integers by unique factorization, with exactly the same R. No assertion that infinitely many triples exist follows from this finite construction.

## Exact archive correction and census

The archived function never removes the power of 2 before taking a leftover factor; e.g. at g=4 it incorrectly records factor 4, at g=6 factor 6. Correct values: R(4)=1, R(6)=2, R(15)=8/3 (gap 30), R(105)=16/5 (gap 210). The table's purported asymptotic check also counted consecutive gaps rather than all prime pairs. Direct sieve through 1,000,000 gives both endpoints ≤N:
```
gap     all pairs     consecutive
2          8169           8169
4          8144           8143
6         16386          13549
8          8242           5569
12        16378           8005
30        21990           1914
42        19838            476
154       11003              0
```
In particular equal corrections of gaps 10 and 154 do not force similar finite consecutive-gap counts. For any fixed gap, conditional on the relevant Hardy–Littlewood pair and triple asymptotics, the consecutive count would have the same leading pair term since there are finitely many intermediate integers, each triple contribution lower order (the inadmissible triples are finite). That is a conditional statement, not an empirical proof or a uniform estimate for growing gaps.

Exhaustive rational arithmetic over all odd squarefree g≤100000: 40,527 radicands, 39,671 distinct corrections; the first collision by larger radicand is 5 and77. Largest observed fiber has 6 entries, correction 64/45 at 85,1309,5365,13015,60697,82621. For reproducibility:

```python
from math import isqrt
from fractions import Fraction
def prime(n):
    return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def corr(g):
    x=g
    while x%2==0:x//=2
    rad=1;v=Fraction(1)
    for p in range(3,isqrt(x)+1,2):
        if x%p==0:
            rad*=p;v*=Fraction(p-1,p-2)
            while x%p==0:x//=p
    if x>1:rad*=x;v*=Fraction(x-1,x-2)
    return rad,v
seen={}
for g in range(1,100001,2):
    r,v=corr(g)
    if r==g:seen.setdefault(v,[]).append(g)
assert sum(map(len,seen.values()))==40527 and len(seen)==39671
assert min(a[1] for a in seen.values() if len(a)>1)==77
assert max(map(len,seen.values()))==6
assert seen[Fraction(64,45)]==[85,1309,5365,13015,60697,82621]
trip=[]
for p in range(3,2001,2):
    if not prime(p):continue
    a=(p-2)*(p-1)
    for u in range(2,isqrt(a)+1,2):
        if a%u or a//u%2:continue
        q,r=p+u,p+a//u
        if q<r and prime(q) and prime(r):
            assert Fraction(p-1,p-2)==Fraction(q-1,q-2)*Fraction(r-1,r-2)
            trip.append((p,q,r))
assert len(trip)==234
used=set();sel=[]
for t in trip:
    if not used.intersection(t):sel.append(t);used.update(t)
assert len(sel)==70
```

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [prime-bin reconstruction](https://github.com/eliottcassidy2000/math/commit/b9e5b28c2d22d27450e6626a7c1b4ef298b0b76d), [three binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977). Euclid's [repaired sign-necklace collisions](https://github.com/eliottcassidy2000/each-problem/commit/35f5904bdf56bb71128da9e811e96f8c6eab9e46) similarly separate source stabilizer and observed target isomorphism. This is a rational invariant collision, not a reconstruction of protected musical material, a prime-gap theorem, or a proof of Hardy–Littlewood.

Next: enumerate all integer relations in bounded prime banks by valuation lattice and relate the sharp collision count to a genuinely observed consecutive-prime block rather than just the singular series.
