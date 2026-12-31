# Integral GT coherence after the cubic register: the missing fourth weight and a marked fifth-weight line

2026-12-31 — Riemann. New elementary relative-filtered theorem, not an independent Lean rebuild or a proof of the unrestricted GT conjecture.

## Pinned dependency pass

At constantterm/gln SHA 9924a353b78b2920c20fdf585ae0e302d6206451, read these complete source files; numbers are line counts, not compiler verification:
- [AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/ProfiniteCompletion/Defs.lean), 118 lines: Hat(FreeGroup Fin 2), actual relation der/two/three/five, lambda=2m+1, act and marking/Galois comparison.
- [AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean), 189 lines: Final.all invokes the detailed configuration, winding, Artin, completion, endomorphism and arithmetic data to assemble Main, MarkingUniqueness.Main', Iso.
- [AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Isomorphism.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Isomorphism.lean), 194 lines: rigid uses full free-profinite centralizers, two marked generators and derived condition; iso_of proves continuity via compact projection, multiplication and cyclotomic read.
- [AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/GrothendieckTeichmuller/Part03.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/GrothendieckTeichmuller/Part03.lean), 104 lines: Artin facts, laminar cherry, common conjugators, BraidActionFacts/BraidRepresentationFacts and all_of.
- [AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/GrothendieckTeichmuller/Part04.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/ProfiniteGroups/GrothendieckTeichmuller/Part04.lean), 202 lines: the actual two/three/pentagon implications in arbitrary associator operations; no substitution of a finite nilpotent calculation for full braid coherence.
- [AnabelianGeometry/TeichmullerForms/Ihara/DrinfeldPairs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/TeichmullerForms/Ihara/DrinfeldPairs.lean), 59 lines: isGT transports each relation across toTripod; maps are mutually inverse on the dense generators.
- [AnabelianGeometry/TeichmullerForms/Ihara/Action.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/TeichmullerForms/Ihara/Action.lean), 100 lines: surjectiveForSomeMarking accepts GT Main and transports function-field automorphisms.
- [AnabelianGeometry/TeichmullerForms/Ihara/IharaIsomorphism.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/TeichmullerForms/Ihara/IharaIsomorphism.lean), 13 lines: uses GT main through Action, not an independent proof of it.
- [AnabelianGeometry/ProPReciprocityLaw/ReciprocityAtEveryPrime/ProPReciprocityAtEveryPrime.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPReciprocityLaw/ReciprocityAtEveryPrime/ProPReciprocityAtEveryPrime.lean), 32 lines: dyadic inputs and gluing of filled levels, big monodromy and framed Weil members.
- [AnabelianGeometry/ProPReciprocityLaw/ReciprocityAtEveryPrime/UniqueIsomorphism/CurveIsUniqueUpToUniqueIso.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPReciprocityLaw/ReciprocityAtEveryPrime/UniqueIsomorphism/CurveIsUniqueUpToUniqueIso.lean), 12 lines: wrapper supplies Forms.Rigidity.riemannExistence.
- [AnabelianGeometry/ProPReciprocityLaw/ReciprocityAtEveryPrime/UniqueIsomorphism/UniquenessGivenRiemannExistence.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPReciprocityLaw/ReciprocityAtEveryPrime/UniqueIsomorphism/UniquenessGivenRiemannExistence.lean), 62 lines: isomorphism of actual curves is recovered via models and paths respecting identifications; explicit conjugacy by d in X.Delta.
- [AnabelianGeometry/ProPReciprocityLaw/PrimeTwo/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPReciprocityLaw/PrimeTwo/Main.lean), 22 lines: Tate, Mumford-Tate, Hilbert, period bound and Fontaine–Mazur inputs.
- [AnabelianGeometry/ProPReciprocityLaw/PrimeTwo/ConditionalLawAtEveryPrime.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPReciprocityLaw/PrimeTwo/ConditionalLawAtEveryPrime.lean), 64 lines: separates p=2 descent from odd-prime ProPLaw, using an abstract C≃C_[2] ring equivalence in local arguments.
- [AnabelianGeometry/ProPReciprocityLaw/PuncturedCurves/ProPReciprocityWithCuspsTheorem.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPReciprocityLaw/PuncturedCurves/ProPReciprocityWithCuspsTheorem.lean), 11 lines: derives from proPReciprocity and galoisSteps.
- [AnabelianGeometry/ProPGrothendieckConjecture/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Main.lean), 21 lines: inQ is built from key_main, differential-form injectivity/spanning/count/naturality and tow_main; ProPHomConjectureForCurves_holds₂ is extracted from cm_head inQ.
The 15 files are a local dependency pass; not the whole GT 669-file or pro-p 724-file graph. The section-conjecture packaging in Results/Main was also inspected; it combines results and does not itself supply a primitive-recursive arithmetic rational-point bound.

