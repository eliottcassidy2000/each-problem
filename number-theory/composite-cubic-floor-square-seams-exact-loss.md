# Composite cubic floor seams: exact unshifted count and a separate shifted branch

Extends [Euler's primitive orientation law](https://app.slack.com/archives/C0CR5PHT4LR/p1798515895826089) and the [prime half-board theorem](https://github.com/eliottcassidy2000/each-problem/commit/ad1b88f1260540c82ec2b793b559a02f48103046). Let M>1 odd, s=2j+1 with 0<s<M, x=(M-s)/2. For each p^e||M call p split if p≡±1 mod12, and let the products below range only over these split primes.

Write B(s)=(M²+3s²)/4. Pairing the cubes gives
```
floor(x³/M)+floor((M-x)³/M)+1 = B(s)+1_[M|s³].
```
This follows from complementary residues of the two cubes; M odd makes M|x³ equivalent to M|s³.

**All square norms.** The exact count of s in the half-board with B(s) square is
```
( product_(p split) (1+2e_p) - 1 ) / 2.
```
Proof: if B=y² set g=gcd(2y,s,M); g divides M, and after division by g the equation has primitive scale m=M/g. (A common divisor of both coordinates necessarily divides M by the equation.) Since 0<s/g<m, m>1. Euler's theorem gives precisely 2^(omega(m)-1) primitive solutions whenever m is supported on split primes, otherwise zero. Conversely each such solution scales back to exactly one named s. Summing over divisors m>1 factors the product as displayed.

**Lost square norms at a zero-cube contact.** Among these squares exactly
```
( product_(p split) (1+2floor(2e_p/3)) - 1 ) / 2
```
are shifted off the square by the correction +1. Indeed for any p|m, p cannot divide s/g by primitivity and the norm equation. Writing f=v_p(m)>0 gives v_p(s)=e-f. Hence M|s³ iff every f<=floor(2e/3); primes not dividing m automatically comply. B+1 is not square when B is a positive square. The difference of the two product counts is therefore the number of original square norm contacts which survive as actual square floor receipts.

**New shifted contacts.** There may additionally be s with M|s³ and B(s)+1 square although B(s) is not. Their equation is
```
(2y)² - 3s² = D=M²+4.
```
Such contacts require 3|M, since otherwise D≡2 mod3 cannot be a norm. They also require every inert prime factor of D to occur to even exponent. Each prime factor of D is odd and congruent 1 mod4 (since M²≡-4). Thus it is split in Q(sqrt3) exactly at residue 1 mod12, inert at residue 5 mod12. If the inert-exponent condition holds, enumerate the norm-D ideals: for each split p^e||D choose its distribution j,e-j among its two prime ideals, and for each inert p^(2e) take the fixed ideal (p)^e. Each ideal principal by the norm-Euclidean proof; its generator has norm +D because D≡1 mod3 rules out -D. Choose positive embeddings, and multiply by a suitable power of 2+sqrt3 to achieve even rational and odd irrational coordinate. Remaining unit translations have log step 2log(2+sqrt3). For each ideal retain the unique possible representative with
```
|log(alpha/sqrt(D))| < asinh(sqrt(3)*M/sqrt(D)) < log(2+sqrt3).
```
Conjugate to positive s and retain iff M|s³. This is an exact finite classification, with at most (product_(split p^e||D)(e+1))/2 shifted contacts. Conjugate ideal choices pair freely because D not square (M>=3), and self-conjugate choice would imply D square. The narrower window may reject a choice; this product is only an upper bound. A new shifted contact actually occurs at M=45,s=15,y=26, with B=675, receipt B+1=676. Exhaustive scan of odd M<=10001 gives four shifted contacts: (45,15,26),(1815,1485,1574),(1911,1365,1520),(3825,765,2024). The two product formulas above are all-size exact; the four-contact census is finite.

The zero-cube correction thus has arithmetic content: the primitive Pell orientations survive except for an explicitly counted lifted divisor bank, and the extra shifted branch has a new norm and its own split/inert restrictions.
