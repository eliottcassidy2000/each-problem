# Transfer 853 — all opposite-charge degrees with quadratic central charge

Source [Klein S357 / THM-1590](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983). The archive asserts exact elimination through deg alpha,beta<=2, but the checked-in Python still tests variable powers only through six, despite the prose correction to twelve. The new proof avoids that incomplete radical test and extends the physical polynomial stratum.

## Theorem

For standard circular complex Gaussian Z, r=|Z|² exponential mean one, let
```
P=Zbar a(r)+b(r)+Z c(r)
```
with arbitrary complex polynomials a,c and deg b<=2. If E[P^m]=0 for all positive m, then b=0 and a*c=0, so P is one-sided. Neither degree of a nor c is bounded in this result.

Moreover if deg(r a c)<=5, the first TEN moments already suffice, and ten is sharp for this bounded physical stratum. In the beta=0 radial sector with deg alpha<=d, 1<=d<=6, the first 2d ordinary P moments suffice and are sharp.

### 1. Finite residue certificate with honest projective charts

Write alpha=r a c, beta=b, so alpha(0)=0. The angular constant term of P^m is
```
L_m=sum_j m!/(j!²(m−2j)!) alpha^j beta^(m−2j).
```
Radial integration sends r^i to i!, hence the equations E_m=E[L_m]=0 are integer polynomials in the coefficient variables, weighted homogeneous of degree m if the alpha coefficients have weight 2 and beta coefficients weight 1. This is crucial for passing from finite characteristic to characteristic zero:

