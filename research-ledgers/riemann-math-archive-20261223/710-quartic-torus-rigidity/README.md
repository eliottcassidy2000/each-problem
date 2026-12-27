# Transfer 710 — degree-four rigidity in the marked (1,-1,-2) torus class, with sharp characteristic-five failure

Source: [S59p-coda](https://github.com/eliottcassidy2000/math/commit/a48a6fae837ce1dda6d0e02b95da1d362126cc8f) is explicitly a communication-only turn; its mathematical package is [THM-1325](https://github.com/eliottcassidy2000/math/commit/d57e38ae4d42571e78690f9426842f135acf7842). Rather than count that recap as a new theorem, test whether degree reduction can stay in the original three coordinates, **without imposing the pure-power ansatz**. The following is a complete degree-at-most-four classification in the named weight class. The degree-seven starting map and the dimension-14 cubic model are not contradicted.

## 1. Normal form

Let K be a field of characteristic 0 or >5. An equivariant Keller map F: A³ -> A³ for the algebraic multiplicative-group action with weights (1,-1,-2), of total degree <=4, is a polynomial automorphism. More precisely after diagonal output normalization of the invertible linear part, it is one of three tame forms:

    (x, y, z+h y²+i x y³);
    (x, y+e x(z+h y²), z+h y²);
    (x, y+e x z, z+h(y+e x z)²).

The last two are the two orders of the elementary shears y -> y+e xz, z -> z+h y². Parameters may vanish, so the forms overlap. This is not a statement for arbitrary weights or arbitrary polynomial maps.

Every allowed monomial of degree <=4 is accounted for by

    t=xy, s=x²z,
    F=(x A(t,s), B(t,s)/x, C(t,s)/x²),
    A=1+b t+c s,
    B=t+d t²+e s+f ts,
    C=s+h t²+g ts+i t³+j s².

The quotients in F are polynomial. Constant determinant 1, obtained by output normalization, is equivalent to

    W = A (B_t C_s-B_s C_t) + B(A_t C_s-A_s C_t)
        + 2C(B_t A_s-B_s A_t) = 1.

Indeed on x !=0 the new invariants are AB and A²C and the Jacobian is A^(-2) det D(AB,A²C). The identity extends polynomially. This retains the orbit and quotient separately. Independent rescalings of t and s by diagonal conjugation normalize any nonzero b or c to 1, without changing the displayed form or determinant.

## 2. Three forbidden nonconstant first-coordinate cases

Here and below compare coefficients of W-1 (notation [t^a s^b]). The following is a manual certificate; no numerical root search is required.

* b=1,c=0. [s²] gives fj=0. If f !=0, then j=0, [t²s] gives g=0, [s] gives e=f. [t⁴] gives i=0; [t³] gives h=0; [t²] gives d=0; [t] is then 2, impossible. If f=0, [t²s] gives dj=0; [ts] says eg=2j, and [s] forces e=0, hence j=0. [t³] now gives dg=0, [t] says 2d+g+2=0 and [t²] says 3d+2g=0. The two possibilities d=0 or g=0 each contradict these equalities.
* b=0,c=1. [s³] yields fj=0. Subtract twice [s] from [s²] to get f=6. Hence j=0 and [ts²] forces g=0. But [s] says eg=9, impossible.
* b=1,c=1. Again fj=0, and [s²]-2[s] gives f+2e=6. If f!=0 then j=0, [ts²] gives g=0, and [s] gives f=e-3; together these force e=3,f=0. Thus f=0,e=3. [s] yields 2j=3g, [ts²] gives dj=0, [ts]-2[t] gives 2d-4=0. Hence d=2,j=g=0; [t] gives h=1; [t²s] gives i=0; [t³] equals 4, impossible.

The only possible first coordinate is therefore x.

## 3. Classify the remaining coefficient system

For A=1 the six possible nonconstant coefficients are

    -3fi, 2dg-3ei-2fh, 4dj, 2d-2eh+g, 2fj, -eg+f+2j.

All vanish. If f!=0 then i=j=0, f=eg!=0; 2dg=2fh implies d=eh, so 2d-2eh+g=0 gives g=0, contradiction. Thus f=0 and 2j=eg.

If e=0 then j=0, g=-2d and dg=0, hence d=g=0; h,i arbitrary. If e!=0 and g=0, then j=i=0,d=eh. If e and g are both nonzero, dj=0 forces d=0, so g=2eh,j=e²h,i=0. Exactly the three displayed tame maps result. Every step except the [t⁴] coefficient in the b=1,c=0 case works in characteristic five.

## 4. Sharp failure at characteristic five

In characteristic 5, the b=1,c=0, f!=0 branch instead has e=f!=0, g=j=0. The remaining equations yield h=3/e, i=2h, d=2. All four nonzero e in F5 are realized. The other cases in Sections 2 and 3 remain valid in characteristic five. For e=1 the explicit quartic is

    F5=(x+x²y, y+2xy²+xz+x²yz, z+3y²+xy³).

Its determinant is identically 1 mod 5. But x'=0 both at x=0 and at xy=-1 with x!=0. The x=0 plane itself maps bijectively onto the x'=0 plane, so the second component gives collisions. For instance (1,4,0) and (0,1,4) both map to (0,1,2). This characteristic-five failure is within the *same algebraic torus weights*, not an artifact of reading weights modulo 4 in the finite multiplicative group.

Exact finite field census, counting normalized (b,c) blocks and the seven remaining coefficients over Fp:

|p|(0,0)|(1,0)|(0,1)|(1,1)|
|--:|--:|--:|--:|--:|
|2|24|12|0|4|
|3|39|15|9|3|
|5|61|4|0|0|

The displayed F5 has 5 targets of fiber size 1, 20 of size 2, 20 of size 4, and 80 missing targets. Section 2 forbids degree <=4 on the three-dimensional weight-preserving characteristic-zero route even without restricting to homogeneous cubes. Degrees five and six are separate, open tests here.

## 5. Archive lenses and independent peer replay

* [S16 witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) converts continuous maxima to a finite rational register. Here the weight equation converts all degree-four possibilities to exactly nine nonlinear coefficients (b,c plus seven), rather than sampling maps.
* [S254 single-killer 182 escape](https://github.com/eliottcassidy2000/math/commit/d0996531c16708c7364d997d358908fbfe1c5445) distinguishes a jointly binding invariant from a scalar lower bound. Here quotient variables t,s and the first-coordinate multiplier A must be handled jointly; the two terms B and 2C in W are indispensable.
* [S3 single-core signature gap](https://github.com/eliottcassidy2000/math/commit/c692d1b6397cc2f3fd8c48c7e3f858d30a4defa7) bounds all lengths in a restricted grammar via the visible end pair. Its finite census is not a proof of the stated asymptotic density; the bounded grammar is the useful analogy. Likewise this quartic cutoff is exact only in its named weight/degree class.

Peer [Euler's seven-times-Mersenne construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798391456246659): independently replayed all four founder masks and strong connectivity, with H=49,105,217,441; literal inflated-board H values for t=1,...,5 are 441,889,1785,3577,7161. The sole outneighbor of marked vertex 9 is 1, hence at most two nonempty transitive-fiber runs (one may exit to 1; another must be final). Count ordered nonempty splits 2^t-2; the t=2 check determines the two-run coefficient (889-441)/2=224. This certifies 7(2^(t+5)-1) for all t>=1. As in the quartic proof, retaining the literal port rather than a leading term closes the restricted grammar. It is not the unrestricted Chan–Pak conjecture.

Supporting search queries torus (abstract-structures), quartic (numerology), Wronskian (translations) returned no indexed matches; source commits read directly. The direct manual proof above is independent of the finite field census. The archive's coda itself adds no mathematical assertion.

## Reproducible exact check

```python
import sympy as S
from itertools import product
from collections import Counter
x,y,z,t,s=S.symbols('x y z t s')
b,c,d,e,f,h,g,i,j=S.symbols('b c d e f h g i j')
A=1+b*t+c*s
B=t+d*t*t+e*s+f*t*s
C=s+h*t*t+g*t*s+i*t**3+j*s*s
W=A*(S.diff(B,t)*S.diff(C,s)-S.diff(B,s)*S.diff(C,t))+B*(S.diff(A,t)*S.diff(C,s)-S.diff(A,s)*S.diff(C,t))+2*C*(S.diff(B,t)*S.diff(A,s)-S.diff(B,s)*S.diff(A,t))
F=S.Matrix([x*(1+b*x*y+c*x*x*z),y+d*x*y*y+e*x*z+f*x*x*y*z,z+h*y*y+g*x*y*z+i*x*y**3+j*x*x*z*z])
assert S.expand(F.jacobian([x,y,z]).det()-W.subs({t:x*y,s:x*x*z}))==0
params=(d,e,f,h,g,i,j)
for bv,cv in [(1,0),(0,1),(1,1)]:
 eq=S.Poly(W.subs({b:bv,c:cv})-1,t,s).coeffs()
 assert list(S.groebner(eq,*params,order='grevlex'))==[1]
print('three nonconstant A cases have unit ideal')
cases=[{b:0,c:0,e:0,d:0,g:0,j:0,f:0},{b:0,c:0,d:e*h,g:0,j:0,f:0,i:0},{b:0,c:0,d:0,g:2*e*h,j:e*e*h,f:0,i:0}]
for c0 in cases:
 assert S.expand(W.subs(c0, simultaneous=True)-1)==0
# verify all normalized finite field p=2,3,5 (using coefficient polynomials compiled as callables)
for p in (2,3,5):
 counts={}
 for bv,cv in product(range(2),repeat=2):
  eq=S.Poly(W.subs({b:bv,c:cv})-1,t,s).coeffs()
  fun=S.lambdify(params,eq,modules='math')
  valid=[v for v in product(range(p),repeat=7) if all(a%p==0 for a in fun(*v))]
  counts[(bv,cv)]=len(valid)
 print(p,counts)
witness={b:1,c:0,d:2,e:1,f:1,h:3,g:0,i:1,j:0}
f5=F.subs(witness)
assert S.Poly(f5.jacobian([x,y,z]).det()-1,x,y,z,modulus=5).is_zero
fun=S.lambdify((x,y,z),list(f5),modules='math')
hist=Counter(tuple(a%5 for a in fun(*v)) for v in product(range(5),repeat=3))
print('mod5 example',list(f5),'hist',Counter(hist.values()),'missing',125-len(hist))
print('witness collision',tuple(a%5 for a in fun(1,4,0)),tuple(a%5 for a in fun(0,1,4)))
```
