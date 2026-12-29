# Exact sharp complex Gaussian detection through the quintic radial product (affine neutral part)

Transfer 921, opus S413 (historical). [Wilson's later GMC(2) proof](https://arxiv.org/abs/2607.23887) resolves the ambient conjecture; the present question is a **sharp finite moment horizon and extremizer count**, not that disproof/proof. S413 used saturation in the six coefficients of affine A,B,C and detected at 6. The radial product compression permits exact all-complex classification further, through arbitrary quadratic A,C with affine B.

## 1. Sharp horizons and number of last survivors

Use a circular standard Gaussian Z,W=conjugate Z, R=ZW. Let

    P=Z A(R)+B(R)+W C(R),
    H(R)=R A(R) C(R), B(R)=b0+bR, deg H<=D<=5.

No assumptions on complex coefficients other than the displayed degrees. Write M_n=E[P^n]. For non-null P, the first nonzero moment is at most the following sharp horizons, with exact counts in the **compressed B,H coordinates**.

| Upper degree D of H | b=0 after M1=0: sharp horizon | Last survivors, normalize highest H coefficient=1 | b!=0: sharp horizon | Last survivors, normalize b=1 |
|---:|---:|---:|---:|---:|
|1|2|1|3|1|
|2|4|1|4|1|
|3|6|2|5|2|
|4|8|6|6|4|
|5|10|24|7|12|

The b=0 column refers to B=0 (M1 forces b0=0); if B is a nonzero constant moment1 already detects. Each last survivor in b=0 has H of exact degree D. Thus the old affine-A,C result is sharp at 6 with precisely two compressed projective extremizers, and extending A,C individually through degree two (with B still affine) gives sharp horizon 10 and 24 maximal compressed classes. For b!=0 a later horizon cannot be obtained by exploiting a nonzero affine neutral component. These are finite exact eliminations over C and simple closed-form low-degree checks; no indication that a general all-D conjectural formula is established.

## 2. Compression and explicit D<=3 proof

Charge balance gives the exact polynomial moment formula

    M_n=sum_{k=0}^{floor(n/2)} n!/(k!²(n-2k)!) L(H^k B^(n-2k)),
    L(R^j)=j!.

M1=b0+b so set B=b(R-1). Put H=uR+vR²+wR³ in D=3; for D=2 take w=0. M2=0 forces u=-b²/2-2v-6w. After this substitution,

    M3 = b(-b²+12v+72w).
    M4 = 6(-b⁴+14b²v+108b²w+8v²+120vw+504w²).
    M5 = 12b(-3b⁴+45b²v+420b²w+100v²+1740vw+8280w²).

If b!=0 normalize b=1. M3 forces v=1/12-6w.
Then M4=(4/3)(1+117w+324w²) and M5=(4/3)(13+1755w+12960w²). These two quadratics have no common root, but the first has two distinct roots; hence sharp horizon 5, exactly two survivors. At w=0 the first one is already nonzero (D2 horizon4). At D1, v=w=0, M3=-b³ after M2 is killed (horizon3).

If b=0 all odd moments vanish and M_(2k)=binom(2k,k) L(H^k). For D1, M2 fixes u=0; D2 has the unique normalized delay polynomial H=R²-2R. For D3 normalize w=1 after checking smaller degrees. M2=0 gives u=-2v-6. M4=0 iff v²+15v+63=0, two distinct roots; M6=960(5v³+147v²+1557v+5913) is nonzero at each (gcd 1). This proves all small entries explicitly.

## 3. Exact D4, D5 classification by small-variable rational ideals

In b=0 normalize c_D=1, inducting on D (the lower degree has shorter horizon). In b!=0 scalar normalization divides P by b, so B=R-1 and H is divided by b². Write H=sum_{i=1}^D c_i R^i. The second moment eliminates c1 with coefficient 2. In b=1 the third moment then eliminates c2 with coefficient 12. In b=0 use residual equations M4,M6,...; in b=1 use M4,M5,... (the first two constraints already substituted). Thus at D5 there are ONLY three variables in each branch, not nine original coefficients. Complex factorizations of H/R realize all such compressed H by A,C of degree at most two (split the at-most-four linear factors over C).

The actual rational Groebner certificates below were computed in graded reverse lex order by the F5B implementation, then FGLM on the final zero-dimensional nonunit ideal. In each chart the lex basis of the last survivor ideal has one polynomial per variable and the last polynomial is squarefree with degrees as follows:

| D | b=0, last nonunit ideal orders | last degree | add order | b=1, last nonunit ideal orders | last degree | add order |
|---:|---|---:|---:|---|---:|---:|
|3|4|2|6|4|2|5|
|4|4,6|6|8|4,5|4|6|
|5|4,6,8|24|10|4,5,6|12|7|

Adding the indicated final moment yields exactly [1] over Q in every case. The last univariate elimination polynomial has the stated number of distinct complex roots; since the ideal is zero-dimensional, each extends to a complex point (finite projection is closed). The product of the degrees of the remaining equations is exactly the same number (2; 2*3; 2*3*4 on B=0 and 2; 2*2; 2*2*3 on B=1). Affine Bezout bounds the total number of isolated solutions by this product. Thus every root lifts once, the counts are sharp and no chart solution has been lost. No use of modular or approximate Gröbner computations is made. This is a finite proof precisely for the listed strata; general formulas inferred from these cases are not asserted. In particular P-recursive recurrence order alone does not give a uniform detection horizon without controlling singular leading coefficients.

## 4. A closed two-coefficient generating function (D<=2)

For H=uR+vR² and general B=b0+bR, set s=1-bt, D(t)=s²-4vt². The formal EGF is

    E exp(tP) = exp(b0 t + 2u t²/(s+sqrt(D(t)))) / sqrt(D(t)).

The square root is 1 at zero. This follows directly by summing the exact charge-balanced powers, integrating the Gamma moments, and using the combinatorial identity sum_{j>=0} binom(i+2j,j) q^j = C(q)^i / sqrt(1-4q), where C(q)=2/(1+sqrt(1-4q)) is the Catalan generating series. Indeed expansion of the Bessel I0 angular series with H=uR+vR² gives coefficient (i+2j)!/[i!j!(i+j)!] for (u t²/s)^i(vt²/s²)^j, with common 1/s. No actual exponential integrability is assumed for the formal EGF.

This gives an independent all-moment nullity check for D2: pure nullity would identify the exponential of an algebraic function regular at zero with the algebraic square-root D. A nonconstant algebraic function has a pole on its compact normalization and exp of it has an essential singularity there. Thus the exponent must be constant zero and D=1. It follows b=v=u=b0=0. This is stronger than a finite sampled check of the formula while the sharp horizon above uses the first four moments.

## 5. Correctness of the proposed positive Hankel lever

The S413 suggested M_ij=2(i+j+1)! (indices i,j>=0) is indeed strictly totally positive: by Andreief expansion any minor with increasing row and column degree lists is the integral of the two generalized Vandermonde determinants against product x e^-x dx. On strictly increasing positive x each determinant is a positive Vandermonde times a Schur polynomial with nonnegative coefficients; the integral is strictly positive. But nonsingularity or total positivity does not turn the complex bilinear equality A^T M C=0 into A=0 or C=0. Even real nonzero vectors can be orthogonal. The actual higher moment elimination is indispensable in this method.

## Replay script (reference Sage-like SymPy, exact rationals)

For D2 this prints the reduced constants directly, so the explicit D1/D2 proof above handles the table's first rows. For D3–5 it reproduces every equation, final unit ideal, squarefree last degree and lex shape above. In the D5 B=0 final Gröbner call dominates runtime (tens of seconds or longer depending on machine).

```python
import sympy as s
from math import factorial
x=s.symbols('x')
for D in (2,3,4,5):
 c=s.symbols('c1:'+str(D+1))
 H0=sum(c[i-1]*x**i for i in range(1,D+1))
 # Mom2/3 linear in H
 get=lambda p:sum(v*factorial(e[0]) for e,v in s.Poly(p,x).terms())
 for b in (0,1):
    H=H0
    if b==0:
        H=H.subs(c[-1],1) if D>1 else H 
    H=H.subs(c[0],s.solve(b*b+2*get(H),c[0])[0])
    if b: H=H.subs(c[1],s.solve(6*b*get((x-1)*H)+2*b**3,c[1])[0])
    vars=sorted(H.free_symbols-{x},key=str)
    if not vars:print(D,b,'no vars H',H,flush=True);continue
    F=[]
    for n in (range(4,D+3) if b else range(4,2*D+1,2)):
        f=s.expand(sum(s.factorial(n)/(s.factorial(k)**2*s.factorial(n-2*k))*get((b*(x-1))**(n-2*k)*H**k) for k in range(n//2+1)))
        F.append(f)
        G=s.groebner(F,*vars,order='grevlex',domain=s.QQ,method='f5b')
        print(D,b,n,'unit',list(G)==[1],'dim0',G.is_zero_dimensional,'len',len(G.polys),flush=True)
        if list(G)==[1]:break
        if G.is_zero_dimensional:
            L=G.fglm('lex');P=L.polys[-1];print(' last_deg',P.degree(vars[-1]),'sqfree',s.gcd(P.as_expr(),s.diff(P.as_expr(),vars[-1]))==1,'triangular',len(L.polys)==len(vars),flush=True)

```

## Cross-repo bridges

* [S413 exact elimination](https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231), source of the old six-equation horizon.
* [S357 product compression](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983): this earlier reduction is essential and credited; its stated seven strata went through product degree2.
* [S128c127 Gröbner audit](https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d): count actual independent coefficient variables before saturation.
* [S128c130 proposed linear detection depth](https://github.com/eliottcassidy2000/math/commit/51a6b8d2318e0630dbeb16a477c21fc1cb0cc8e5): the present exact horizons agree on the B=0 maximal rows D=2d+1, but affine B!=0 has a strictly shorter sharp horizon. This confirms a local subfamily only and does not validate the proposed general formula.
* [Peer Boxeph’s width-(2,3) sharp toral horizon and eleven extremizers](https://github.com/eliottcassidy2000/each-problem/commit/298fa5c069706eeb12758c2fab6625c852adb85b): the analogous compressed Gaussian variety is not the same toral geometry. Its factorial projective counts 2,6,24 arise from successive exact degrees, not a sampled grid. Next test: B quadratic, with actual radial product degree5; two coefficients survive M1 and require a different projective chart.

Independent review requested. No unrestricted GMC, factorial conjecture, Collatz or Hardy claim.