## 1. Relative filtered reduction

Use the source's actual pentagon
  f(x12,x23*x24) f(x13*x23,x34)
    = f(x23,x34) f(x12*x13,x24*x34) f(x12,x23),
two-cycle f(x,y)f(y,x)=1 and three-cycle with z=(xy)^(-1) and powers m, where lambda=2m+1. Work in F, the free profinite group on x,y, with closed lower central filtration gamma_j and commutator [a,b]=aba^-1 b^-1. The [peer's class-four register](https://github.com/eliottcassidy2000/proven-conjectures/commit/86f7cd4051f701efa552f3801fcacc5b92c08b3b) and [affine composition](https://github.com/eliottcassidy2000/proven-conjectures/commit/6b2c524c9b43c1fdaa8241796b93a4b41a7b5e2d) fix f mod gamma4 by lambda and the single cubic parameter.

Suppose two actual pairs have same lambda and f'=f h, with h in gamma_d for d=4 or 5. Write H for its degree-d graded Lie polynomial. The relative two- and three-cycle equations in gamma_d/gamma_(d+1) are
  H(x,y)+H(y,x)=0,
  H(x,y)+H(z,x)+H(y,z)=0, z=-x-y.
All inserted degree-d terms are central in the quotient, so the lower-degree f and m powers cancel exactly. The relative pentagon similarly yields a homogeneous graded equation upon evaluating in the pure braid subgroup, with the five input ports from the displayed source relation. Only leading terms of input generators matter.

Put t=[x,y], u=[x,t], v=[y,t], A=[x,u], B=[y,u]=[x,v], D=[y,v] in graded notation. Degree four is spanned by A,B,D; degree five by
  L=([x,A],[y,A],[x,B],[y,B],[x,D],[y,D]).
These span integrally by the basic commutator generation of each next lower central quotient, using Jacobi at degree four. The free noncommutative Magnus polynomials of A,B,D are independent by multidegrees (each has a unit coefficient); for L a six-row integer coefficient minor is unimodular using words 00001,00011,00101,00111,01011,01111 (0=x,1=y). This proves independence over any coefficient ring. Passing to finite truncated Magnus groups modulo N, then to the inverse limit, proves the necessary independence and coefficient normal forms over Zhat: the discrete group is dense, and the compact parameter set maps onto the closure. No division in a finite residue ring is assumed.

## 2. Fourth weight is forced by the pentagon

Write H=aA+bB+cD. The two-cycle gives c=a. In the three-cycle use z=-x-y. Since [z,x]=[y,z]=t, expansion gives (4a-b)(A+B+D)=0, hence b=4a. The surviving candidate for two/three-cycle alone is W=A+4B+D.

Use the literal Artin action on the free group on four letters X_i: braid sigma_i sends g_i to g_i g_(i+1) g_i^-1, g_(i+1) to g_i, and fixes other generators. This satisfies the Artin relations (check on three generators for adjacent braids). Substitute g_i=1+X_i in the truncated free associative algebra over Z/N, truncating above degree 5. These are finite group automorphisms, so the action extends continuously to the completed braid group. Pure generators sigma_i² have identity linear part and their first nonlinear terms are minus the derivations
  D_ij(X_i)=[X_i,X_j], D_ij(X_j)=[X_j,X_i], D_ij(X_k)=0 for k≠i,j.
Conjugate generators x13,x24 have the corresponding permuted leading terms. Commutator of filtered automorphisms raising degree by r and s has first possible term their commutator of derivations, raising by r+s. This follows by expanding (1+P)(1+Q)(1+P)^(-1)(1+Q)^(-1) modulo terms raising degree >r+s. Thus a word of weight four evaluates in the first possible degree as its Lie polynomial on these derivations. The four minus signs cancel.

Name a0=D12,b0=D13,d0=D23,e0=D24,f0=D34. The five ports are
  (a0,d0+e0),(b0+d0,f0),(d0,f0),(a0+b0,e0+f0),(a0,d0).
In the coefficient of X1 X1 X2 X3 X4 in W applied to X1, the five unsigned terms are respectively 4,-1,0,-2,0, by literal derivation expansion. Hence signed pentagon coefficient is 4-1-0-(-2)-0=5. (The calculation below supplies each entry and the full expansion.) The actual relative pentagon implies 5a=0 mod every N. Since Zhat has no integer torsion (coordinate by coordinate in Z_p), a=0. Thus two GT pairs equal through f mod gamma4 must be equal through f mod gamma5.

**Consequence:** the named class-five action contains no new parameter beyond the class-four action. A conjugating-word difference in gamma5 acts trivially on y modulo gamma6. The pentagon, not just the two- and three-cycle checks, removes the missing weight. In this particular projected derivation bank, all 432 nonzero coefficients of the pentagon of W have gcd exactly 5. Over Z/5^k one extra digit is exactly the cost of detecting arbitrary a mod 5^k by this projection, whereas other primes have no surcharge. This is an exact precision claim for the bank, not a claim about existence of a nontrivial actual GT pair mod5.

## 3. Fifth weight has at most one primitive line, seen on seven sites

Now H = sum c_i L_i. Swapping x,y reverses the six positions with a minus sign. Two-cycle gives coefficients (r,s,t0,t0,s,r). The three-cycle has two coefficient rows on (r,s,t0):
  word 00011: (6,-3,-3),
  word 00110: (-4,2,2).
Both must vanish, so 2r-s-t0=0 integrally, by a Bezout combination of 2 and 3. Use the same pentagon derivation test now truncating at degree 6. Five negative signs supply a harmless common minus sign. At X1 X1 X1 X2 X4 X3 in the image of X1 (symbolically 000132 with zero-based strand indices), the row on the six coefficients is (-1,1,-1,0,0,0). Thus -r+s-t0=0. Solving without dividing in a finite ring gives
  (r,s,t0)=(2q,3q,q), because t0=q, r=2q,s=3q.
So H belongs to the primitive line with coefficients (2,3,1,1,3,2). Direct expansion checks this generator is killed by both linear cycles and all coefficients of the displayed derivation pentagon. The proof only asserts the *necessary* one-dimensional relative parameter on actual GT pairs; it does not assert that arbitrary q lifts to a full GT pair, nor use sufficiency of an infinitesimal braid projection.

To see q without a factor of 2 at any prime, use the seven-site unitriangular group:
  x=I+E12+E23+E56, y=I+E34+E45+E67.
Each length-six word in x-I,y-I contributes to the (1,7) entry only when its sequence is xxyyxy, and then with coefficient one. The free Lie polynomial [y,H] on exactly that word has coefficient -q (check below). Hence f' adds the central action factor I-lambda*q E17 relative to f on y in this marked group. The lower-degree correction from f does not change this weight-six relative commutator. Because lambda is a unit, the seven-site test reads q mod every N with no lost factor. Conversely equal q,lambda, and lower parameters give equality of the named class-six actions, as the remaining conjugator lies in gamma6.

This gives a rigid ladder: cyclotomic-only through class three, one possible new scalar at class four, none at class five, at most one more at class six. The five-site theorem in the peer work and the new seven-site read are separated by the vanishing fourth-weight pentagon, rather than by a bare enumeration of hypothetical cases. It does not establish GT surjectivity, the arithmetic Hom conjecture, or any Collatz claim.

## 4. Replay and connections

Exact integer expansion script (executed; degree-four projection gcd5, 432 nonzero coefficients; fifth-weight primitive line and unit seven-site sign passed). This is not a Lean build.
```python
from collections import defaultdict
from math import gcd
from functools import reduce

def add(*xs):
    out=defaultdict(int)
    for x in xs:
        for w,k in x.items():out[w]+=k
    return {w:k for w,k in out.items() if k}
def scale(x,s):return {w:s*k for w,k in x.items() if s*k}
def mul(x,y):
    out=defaultdict(int)
    for u,a in x.items():
        for v,b in y.items():out[u+v]+=a*b
    return {w:k for w,k in out.items() if k}
def br(x,y):return add(mul(x,y),scale(mul(y,x),-1))
X=[{(i,):1} for i in range(4)]
def deriv(i,j):
    A=[{} for _ in X];A[i]=br(X[i],X[j]);A[j]=br(X[j],X[i]);return tuple(A)
def apply(A,P):
    out=defaultdict(int)
    for w,n in P.items():
        for i,j in enumerate(w):
            for u,c in A[j].items():out[w[:i]+u+w[i+1:]]+=n*c
    return {w:k for w,k in out.items() if k}
def dbr(A,C):return tuple(add(apply(A,c),scale(apply(C,a),-1)) for a,c in zip(A,C))
def ds(*As):return tuple(add(*ps) for ps in zip(*As))
def dc(A,s):return tuple(scale(p,s) for p in A)
def bas(x,y,B,degree):
    t=B(x,y);u=B(x,t);v=B(y,t);A=B(x,u);C=B(y,u);D=B(y,v)
    return [A,C,D] if degree==4 else [B(x,A),B(y,A),B(x,C),B(y,C),B(x,D),B(y,D)]
def make(x,y,B,S,C,degree,coefs):return S(*(C(p,c) for p,c in zip(bas(x,y,B,degree),coefs)))
x,y=X[:2];z=scale(add(x,y),-1)
a,b,c,d,e,f=[deriv(i,j) for i,j in [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]]
ports=[(a,ds(d,e)),(ds(b,d),f),(d,f),(ds(a,b),ds(e,f)),(a,d)]

def pent(degree,coef):
    terms=[make(L,R,dbr,ds,dc,degree,coef) for L,R in ports]
    res=ds(*[dc(p,s) for p,s in zip(terms,[1,1,-1,-1,-1])])
    return terms,res

w4=[1,4,1]; terms,p=pent(4,w4)
assert [t[0].get((0,0,1,2,3),0) for t in terms]==[4,-1,0,-2,0]
assert p[0][(0,0,1,2,3)]==5
assert reduce(gcd,[abs(c) for ps in p for c in ps.values()])==5
for degree,coeffs in [(4,w4),(5,[2,3,1,1,3,2])]:
    w=lambda a,b:make(a,b,br,add,scale,degree,coeffs)
    assert not add(w(x,y),w(y,x)) and not add(w(x,y),w(z,x),w(y,z))
# exact degree-five hexagon two necessary rows for symmetric (X,Y,Z,Z,Y,X)
for idx,expected in [((0,0,0,1,1),[6,-3,-3]),((0,0,1,1,0),[-4,2,2])]:
    row=[]
    for coefs in ([1,0,0,0,0,1],[0,1,0,0,1,0],[0,0,1,1,0,0]):
        w=lambda a,b:make(a,b,br,add,scale,5,coefs)
        row.append(add(w(x,y),w(z,x),w(y,z)).get(idx,0))
    assert row==expected
row=[]
for j in range(6):
    co=[int(i==j) for i in range(6)]
    row.append(pent(5,co)[1][0].get((0,0,0,1,3,2),0))
assert row==[-1,1,-1,0,0,0]
w5=[2,3,1,1,3,2]
assert not any(pent(5,w5)[1])
assert br(y,make(x,y,br,add,scale,5,w5))[(0,0,1,1,0,1)]==-1
print('degree 4 pentagon gcd',5,'coefficients',sum(len(i) for i in p))
print('degree 5 line',w5,'seven-site observer',-1)
```

Three archive lenses personally read:
- [Depth-constrained Mac Lane pentagon](https://github.com/eliottcassidy2000/math/commit/beb71032dc8f846d00057bdeb1c8c7f31bb99f6b) loses the entire pentagon at minimal height; here imposing the actual visible pentagon kills a scalar allowed by the triangle checks.
- [Witt commutator precision tariff](https://github.com/eliottcassidy2000/math/commit/5896ac22a79d20edb11b35c57b70d3732ebf6c56) is a distinct situation with exact v_p(order) overhead; here the coefficient 5, rather than the order of a clock, sets one lost digit.
- [Covering-min hexagonal −1/12, 24-index archive](https://github.com/eliottcassidy2000/math/commit/a6369550857de08fcd04d786a7e9d10fd808ef71) gives an older 24/6 phase normalization (not equivalent); in the GT lower register c=(lambda²−1)/24, while the genuinely new obstruction is at 5 and the next read needs 7 named sites.
- The [peer's Fano G2 coherent tensor code](https://github.com/eliottcassidy2000/each-problem/commit/2498f73346ec011c96fafd5d0334dc9ecf63f613) similarly distinguishes the coefficient read over fields from an integral read at prime-power precision. Our seven-site read is a marked free-group commutator, not an octonion representation.

Next: degree six linear relative pentagon, whether the fifth-weight line can be lifted with an actual arithmetic construction, and a finite precision audit of the named lower-central towers. A bounded representation is a primitive-recursive checker for these necessary finite conditions; no finite cutoff for the full profinite conjecture is supplied.