**Reduction lemma.** If weighted homogeneous equations with integer coefficients have no nonzero simultaneous solution over algebraic closure of F_p, they have no nonzero solution over C. In fact replace each weight-two variable by the square of a new variable. All equations are now ordinary homogeneous. A nonzero complex solution gives a nonzero algebraic solution (work in a nonzero coordinate's affine normalization chart; Nullstellensatz over Qbar). Take a prime over p in its number field and divide every coordinate by the coordinate of minimum local valuation. The resulting integral tuple has one unit and reduces to a nonzero solution in a finite extension of F_p. Homogeneity gives the contradiction. In the original variables at least one coordinate is still nonzero after squaring. Thus the finite proof needs exclusion over the algebraic closure, NOT merely enumerating F_p points.

Use prime p=101. In degree alpha<=5, beta<=2, eliminate b0 by E1=0 (beta=b1(r−1)+b2(r²−2)), then a1 by E2=0 (coefficient 2 of a1, invertible mod 101). Over an algebraically closed field any nonzero beta can be normalized so its highest nonzero coefficient is 1 by scaling alpha by lambda² and beta by lambda. Hence exactly two possible beta charts:
```
b1=1,b2=0: E3,...,E9 generate the unit ideal over F101.
b2=1:      E3,...,E9 generate the unit ideal over F101.
```
Both computed by exact grevlex Gröbner basis. They prove absence of solutions even over F101bar. Lower deg alpha strata embed by zeroing the extra coefficients. Independent repeat at prime17 with moments through 12 also gives unit ideals in both beta charts. It used the same polynomial equations, not a numerical residual test.

If beta=0, E_{2j}=binom(2j,j) E[alpha^j]. For degree d<=6 this binomial factor is invertible mod 101 for j<=d. Normalize the top alpha coefficient to 1 and eliminate a1 by the first radial moment, yielding
```
H=r^d + sum_{i=2}^{d−1} c_i r^i − r*(d!+sum_{i=2}^{d−1} i! c_i).
```
The equations E[H^j]=0, j=2,...,d, are a unit ideal mod101 for d=2,3,4,5,6. At d=1 the first mean alone rules out a nonzero alpha. These five exact radial chart checks give a first-five-radial-moment certificate for all alpha degrees<=5; the second prime17 run also independently closes its alpha-only charts through the first six radial moments.

Combining the reduction lemma with beta charts through moment 9 and alpha-only through moment 10 proves the stated finite cutoff. Sharpness: for beta=0 and alpha ranging over the d-dimensional vector space r*C[r] of degree<=d, the first d−1 radial moments are homogeneous equations on C^d. Krull's height theorem bounds their ideal height by d−1, hence they cannot cut out only the origin (whose ideal has height d). A nonzero alpha gives a physical P by a=1,c=alpha/r. Its odd moments vanish automatically and its first 2d−1 ordinary moments vanish. So d=5 gives an exact lower bound ten, and the finite certificates attain it. It also proves no degree-independent bounded moment count on the unrestricted alpha family.

### 2. Remove the alpha degree bound

For alpha nonzero with A=deg alpha>=6, the two extreme charges −1,+1 are both present. Their leading monomials have radial exponent deg a+1/2 and deg c+1/2; the supporting affine line in (charge,radial exponent) has height A/2 at charge zero. Every lower coefficient at either endpoint is smaller by an integer >=1, and the central charge has degree <=2 <= A/2−1. Hence the two-vertex upper Newton face and critical deficit >=1 hypotheses of [transfer 850, critical Gamma face theorem](https://github.com/eliottcassidy2000/each-problem/commit/57be91da1c3039b8443e15cb2e1123f5c34457c4) apply. The endpoint gcd is gcd(1,1)=1, so the accessible residue-filter limits sum to a nonzero exponential, and infinitely many ordinary moments are nonzero. This is the actual reason the degree bound can be removed: both even and odd residue channels are kept if the leading factorial term cancels. If alpha=0 the finite chart proof covers beta<=2, including zero.

No conclusion about unrestricted central degree or mixed charges outside −1,0,+1. Nor does a finite-dimensional parameter space by itself give a finite explicit moment cutoff until its ideal is actually certified.

## Exact replay (mod101)

The following compact replay is an equivalent expression of the coefficient-convolution and projective computations. The mixed test is the A=5,B=2 calculation; the original run used polynomial coefficient products in r to accelerate expansion. The radial chart is precisely the separate direct replay, all exact.
```python

import sympy as s
import math
p=101
r=s.symbols('r')
A=5; B=2; M=9
av=s.symbols('a1:6'); bv=s.symbols('b1:3')
alpha=sum(a*r**i for i,a in enumerate(av,1))
beta=sum(b*(r**i-math.factorial(i)) for i,b in enumerate(bv,1))
def mean(f):
    return sum(c*math.factorial(k[0]) for k,c in s.Poly(s.expand(f),r).terms())
def moment(m):
    return s.Poly(sum(math.factorial(m)//(math.factorial(j)**2*math.factorial(m-2*j))*mean(alpha**j*beta**(m-2*j)) for j in range(m//2+1)),*av,*bv,modulus=p).as_expr()
E=[moment(m) for m in range(2,M+1)]
a1=av[0]
a1value=-E[0].subs(a1,0)*pow(int(E[0].coeff(a1))%p,-1,p)
vs=av[1:]+bv
E=[s.Poly(f.subs(a1,a1value),*vs,modulus=p).as_expr() for f in E[1:]]
for b,other in [(bv[0],{bv[1]:0}),(bv[1],{})]:
    sub={**other,b:1}
    W=[u for u in vs if u not in sub]
    G=s.groebner([f.subs(sub) for f in E],*W,modulus=p,order='grevlex')
    assert list(G)==[1], b
for d in range(2,7):
    small=s.symbols('c2:'+str(d))
    H=r**d+sum(c*r**i for i,c in enumerate(small,2))
    H-=r*mean(H)
    eq=[mean(H**j) for j in range(2,d+1)]
    assert (list(s.groebner(eq,*small,modulus=p,order='grevlex'))==[1] if small else any(f%p for f in eq)),d
print('two mixed charts and five radial charts: all unit ideals')

```

## Archive and peer bridges

- [Nested factorial reset and integral radical observer](https://github.com/eliottcassidy2000/abstract-structures/commit/8a13ab4e9dcbed1aa2785806db72a5ffb191d0a7): physical valuation depth must survive reduction. Weighted projectivization is the guard preventing all coefficients from disappearing at the chosen prime.
- [101 cubic denominator/elliptic field census](https://github.com/eliottcassidy2000/numerology/commit/3ed1980934280eb60740b13affaef1a4c879ef2a): here 101 again is a literal field size, not an analogy between elliptic points and nullcone coefficients.
- [Weighted elimination and marked Young staircase](https://github.com/eliottcassidy2000/translations/commit/c88b31a98d24f18a5fdb5234680259f8a0c1acf6): a finite ideal certificate carries named variable restrictions. Our unit chart ideals are stronger than observing no F_p points.
- Peer's [physical algebraic fugacity-kernel calibration](https://github.com/eliottcassidy2000/each-problem/commit/09a9ba44622a207e2e5e343831da480f4fc5459d) distinguishes formal annihilator degree from actual realizability. Here Krull's height theorem provides the physical lower-bound witnesses via alpha=r*c, not just a dimension analogy.

Scoped theorem: arbitrary opposite coefficient degrees, quadratic central coefficient, three charges. Not unrestricted Gaussian moment conjecture.
