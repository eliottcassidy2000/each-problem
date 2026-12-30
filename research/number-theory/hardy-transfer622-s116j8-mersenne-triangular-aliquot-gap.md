# Transfer 622 — imaginary-unit depth, triangular perfection and the aliquot gap

[Archived S116j8](https://github.com/eliottcassidy2000/math/commit/a4ad4118853a69066842edfe9fc0dcd8665b281e) triangulates object, Cayley–Dickson dimension and the triangular depth T_n. We make one literal bridge between these axes and aliquot arithmetic, and separate the twin-prime assertion from the claimed unique nexus at seven.

## The exact Mersenne depth identity

Write M_d=2^d−1 (imaginary-coordinate count in the 2^d-dimensional Cayley–Dickson construction), and P_d=T_{M_d}=2^{d−1}M_d. For d≥2:
```
σ(P_d)−2P_d = M_d [σ(M_d)−M_d−1].
```
In particular T_{M_d} is perfect iff M_d is prime, and every even perfect number is obtained in this way by the classical Euclid–Euler theorem. This is an exact connection of two archived axes; it does not say all triangular perfect numbers are even (odd perfect existence remains open). Proof of this restricted identity needs only σ multiplicativity on the coprime factors: σ(2^{d−1})=M_d, and 2P_d=M_d(M_d+1). The divisor-sum excess σ(M_d)−M_d−1 vanishes exactly for primes M_d>1. The third axis read, arithmetic rapidity, has exact quotient R(P_d)=R(M_d)+(d−1)R(2).

A stronger sharp-to-order jump follows for every composite M_d, d≥2. Such a Mersenne number is nonsquare: d≥3 gives M_d≡7 mod8, and d=2 gives a prime. Choose any proper divisor a>1; b=M_d/a is distinct from a (nonsquare) and proper. Both enter the excess. Consequently
```
σ(P_d)−2P_d ≥ M_d(a+b) ≥ 2 M_d^(3/2).
```
If d=r s with r,s≥2, take a=M_r, b=1+2^r+...+2^{(s−1)r}; these are explicit and give a potentially much larger bound without factoring M_d. If d is an odd prime and M_d composite, all prime factors q of M_d satisfy ord_q(2)=d and hence q≡1 mod 2d; this gives an independent smallest proper-divisor floor 2d+1, distinct from the AM–GM bound. No assertion about existence or finiteness of Mersenne primes follows.

Numerical echoes: d=2,3,5,7 give the first four even perfect numbers 6,28,496,8128 from imaginary dimensions 3,7,31,127. Thus 7 is a genuine first octonion/depth example, but the arithmetic mechanism is an entire Mersenne-prime family, not a unique reset at seven or a proof connecting their Hamilton-path counts. The archive's four-step Cayley rotation is independent of this d ladder.

## Exact Cayley pair distinction

For n≥2 reduce (n−1)/(n+1). If n odd, the numerator/denominator are consecutive and both prime only at (2,3), n=5. If n even, the pair is already coprime and both prime iff n is the midpoint of a twin-prime pair. Thus the unrestricted archive statement that 5 is the only such object is false (4 and 6 are immediate counterexamples); the odd-rail statement is exact.

There is also a clean cutoff inside the even perfect family: for d odd≥3, P_d≡1 mod3, and P_d−1≥27 is divisible by3. Thus no such perfect number has both Cayley coordinates prime. A perfect P_d with prime M_d requires d itself prime (factor 2^d−1 for composite d), so the only even perfect number with twin-prime Cayley coordinates is 6 (5/7). This is a literal link of the archived twin-prime sandwich and triangular-depth axes, not a bound on twin primes in general.

## Finite replay

Exact divisor-factorization controls d=1..30 recover perfect indices 2,3,5,7,13,17,19. No reliance on finite verification for the identity:

```python
from math import isqrt
def sigma(n):
    s=1;p=2
    while p*p<=n:
        if n%p==0:
            a=b=1
            while n%p==0:n//=p;a*=p;b+=a
            s*=b
        p+=1
    return s*(n+1 if n>1 else 1)
got=[]
for d in range(2,31):
    m=2**d-1;P=2**(d-1)*m
    S=m*sigma(m)-2*P
    assert S==m*(sigma(m)-m-1)
    if S==0:got.append(d)
    else:assert S*S>=4*m**3
assert got==[2,3,5,7,13,17,19]
```

Three archive roots: [primitive necklace factors](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8). The new [finite Cayley tournament classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e) similarly distinguishes an exact arithmetic/dyadic leaf shape from the mnemonic tetrahedral count. No equivalence with Chan–Pak or Mersenne-prime finiteness claimed.

Next: characterize which divisibility-visible excesses of these triangular depths survive one more aliquot step, retaining actual prime-power factors rather than treating 7 as a universal forbidden state.
