# Corpus34: full perfect-number classification and exact square-sum / Chan–Pak equivalence on the sevenfold ladder

Source: user-supplied convo.md passage34 lines15462–16048 (adjacent pairs (3,4),(10,11),(31,32), perfect values6,496, Fibonacci55, signed Collatz affine recursion, and square-sum routes). The corpus's even-perfect argument extends to **all** perfect numbers; the apparent mismatch of square-sum and Hamilton observers disappears on the ladder once one asks for endpoint-confined connectivity, not exactly three edges.

Let t_j=7·3^j, a_j=(t_j−1)/2, b_j=(t_j+1)/2, j≥0. Their triangular product N_j=a_j b_j/2=(t_j²−1)/8.

## All perfect products, even and odd

If N_j is even perfect, Euclid–Euler gives N_j=2^(m−1)(2^m−1)=T_(2^m−1) with Mersenne prime2^m−1. Triangular indices strictly increase, so a_j=2^m−1 and 7·3^j=2^(m+1)−1. If j=0, this gives m=2. If j>0 then m+1 is even (divisibility by3 forces even exponent). Write m+1=2r. The factors 2^r−1,2^r+1 are coprime odd integers differing by2. Since m≥2, in the even exponent case r≥2, so both factors exceed1. The factorization of their product 7·3^j forces one to be7, the other3^j. Their difference gives 3^j=9 or5; only9 is possible. Hence j=2, r=3,m=5. Both candidates are genuinely Mersenne-prime values.

For odd j, t_j≡5 mod8, so a_j≡2 mod4 and b_j≡3 mod4. Then N_j=(a_j/2)b_j is odd, with coprime odd factors. Any odd perfect integer has Euler form p^(4u+1) s² with p≡1 mod4 and gcd(p,s)=1; in particular **every unitary divisor** (a divisor coprime to its complementary factor) is 1 mod4. For completeness the Euler form follows from v2(σ(N))=1: precisely one prime-power exponent is odd; that prime and exponent are both 1 mod4 or the prime-power divisor sum would have valuation≥2. All other prime powers are even exponent. Since b_j is a unitary divisor and 3 mod4, odd perfection is impossible. At even j, N_j is even (t_j≡7 mod8) so the previous case is exhaustive.

**The only perfect N_j, of either parity, are 6 and496**, at j0 and2. No assumption about nonexistence of odd perfect numbers is used. In fact no odd perfect triangular number can have index a≡2 mod4, by the same unitary divisor a+1 (a≡5 mod8 is also forbidden, using unitary divisor (a+1)/2). Thus a triangular odd perfect number, if any exists, has index a≡1 mod8.

By [Luo Ming's exact triangular Fibonacci theorem](https://fq.math.ca/Scanned/27-2/ming.pdf), the only positive Fibonacci triangular numbers are 1,3,21,55; since this ladder begins 6,55,496 and strictly increases, its only Fibonacci product is55 at j1. Consequently the three rungs 6,55,496 exhaust the perfect-or-Fibonacci products of the entire infinite ladder.

## Exact endpoint-confined square-sum distance

Let G_j be the undirected square-sum graph with vertices 1,...,b_j, distinct vertices adjacent when their sum is a square. Then
**dist_Gj(a_j,b_j)=∞ for j=0,1; =4 for j=3,5; =3 for every other j≥2.**

Proof of lower bounds:
* At j0 the component containing a=3 is {1,3} and does not contain4. At j1 the component containing a=10 is {1,3,6,8,10}, not containing11. These can be checked by the only permitted square sums up to 2b.
* At all j, t_j is nonsquare, so the endpoints are not adjacent. A common neighbor would give two positive squares differing by one, impossible.
* A length-three path a→x→y→b would give a+x=u², x+y=v², y+b=w², hence u²+w²−v²=t_j. In the confined interval, u² from a+1 to a+b and w² from b+1 to2b. For j3 (a94,b95), u,w∈{10,11,12,13}; for j5 (a850,b851), u,w∈{30,...,41}. Direct square testing gives no valid distinct-vertex path in either case. Reproducible exact check:
```python
from math import isqrt
for j in [3,5]:
    t=7*3**j
    a,b=(t-1)//2,(t+1)//2
    good=[]
    for u in range(isqrt(a)+1,isqrt(a+b)+1):
        for w in range(isqrt(b)+1,isqrt(2*b)+1):
            x,y=u*u-a,w*w-b
            s=x+y
            if isqrt(s)**2==s and len({a,b,x,y})==4:
                good.append((u,w,x,y))
    assert not good
```

Upper bounds:
* At j2 the path (31,5,4,32) has squares 36,9,36.
* At j3 a length4 path is (94,6,10,26,95), with squares100,16,36,121.
* At j5 a length4 path is (850,50,146,110,851), with squares900,196,256,961.
* At j7 the path (7654,810,4666,7655) has square-root word (92,74,111).

For an odd-length confined path from a_j to b_j with every internal vertex strictly between1 and b_j−1 inclusive, lift all vertices v_i by v_i' = 9v_i+4(−1)^i (starting i=0 at a). The new endpoints are a_(j+2)=9a+4 and b_(j+2)=9b−4. Each edge sum is multiplied by9 and remains square. Positivity and the upper bound follow from 1≤v_i≤b−1 for interior sites and maximum offset4. Distinctness is retained because different integers initially differ by≥1 and the largest possible offset difference8 is <9. Hence the j2 route lifts to every even j≥2, while j7 lifts to every odd j≥7. Together with the two explicit length4 paths and lower bounds this proves the distance formula.

The exact square-sum connectivity acceptance pattern on this sevenfold ladder is therefore j≥2, which coincides with ordinary Chan–Pak attainability on the same ladder: H7,H21 impossible; H63 attained; adjoining C3 multiplies H by3. The stronger self-converse height threshold from [the exact sevenfold fiber theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/97038346c3ad18043fbd00eddcf759416f3bbe19) starts at j3, and **does not coincide** with this square-sum acceptance as it excludes j2. This is an equivalence on one named infinite family, not a proof of ordinary Chan–Pak or a global square-sum characterization.

Three archive roots: [7/21/63 square-sum and Zsigmondy ladder](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md), [marked 21–63 Zsigmondy lift](https://github.com/eliottcassidy2000/math/blob/main/research/zsigmondy-six-primitive-power-and-marked-21-63-lift.md), [55/level11 Fibonacci operator](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore55_level11_signed_fibonacci_diagonals_20261201/README.md). This takes the archive's three-edge route and even-perfect observation literally, then changes the observer to its full distance and unitary divisor constraints. In particular no inference about later Fermat primes follows.
