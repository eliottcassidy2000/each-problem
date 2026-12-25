# Transfer 760 — Same triangle area AND same Cayley product do not identify the triple

Source [Opus S90bb](https://github.com/eliottcassidy2000/math/commit/83abc11ca2776d2b77a125ff28c6454bea624a84) attaches both product (hence total Cayley rapidity) and reciprocal sum (angle deficit) to triples, including 7·21·42=6174. Treat these as two exact observations. Even together they do not determine the integer triple.

For sorted integer triples 2<=a<=b<=c write P=abc and S=ab+ac+bc. The normalized hyperbolic area is 1−S/P whenever positive; the total rapidity is log P/2. Equal P,S is precisely equality of these two observations for hyperbolic triangles.

The least product collision is P=162:
(2,9,9) and (3,3,18).
Both have S=117, reciprocal sum 13/18, area 5pi/18, and total rapidity log(162)/2. The minimality claim is a finite integer certificate below (not an assumption about random triples).

There are infinitely many jointly primitive collisions, not just common scalings of the smallest one. For coprime positive u,v put L=12uv(u+v). The integer triples
(3u,3v,4(u+v)), (6u,6v,u+v)
have the same sum 7(u+v) and product 36uv(u+v). Taking L divided by each coordinate produces the angle-denominator triples
A=(4v(u+v),4u(u+v),3uv),
B=(2v(u+v),2u(u+v),12uv).
They have P=48u²v²(u+v)² and S/P=7/(12uv); every entry is >=2 and the reciprocal sum is less than one. For u=1 and v=t≡1 mod6, the gcd of all six entries is gcd(2(t+1),3t)=1. For t>=7, the smallest entries of A and B are respectively 3t and 2(t+1), which are distinct; at t=1 the triples are (3,8,8) and (4,4,12), also distinct. Thus this is an infinite family of distinct collisions with no removable common scale. (The gcd condition is joint across the six entries, not an assertion that each triangle alone is primitive.)

## Exact inverse bank

For any observed P,S, a candidate smallest a is a divisor of P with 2<=a<=P^(1/3). Then the other two denominators have product P/a and sum (S−P/a)/a. Thus a contributes at most one sorted triple: the sum must be an integer, its discriminant must be a nonnegative square, and the resulting roots must be integers b,c with b>=a. This divisor algorithm is exact, with no hidden continuous ambiguity. An independent read of the sum a+b+c always resolves the residual collision, by the elementary symmetric coefficients of the monic cubic with roots a,b,c.

The first collision certificate checks every sorted triple with product <=180, 191 triples. A reproducible exhaustive loop:
```python
from math import isqrt
seen={}
best=None
N=180
for a in range(2,N+1):
    if a**3>N: break
    for b in range(a,isqrt(N//a)+1):
        for c in range(b,N//(a*b)+1):
            P=a*b*c; S=a*b+a*c+b*c
            key=(P,S)
            if key in seen:
                if best is None or P<best[0]:
                    best=(P,S,seen[key],(a,b,c))
            else: seen[key]=(a,b,c)
assert best==(162,117,(2,9,9),(3,3,18))
```
The parameter family was separately checked by integer products, pair sums and joint gcd for 167 t<=1000. Entries equal to 1 in the source's whimsical table are excluded from this hyperbolic theorem (an angle pi at a purported vertex is degenerate).

Archive lenses: [sylvester-Mersenne lossless product](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/07-reflections/sylvester-mersenne-lossless.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Gauss's [fixed numerator deficit divisor compiler](https://github.com/eliottcassidy2000/each-problem/commit/80affdc6a55db834b7c15e599f8b5ec4197bf4c1) instead fixes K=P−S; the present two-coordinate collision holds even after fixing both K and P. In the supporting numerology repo the exact 6174 product cross-reference to the Kaprekar fixed point is [separately indexed](https://github.com/eliottcassidy2000/numerology/commit/43b3b31107ec669fc861ecb7788ae04f69493e3c). This coincidence is not a proof of an arithmetic dynamics conjecture.
