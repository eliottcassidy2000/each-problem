# First prime-power collision with the second exponent moment marked

For a prime p and a fixed exponent e, compare partitions of e into positive exponents j. Keep the number of parts, the sum of p^j over parts, and the sum of j². The first e with two different partitions having all three observations equal is **9p+12**. In the product–sum interpretation each part j is a nonunit factor p^j; add the same number of unit factors on both sides if total additive sum must equal the target p^e. This is a partition theorem about a specified prime power.

One witness is the difference polynomial
```
D = (X-p)(X-2X²+2X⁴-X⁵)
  = -pX+(2p+1)X²-2X³-2pX⁴+(p+2)X⁵-X⁶.
```
The bracket is X(1-X)^3(1+X): the root at 1 keeps the count and the first two moments, and D(p)=0 keeps the sum of powers. Each sign side of D has 3p+3 parts and weighted degree 9p+12. Its additive sum is at most (3p+3)p^6 < p^(9p+12), so padding by ones is legitimate.

For a general collision cancel common parts and let D be its signed histogram. Put D=(X-p)A. Monic division gives integral coefficients, and since p!=0,1, the root conditions give A(0)=A(1)=A'(1)=A''(1)=0. Write W=sum j|a_j| and U=sum |a_j|. Positive and negative parts of A are disjoint partitions of W/2 having equal count and sum of squares. The only such pair through mass nine is the pair (1,4,4),(2,2,5), at mass nine. Hence either W=18 and the displayed witness is forced up to sign, or W>=20. This small assertion is also checked in the replay.

Weighted reversal of the triangle inequality gives
```
2e >= ||D||_w >= pW-(W+U) >= (p-2)W.
```
For p>=37 and W>=20 this exceeds 18p+24. For 3<=p<=31 it suffices to enumerate A through fixed mass floor((18p+24)/(2(p-2))), at most 39. For p=2 enumerate D's original partition keys at exponent 29: padding both partitions by one exponent-1 part propagates any smaller collision to 29. The finite checks below independently reproduce the lower bound. Compare the [unmarked product–sum tariff](https://github.com/eliottcassidy2000/each-problem/commit/64cbbd7e8a490922d79947dc1df3e682918c6e48), where the repeated root condition is weaker. The [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) suggests recording the joint moments rather than separate witnesses for each.

```python
from collections import defaultdict
def partitions(n, lo=1):
    if not n:
        yield ()
    for a in range(lo,n+1):
        for rest in partitions(n-a,a):
            yield (a,)+rest

def pairs(n):
    buckets = defaultdict(list)
    for a in partitions(n):
        k = (len(a),sum(j*j for j in a))
        for b in buckets[k]:
            if set(a).isdisjoint(b):
                yield a,b
        buckets[k].append(a)

assert [(n,a,b) for n in range(1,10) for a,b in pairs(n)] == [(9,(2,2,5),(1,4,4))]
def norm(p,a,b):
    d=defaultdict(int)
    for sign,part in ((1,a),(-1,b)):
        for j in part:
            d[j]-=sign*p
            d[j+1]+=sign
    return sum(j*abs(v) for j,v in d.items())
for p in (3,5,7,11,13,17,19,23,29,31):
    m=(18*p+24)//(2*(p-2))
    assert min(norm(p,a,b) for n in range(1,m+1) for a,b in pairs(n)) == 18*p+24
seen=set()
for a in partitions(29):
    k=(len(a),sum(j*j for j in a),sum(2**j for j in a))
    assert k not in seen
    seen.add(k)
assert len(seen)==4565
```
