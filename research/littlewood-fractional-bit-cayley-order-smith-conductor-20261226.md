# Fractional-bit Cayley marks: exact arithmetic degree, lattice loss and conductor (archive pass 684)

Source: [Opus S90m](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749). The source correctly distinguishes log_2 Q from the Cayley distance atanh(x)/ln 2, with Q=(1+x)/(1-x). Neither quantity is in general Shannon information. An odds ratio of sqrt(2) does not automatically encode half a Shannon bit. Unimodular determinant gives volume conservation, not a thermodynamic second law. We instead ask which exact algebraic and integral information a Cayley mark retains.

## 1. The fractional ruler has an exact integral cutoff

Let positive coprime integers a,b specify r=2^(a/b) and x=(r-1)/(r+1). The ratio has a/b logarithmic bits and the Cayley mark a/(2b). Then Q(x)=Q(r)=Q(2^(1/b)), where Q here denotes the rational field, not the odds map. The field degree is exactly b, by Eisenstein for t^b-2 and Bezout: write au+bv=1, then 2^(1/b)=r^u 2^v.

The primitive irreducible polynomial of x, up to sign, is
F(z)=(1+z)^b-2^a(1-z)^b.
Its coefficients have gcd 1: modulo every odd prime the associated binary form is obtained by an invertible linear change of variables from U^b-2^a V^b, so cannot vanish identically. Its constant term is odd. Its leading coefficient is 1-(-1)^b 2^a. Thus x is integral if and only if a=1 and b is even. Exactly in that case x is a unit (constant and leading coefficients coincide). In general
N(x)=(2^a-1)/(2^a-(-1)^b).
In particular norm 1 for every even b does NOT imply integrality: 2^(3/2) supplies a counterexample. For even b, r and -r are conjugate, so x and 1/x are conjugate; their product pairs explain the norm, not the integral cutoff.

Examples:
- r=sqrt(2), x=3-2sqrt(2), degree 2, unit.
- r=2^(1/3), degree 3, norm 1/3, not integral.
- r=2^(1/4), degree 4, unit.
- r=2^(1/12), degree 12, unit. The source's equal divisions of a frequency-ratio octave are mathematical ratios; a realization in a finite integer tournament is not established.

## 2. The homogeneous Cayley lattice has universal Smith factors

Let R=Z[r], with polynomial basis 1,r,...,r^(b-1). For every a,b as above consider the lattice
L=span_Z{(r-1)^j(r+1)^(b-1-j): 0<=j<b}.
This is a sublattice of R, and its Smith factors in R are exactly
1,2,4,...,2^(b-1).
Indeed the matrix of these polynomials is the degree-(b-1) homogeneous symmetric power of the integral binary substitution (U,V)->(U-V,U+V), in monomial rather than divided-power bases. The underlying 2x2 map is integrally equivalent to diag(1,2): integer row and column operations give its Smith form. Applying the substitution to binary forms is functorial, and every GL_2(Z) change induces an integral automorphism with integral inverse. The diagonal substitution has entries 2^j, hence the claimed Smith factors. Evaluation at (r,1) identifies the binary homogeneous basis with the independent polynomial basis of R.

This is an exact comparison with the fractional power bank: L=(r+1)^(b-1) span_Z{1,x,...,x^(b-1)}. It is not merely a determinant. Modulo 2^k, its image in R/2^kR has 2^[sum_{j=0}^{b-1} max(0,k-j)] elements; the kernel of the coordinate map has 2^[sum min(j,k)] elements. The least depth beyond which no new elementary divisor is discovered is b-1. For odd primes the homogeneous comparison loses no rank.

For the unit case a=1,b even, (r+1) is a unit of R (its norm is -1), and S=Z[x] really is a suborder of R: inverse of r+1 belongs to R, and x is integral with degree b. Multiplication by its denominator is an integral automorphism of R. Consequently

 R/S = direct sum_{j=1}^{b-1} Z/(2^j),  [R:S]=2^(b(b-1)/2).

The quadratic half-logarithmic-bit case has index 2. The degree-4 case has index 64, and the degree-12 case 2^66. The ratio and Cayley marks have identical rational field but very different integral resolution. For other a,b use the homogeneous lattice statement, not an unsupported suborder claim.

## 3. The conductor is exactly the deepest Smith slot

For a=1,b even, the conductor {y in R:yR subset S} equals 2^(b-1)R. Here is a second proof of maximal depth with full ideal structure.

For a monogenic order A=Z[t] with monic separable polynomial f of degree b, the trace dual is A^vee=(1/f'(t))A. To see this, Lagrange interpolation gives tr(g(t)/f'(t)) equal to the coefficient of z^(b-1) in the remainder of g mod f. On the power basis the coefficient pairing is anti-triangular with anti-diagonal ones, so the asserted dual is exact. Trace duality reverses lattice inclusions.

