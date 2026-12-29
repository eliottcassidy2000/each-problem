# S144 transfer: a single arbitrarily large permutation prime does not certify Keller automorphy by degree alone

Source [boxeph July20 S144](https://github.com/eliottcassidy2000/math/commit/c748ed148fce980fae2a6e9ef4e57e0be3674e25), including the conjectured degree-only effective cutoff for one-prime tests. The standard geometric derangement argument at a finite place needs the actual arithmetic Frobenius coset, not just the transitive geometric monodromy group. We do not claim that arithmetic exceptional nonautomorphic Keller maps exist. Instead we give a literal family refuting any *degree-only* single-prime certificate and a coefficient-aware alternative that works without monodromy.

## 1. Arbitrary prime identity reduction
Take the known integer Alpogë–Fable map F=(A,B,C) as previously verified. Its linear part at zero is (z,y,2x), so M=(C/2,B,A) has rational coefficients of denominator at most 2, linear part identity and det DM=1. It is noninjective because F is. For any positive integer L put
```
G_L(X)=M(2L X)/(2L).
```
Each nonlinear monomial of total degree k>=2 has coefficient (2L)^(k−1) times a half-integer, hence integral and divisible by L. Therefore G_L is an integer polynomial Keller map, det 1, degree exactly 7, noninjective, and G_L mod L is literally identity. In particular for **every prime p however large**, G_p mod p is bijective even as a polynomial map, while G_p is not an automorphism over C. This refutes a cutoff depending only on degree (even with dimension fixed); coefficient height or geometric good-reduction conditions must enter.

If degree preservation at the tested prime is added, stabilize in dimension four and take
```
K_L(X,z4)=(G_{L,1}(X)+z4^7,G_{L,2}(X),G_{L,3}(X),z4).
```
This is the same degree-7 nonautomorphic Keller map after an invertible shear and stabilization. Its reduction mod L is the triangular automorphism (x1+z4^7,x2,x3,z4), of degree exactly 7. Thus even determinant-unit and total-degree-preserving reduction alone are insufficient. The two original colliding points scale by 1/(2L), so all claims are explicit. No claim is made that a single fixed G_L has infinitely many bijective prime reductions.

The source's transitive geometric group derangement is not automatically in every arithmetic Frobenius coset. At primes splitting the arithmetic constant field, the relevant geometric coset is available and the familiar Chebotarev/Lang–Weil mechanism applies; one must not replace this with an assertion about all prime cosets without additional hypotheses. The product F×F also has degree-nine generic fiber and geometric monodromy contained in S3×S3, refuting the unqualified full-S_d conjecture in the source.

## 2. A sound single-prime certificate with height and a low-degree inverse guard
Let H=(H_1,...,H_n) in Z[X]^n of total degree D>=1. Set B=D^(n−1), R=DB, C=max(1,max_i ||H_i||_1) where || ||_1 is the sum of absolute coefficients. Put k=binom(n+B,n), L0=(k+1)! C^(B(k+1)).

**Criterion.** At any prime p>max(R,L0), H is a polynomial automorphism over Q iff for each i there exists a polynomial Q_i over F_p of degree <=B such that Q_i(H(X))=X_i on the grid {0,...,R}^n modulo p. No Keller assumption needed. This is not the same as pointwise bijectivity alone.

Proof of inverse-degree bound: if inverse G exists over characteristic zero, a generic line in target restricts G to polynomials of degree at most deg G, with equality for a generic direction. Their image is the irreducible affine curve cut out by n−1 linear constraints on H(X), each degree at most D. A generic hyperplane in source meets it in deg G distinct points because G is injective and the leading one-variable coefficient is nonzero generically. Affine Bezout bounds the count by D^(n−1). (For n=1 the map is linear.) Inverse descent from C to Q follows by uniqueness, or the coefficient linear equations below.

The coefficient system Q_i(H)=X_i has k unknowns (one for each monomial in Q_i). Every matrix entry is a coefficient of H^alpha, |alpha|<=B, hence at most C^B in modulus; augmented RHS entries are in {0,1}. Every minor of order <=k+1 of either the matrix or its augmentation has absolute value <=L0 by the Leibniz determinant formula. For p>L0, every rank is identical over Q and F_p, because nonzero integer minors cannot become zero. A polynomial of individual degree <=R vanishing on a grid of R+1 distinct field elements in every coordinate is zero (induct on n, using univariate root counts), so the grid test is exactly solvability of the coefficient system mod p. Rank comparison gives a degree-B polynomial inverse candidate over Q. If all i succeed, the substitution endomorphism Q[X]→Q[X], X→H(X), is surjective (every coordinate is in its image), and a surjective endomorphism of a Noetherian ring is injective: stabilizing the ascending chain of kernels of the iterates proves it immediately. Hence it is an automorphism, with polynomial inverse. Conversely, the degree bound gives characteristic-zero solutions; rank preservation supplies solutions mod p and they satisfy the grid test.

This is deliberately a sufficient quantitative height-dependent threshold, not a sharp count or an efficient algorithm. It avoids arithmetic-coset hypotheses altogether.

## Exact replay of explicit obstruction
```python
from fractions import Fraction
from itertools import product
def F(x,y,z):
    t=1+x*y
    return t**3*z+y*y*t*(4+3*x*y),y+3*x*t*t*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z
def G(L,x,y,z):
    a,b,c=F(2*L*x,2*L*y,2*L*z)
    return Fraction(c,4*L),Fraction(b,2*L),Fraction(a,2*L)
for L in [2,3,5,7,11,31,101,1009]:
    for x in product(range(-2,3),repeat=3):
        y=G(L,*x)
        assert all(t.denominator==1 and (t.numerator-u)%L==0 for t,u in zip(y,x))
    U=(Fraction(0),Fraction(0),Fraction(-1,8*L))
    V=(Fraction(1,2*L),Fraction(-3,4*L),Fraction(13,4*L))
    assert U!=V and G(L,*U)==G(L,*V)
```
1,000 exact integer congruence checks plus eight rational collision checks. Related [integral fiber classification](https://github.com/eliottcassidy2000/each-problem/commit/772e6bb3cecb5706797b710c668f1691dcf1f6f6) and [four-parameter reduced germ](https://github.com/eliottcassidy2000/each-problem/commit/52fafeaabf8b6325244fa9dae76f197f3300dec5).

Archive lenses: [bounded-height shadow witness](https://github.com/eliottcassidy2000/math/commit/2ece662635450820e3134476f3e55c51b72ed2e4), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [LCM divisor-board tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798543137062109) likewise shows the strongest possible finite modulus read can still omit a marked physical parameter. No planar JC or Collatz resolution.
