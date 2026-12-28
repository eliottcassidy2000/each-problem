# Odd A000568: eight-bit recursion and the delayed five-cycle sector

**Scope.** Exact for every odd n≥5. This extends the third-bit odd rail to eight bits of the actual unmarked count; not a finite-orientation enumeration, nor the whole sequence or a proof of Gilbreath.

Let U(n)=T(n)/2^((n−1)/2), with T(n) the number of unlabeled tournaments. In the following formulas all odd denominators are inverted modulo 256. Let C(s) count triples of *distinct* positive odd pairwise-coprime parts with sum s. For each distinct triple a<b<c summing to n, let g=gcd(a,b)+gcd(a,c)+gcd(b,c).

The exact formula is

    U(n) = 1/n + 2/(n−2)
           + Σ_(a<b<c, g≤7) 2^(g−1)/(abc)
           + Σ_(a∈{3,5,7}, b=n−2a>0, b≠a, e<8) 2^e/(a²b)
           + 128[n=9] + F(n) + 128 C(n−2)    (mod 256),
    e = a+2 gcd(a,b)−2,
    F(5)=32/15; F(n)=32/[3(n−4)] for n≥7.

In particular, the only possible distinct-triple patterns g≤7 are all coprime; exactly one gcd 3; exactly one gcd 5. Two gcd-3 pairs would force the third to be divisible by 3. There are no partitions with seven or more cycles at this precision.

## Proof

A permutation with even cycle length cannot fix a tournament: the antipodal pair on that cycle is reversed by a power. For an odd-cycle partition λ=(a₁,...,aᵣ) of n, internal unordered pair orbits number (n−r)/2, cross-cycle pair orbits number Σ gcd(aᵢ,aⱼ). No reversals occur on odd orbit lengths. Burnside therefore gives its normalized contribution

    2^(Σ gcd − (r−1)/2) / (∏ aᵢ ∏ m_d!),

where m_d are part multiplicities. The 2-adic valuation is v=Σ gcd−(r−1)/2−Σv₂(m_d!). For r≥7, Σv₂(m_d!)≤r−1, so v≥(r−1)(r−3)/2≥12. All such terms vanish modulo 256. (The same general estimate provides an all-precision cutoff.) Thus only r=1,3,5 need inspection.

For r=1 contribution 1/n. For r=3, distinct parts have v=g−1; only g≤7 survives. For two equal parts a, other b, v=a+2gcd(a,b)−2; when a=1 contribution 2/(n−2), otherwise a≤7. For three equal parts a, v=3a−2; a=3 is the sole survivor for n≥5, one contribution 128 modulo 256.

For r=5 baseline v≥8−Σv₂(m_d!), and the factorial valuation is at most 3. Any repeated nonunit a≥3 increases Σgcd by at least 2, so survival would require factorial valuation 3 and hence at least four equal parts (or all five). Four repeated nonunits increase Σgcd by at least 12, impossible. Thus only repeated ones. Five ones (n=5) give 32/15. Four ones and a single b=n−4>1 give 32/(3b). Two or three ones have factorial valuation 1; to survive, all other parts must be distinct and pairwise coprime. Each surviving term has valuation 7 and contributes exactly 128. Removing *two* copies of 1 gives a bijection of these five-cycle partitions with the C(n−2) distinct coprime triples. This proves the formula.

## Recursive consequence

The archived three-bit identity gives C(s) mod 2 = (U(s)−s−2(s−2))/4 mod 2 for odd s≥5, interpreted with the numerator modulo 8. C(3)=0. Therefore the first new five-cycle sector beyond the universal F(n) is a **delayed third-bit read**, lifted five places to the eighth bit. No additional five-part enumeration is necessary. There is still a new named triple-gcd and product-residue bank; low bits alone do not determine all higher ones. In particular this is not a prime adjacency constraint.

## Exact replay

The following Python replay enumerates odd *partitions*, not tournaments, and compares the direct normalized Burnside sum against the formula over odd orders 5–79 (393081 partitions; no floating point).
```python
from math import gcd, factorial
from collections import Counter
M=256
def inv(x): return pow(x,-1,M)
def parts(n, lo=1):
    if n==0:
        yield ()
    for a in range(lo,n+1,2):
        for tail in parts(n-a,a): yield (a,)+tail
def direct(A):
    e=sum(gcd(a,b) for i,a in enumerate(A) for b in A[:i])-(len(A)-1)//2
    z=1
    for a in A: z*=a
    for c in Counter(A).values(): z*=factorial(c)
    while z%2==0: z//=2; e-=1
    assert e>=0
    return (pow(2,e,M)*inv(z))%M
def triples(s):
    for a in range(1,s,2):
        for b in range(a+2,s,2):
            c=s-a-b
            if c<=b: break
            yield a,b,c
def C(s): return sum(gcd(a,b)==gcd(a,c)==gcd(b,c)==1 for a,b,c in triples(s))
def fast(n):
    x=inv(n)+2*inv(n-2)
    for a,b,c in triples(n):
        g=gcd(a,b)+gcd(a,c)+gcd(b,c)
        if g<=7: x+=2**(g-1)*inv(a*b*c)
    for a in (3,5,7):
        b=n-2*a
        if b>0 and b!=a:
            e=a+2*gcd(a,b)-2
            if e<8: x+=2**e*inv(a*a*b)
    return (x+128*(n==9)+(32*inv(15) if n==5 else 32*inv(3*(n-4)))+128*C(n-2))%M
count=0
for n in range(5,80,2):
    vals=[direct(a) for a in parts(n)]
    count+=len(vals)
    assert sum(vals)%M==fast(n)
assert count==393081
```
First eight values n=5,7,...,19 are 3,57,195,113,159,149,203,17.

## Archive bridges

- [Hadamard's distinct coprime triple third-bit source](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-a000568-third-normalized-bit-coprime-triples.md): this same count unexpectedly reappears in the old five-cycle sector after two unit loops are discarded.
- [Cubic digit compression and parity-dual triples](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/parity_dual_cube_digits_singer_13_26_20261204/README.md): the multiset observer retains a higher power moment but loses the oriented word; here removing two fixed loops does preserve the actual named gcd triples.
- [Hardy's cycle-peeling divisor-state chart](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hardy-a000568-cycle-peeling-dynkin-level11.md): a new unit loop has cross gcds exactly one, so multiplicity valuation, not a scalar fixed-count extrapolation, prices its contribution.
- [Nemenyi's even rail all-precision two-cycle kernel](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/nemenyi-a000568-sixth-bit-two-cycle-modular-kernel.md): this is the odd counterpart with a genuine five-cycle feedback. A next target is analogous all-precision arithmetic triple kernels, keeping named gcd and product residues separately.