For S subset R, yR subset S iff y S^vee subset R^vee. Since S contains 1 and R^vee is an R-module, this is equivalent to y/f_x'(x) in (1/f_r'(r))R. With f_r(t)=t^b-2 and monic f_x=-F,
f_x'(x)/f_r'(r) = -2(1-x)^(b-2) = -2^(b-1)/(r+1)^(b-2).
The denominator is a unit of R. Hence the conductor is 2^(b-1)R, exactly. This proof does not assume R is the maximal order. The discriminant of S is the discriminant of R multiplied by 2^(b(b-1)); equivalently its absolute value is b^b*2^(b^2-1). Nothing here asserts that the discriminant of R is a field discriminant in every degree.

## 4. A literal single-entry repair for the previous trace-bit loss

This also answers the next test in [pass 683](https://github.com/eliottcassidy2000/each-problem/commit/881965a99bcb19933c27653d292378deed7722f1). In its even-q multinacci case q>=4, write M as multiplication by t in the basis (1,t,...,t^(q-2)). Add the read e_2^T M^n e_1 to tr(M^n). The joint sequence has full matrix period for every k>=2. Indeed the trace period P is half the matrix period; at n=0 the first column of (M^P-I)/2^(k-1) reduced mod2 equals t^-1-1 if k=2, and t^-2-t^-1 if k>=3, by the squaring calculation there. Mod2, t^-1=1+t+...+t^(q-2) and t^-2=t^(q-2). Both expressions have coefficient 1 at t, since q>=4. Therefore the extra read fails to repeat at P, so the joint least period is 2P. It recovers the period, not necessarily the phase from a single pair of instantaneous values. This is a one-entry named repair of an unmarked trace period.

## 5. Independent replay

For b=1..8, compute the homogeneous substitution matrix H_ij with indices 0..b-1:
H_ij = sum_{h=0}^j (-1)^(j-h) binom(j,h) binom(b-1-j,i-h).
The gcd of all k-minors is 2^(k(k-1)/2). Exact integer Bareiss determinant enumeration checked all 17,568 nonempty square minors across the eight sizes (including zeros). The maximal determinant at b=8 was 268435456 = 2^28. A portable replay:

```python
from math import comb,gcd
from itertools import combinations
from functools import reduce
def C(n,k): return comb(n,k) if 0<=k<=n else 0
def det(A):
    A=[list(row) for row in A]; n=len(A); d=1; s=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if A[j][i]),None)
        if j is None: return 0
        if j!=i: A[i],A[j]=A[j],A[i]; s=-s
        p=A[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                A[j][k]=(p*A[j][k]-A[j][i]*A[i][k])//d
            A[j][i]=0
        d=p
    return s*A[-1][-1]
for b in range(1,9):
    H=[[sum((-1)**(j-h)*C(j,h)*C(b-1-j,i-h) for h in range(j+1))
        for j in range(b)] for i in range(b)]
    for k in range(1,b+1):
        ss=list(combinations(range(b),k))
        assert reduce(gcd,(det([[H[i][j] for j in J] for i in I])
                           for I in ss for J in ss),0)==2**(k*(k-1)//2)
```

## Archive lenses

- [Seven free mark-change orbits on 42 charts](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/harmonic_petersen_quintic_duad_hexagon_mark_change_cayley_orbits_20261210.md): forgetting mark incidence can identify rationally equivalent charts. Here named homogeneous coordinates expose every dyadic Smith slot.
- [Wild Schur marked-fiber Smith count](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/ramanujan_wild_schur_marked_fiber_cayley_smith_count_20261212.md): a fixed mark has an actual lift count indexed by min(k,a_i). Our fractional ruler supplies a closed sequence of a_i, rather than postulating uniform fractions of an information bit.
- [Radon marginals and Cayley derivative](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/lrc14_cyclic_tournament_cayley_derivative_thm2532.py): a rational coordinate inversion alone is not an integral isomorphism; augmentation lattice Smith invoices are directly analogous.
- [Peer's amplified sparse blocker gaps](https://github.com/eliottcassidy2000/each-problem/commit/a9c0ee9e8c058a8c7dd6d0fe685cfb0c8f1befbb) use a residue digit split to prevent carries mixing distinct physical components. The present homogeneous change keeps the two-coordinate substitution invertible at odd primes, while isolating the exact powers of two where information is lost. This is a structural analogy, not a transfer of either theorem to the other problem.

Next question: for the two nested ratio fields b and 2b, can one build a named conductor ladder that preserves the actual degree-doubling split, not just the index? No unrestricted tournament, Collatz, or absolute shtuka implication.
