# Prime cubic-floor square classification via the real quadratic unit

For odd prime p and 0<=j<(p−1)/2, put
S_p(j)=floor(((p−1)/2−j)^3/p)+floor(((p+1)/2+j)^3/p).
The paired-floor identity gives 1+S_p(j)=(p²+3q²)/4 where q=2j+1, 1<=q<p. There is exactly ONE j with 1+S_p(j) a square if p≡1 or 11 mod12, and NONE otherwise (including p=3). This gives an exact classification of the special 23→169 and 59→961 examples, not merely a sufficient polynomial family.

## Proof
The square equation p²+3q²=4z² gives positive odd factors 2z−p and 2z+p with gcd 1 because a common odd prime divides p and q<p. Their product is 3q². Thus either
2z−p=a², 2z+p=3b², so 3b²−a²=2p, q=ab, b>a;
or
2z−p=3a², 2z+p=b², so b²−3a²=2p, q=ab, b>3a.
Here a,b positive coprime odd, and the indicated inequalities are exactly q<p in the respective cases. Modulo p these imply (3/p)=1 for p!=3. At p=3 only q=1 is allowed and the expression is 3, not square.

Work in Z[sqrt(3)], the ring of integers of Q(sqrt(3)). It is norm-Euclidean: nearest-integer approximation in the two coefficient coordinates leaves |x²−3y²|<=3/4, so it is a PID and UFD. The prime p splits if (3/p)=1, hence has an element generator of norm ±p. The unique prime above 2 has generator 1+sqrt(3) with norm −2. Combining these yields an element alpha=x+y sqrt(3) of norm ±2p. Both x,y are odd (same parity by the even norm; they cannot both be even). The sign of the norm is forced by p mod4 since x²−3y²=6 mod8. All such alpha are associates or conjugate associates: norm factorization forces one copy of the prime over 2 and exactly one of the two primes over p. Units are ±(2+sqrt(3))^k, by the elementary Pell equation (norm −1 impossible mod3, 2+sqrt(3) is the least unit >1).

Choose alpha positive in the real embedding; put R=alpha/sqrt(2p), U=2+sqrt(3). Conjugation with a sign change if necessary sends R to 1/R; units send R to U^k R. Exactly one representative has 1<R<sqrt(U). The endpoints cannot occur: at R=1 one coefficient is zero, impossible for norm ±2p; at R=sqrt(U) the coefficients satisfy x=3y (positive norm) or x=y (negative norm), giving p=3y² or p=x², impossible for primes p>3. For the positive norm representative, x,y>0 and R<sqrt(U) is equivalent to x>3y. Thus set b=x,a=y in the second case above. For negative norm, same interval is equivalent to y>x, giving a=x,b=y in the first case. Coprimality follows directly from the norm ±2p. Conversely both displayed factorization forms produce an alpha in this very interval. Its uniqueness proves the exact count.

By quadratic reciprocity (3/p)=1 iff p≡±1 mod12. Hence the floor sequence has exactly one square sentinel precisely on the split primes of the real quadratic field, rather than on an unproved prime-values-of-a-quadratic subfamily.

## Replay
```python
from math import isqrt
def prime(p): return p>1 and all(p%d for d in range(2,isqrt(p)+1))
for p in range(3,10000,2):
    if not prime(p): continue
    hits=[q for q in range(1,p,2) if isqrt((p*p+3*q*q)//4)**2==(p*p+3*q*q)//4]
    assert len(hits)==int(p%12 in (1,11))
```
This gives 607 one-square and 621 zero-square odd prime cases through 10,000. The common Eisenstein norm on the left is imaginary quadratic, but the uniqueness and existence are controlled by the *real* quadratic fundamental unit. No twin-prime or prime-run claim.
