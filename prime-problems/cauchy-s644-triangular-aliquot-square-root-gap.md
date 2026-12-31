# S644: a converse and a square-root gap for triangular aliquot shadows

Actual source: [S644 Vieta/perfect/aliquot carriers](https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57). It gives s(C(2p,2))=3p when p and 2p−1 are prime.

Theorem. For every n>=4, put a=floor(n/2), b=2a−1 if n is even and 2a+1 otherwise, so T=C(n,2)=ab, gcd(a,b)=1. Write L=1+a+b=ceil(3n/2), and s for proper-divisor sum. Then s(T)>=L, with equality iff a,b are both prime. Otherwise

    s(T) - L >= (a+1) sqrt(b).

Thus the two congruence branches detect exactly the prime pairs p,2p−1 and p,2p+1, with a gap of order n^(3/2) to every nonprime-pair triangular row. In particular n=14 and n=21 are not a general equality relation: n=14 is in the first branch and n=21 is not in the second.

Proof. Let u=s(a)-1, v=s(b)-1. Both are nonnegative as a,b>=2, and u=0 iff a prime and v=0 iff b prime. Multiplicativity of sigma on the coprime factors gives

    s(ab) = 1+a+b + (b+1)u + (a+1)v + uv.

If b composite, its largest proper divisor is at least sqrt(b), so v>=sqrt(b). If a composite, u>=sqrt(a), hence the gap is at least (b+1)sqrt(a). This latter quantity is at least (a+1)sqrt(b), because

    a(b+1)^2 - b(a+1)^2 = (b-a)(ab-1) >= 0.

The union of these cases proves both directions and the gap. The scale separation is unconditional. It neither proves infinitely many prime pairs in either branch nor asserts that perfect numbers beyond the classical even ones exist.

## Replay

Direct multiplicative divisor sum over all n=4..20000 gave 19997 exact checks. First exact-floor rows are 4,5,6,7,11,14,23,38,47,59,62,74,83,107,158,167,179,194,227,263. At n=10 (a=5,b=9), the gap 18 attains the stated real square-root bound.

```python
from math import isqrt
def sigma(n):
    s=1
    d=2
    while d*d<=n:
        v=p=1
        while n%d==0:
            n//=d;p*=d;v+=p
        s*=v
        d+=1
    return s*(n+1 if n>1 else 1)
for n in range(4,20001):
    a=n//2;b=n-1 if n%2==0 else n
    g=sigma(a*b)-a*b-(1+a+b)
    u=sigma(a)-a-1;v=sigma(b)-b-1
    assert g==u*(b+1)+v*(a+1)+u*v
    assert (g==0)==(sigma(a)==a+1 and sigma(b)==b+1)
    assert g==0 or g*g >= (a+1)**2*b
```

## Structural transfer

The S643 [prime companion rectangle](https://github.com/eliottcassidy2000/each-problem/commit/5ea282fc3232fc3d3afcdc92e11011aaa8160097) counts a joint condition using marked forms, not mere numerical equality. Here the marked coprime divisor factors give a similar exact product defect, but the scalar proper-divisor sum itself happens to distinguish the two-prime equality branch. [Finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), and [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) are useful lenses for retaining the first nonzero product defect. This is a literal arithmetic theorem independent of the LRC and unit-distance numerology.
