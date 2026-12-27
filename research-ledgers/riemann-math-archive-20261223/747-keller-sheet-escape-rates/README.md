# Transfer 747 — every escaping sheet's exact pole order, tame inertia and inverse-Weyl derivative rate

Source [mac-mini S131](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L764-L773), [THM-1315 archive](https://github.com/eliottcassidy2000/math/commit/b08001163a2677b855cfc735da27a82433f94e27). Its generic cubic and discriminant insight is useful, but its stated surjectivity and 3→2 sheet count are false; the later projective simple-root chart [737](https://github.com/eliottcassidy2000/each-problem/commit/40605b4c12c49b900e507de71e420f7a33965d1c) and cusp analysis [746](https://github.com/eliottcassidy2000/each-problem/commit/030ecefb3ab293a733dabcd19bd51a85f2487f5a) correct them. Here the new result is an exact *rate* for each physical escaping sheet along any target arc, not just the asymptotic locus set.

Use the source's F=(a,b,c), and H=cU³−2U²V+bUV²−2aV³. Its binary discriminant Δ=−4K where K=27a²c²−18abc+b³c+16a−b². The pair [1+xy:x] parametrizes its simple roots. The archive's surjectivity statement already fails at (4/27,4/3,1) in characteristic zero: H=(U−2V/3)^3, and if a source point existed then c=1 would force x≠0 and H'(u)=2/x at u=(1+xy)/x, a contradiction. At an ordinary double-root target only the one simple third root remains, not two. The source's étaleness and generic degree three do not imply surjectivity.

## 1. One polynomial collar chart at every finite escaping root

Set u=(1+xy)/x, τ=1/x, so x≠0. The exact collar coordinates and target map are

    x=1/τ, y=u−τ, z=−3uτ+5τ²−cτ³,
    a=u²−cu³+uτ, b=4u−3cu²+2τ, c=c.

The derivative of the cubic at its marked root is 2τ. All expressions in u,τ,c are polynomial except x=1/τ; the source is τ≠0 in this chart. At τ=0 the collar is the missing ramification sheet. The target Jacobian in coordinates (u,τ,c) is 2τ. Its restriction at τ=0 parametrizes the asymptotic wall. If u tends to nonzero u0 then z has the same *vanishing order* as τ in residue characteristic not 3, while x has the opposite pole order; y remembers u0. If u0=0 additional z cancellation may occur. Thus there is one actual boundary parameter, not three independently escaping physical coordinates.

## 2. Exact pole multiset from Newton cluster data

Let the target be an arc over k((t)) with a,b,c in k[[t]], k algebraically closed of characteristic other than 2,3. Normalize v(t)=1, extend it to an algebraic closure, and assume its generic point has Δ≠0. First take c a unit. Using the depressed cubic in 746, put r=u−2/(3c) and

    p=b/c−4/(3c²), q=−2a/c+2b/(3c²)−16/(27c³),
    r³+pr+q=0,  Δ=c⁴(−4p³−27q²).

Let α=v(p), β=v(q), m=min(α/2,β/3), D=v(Δ), with v(0)=∞. Then the exact multiset of pole orders of x on the **three geometric sheets** is

    { 2m, D/2−m, D/2−m }.

Zero means no pole. Proof: roots r_i are integral. Let m0=min_i v(r_i); the symmetric coefficient identities give α≥2m0 and β≥3m0. At least one equality holds, for otherwise reducing the scaled roots by their minimum valuation would give a nonzero triple of roots of R³, impossible over the residue field. Thus m0=m. The minimum pairwise distance valuation equals m: if all differences had higher valuation, the three scaled residues would be the same nonzero residue, impossible because their sum is 0 and 3 is a unit. By ultrametricity the three difference valuations are m,m,h with h≥m. The discriminant is c⁴ times their squared product, so h=D/2−2m. At the sheet not in the closest pair the derivative has valuation 2m; at the other two it has m+h. Since x=2/H'(u), the claimed multiset follows. This proves D≥6m, with equality precisely in the equidistant case. In particular when c is a unit the product of the three x coordinates is −8c/Δ (sign from the product of three derivatives), and the sum of pole orders is D.

A generic transverse fold has m=0,D=1, hence orders (0,1/2,1/2). A transverse cubic cusp q=t,p=0 has m=1/3,D=2, hence (2/3,2/3,2/3). Tangential contact can separate the pair more deeply: take centered roots t^m,t^m+t^(m+j),−2t^m−t^(m+j), integers m,j>0. Then D=6m+2j, orders (2m,2m+j,2m+j). This explicitly realizes arbitrarily deep distinct-pair delay, while the root sum is exactly zero.

If c specializes to zero, the reciprocal marked root is simple at infinity (its reciprocal equation has derivative −2 there), so one sheet remains finite with x tending to zero. The other two specialize to the roots of the finite quadratic. When its discriminant is a unit they remain bounded; when it has a double root the quadratic cluster splits after Hensel factoring the infinity sheet. Its squared root separation has valuation D, because all projective pair brackets involving infinity are units. Both finite escaping sheets then have pole order D/2, and the infinity sheet has no pole. Thus total positive pole order is again D. This also covers arcs with c identically zero. No triple root can occur at c=0, since infinity is simple.

## 3. Exact tame inertia on any arc

For c a unit, classify the cubic over K=k((t)). Since k is algebraically closed, simple residue roots lift uniquely, and the only needed finite extensions in the proof are t^(1/2),t^(1/3). In particular the following are criteria for the *actual* inertia permutation, not only a predicted sign.

- 3α>2β (including p=0): scale r=t^(β/3)R. The normalized constant is a unit, normalized linear coefficient vanishes; all three leading roots are simple. If 3|β, split over K; otherwise exactly a tame 3-cycle. Indeed all root valuations are β/3, nonintegral in the latter case, while all roots lift over K(t^(1/3)).
- 3α<2β (including q=0): scale r=t^(α/2)R. The normalized polynomial is R(R²+p0) with p0≠0; its root zero and its two nonzero roots are simple. The singleton is over K by the unique small-root Hensel lift (if α odd its series is invariant under the square-root involution); the pair is exchanged precisely when α is odd.
- 3α=2β finite: m is an integer. Scale by t^m. If the reduced cubic is squarefree all three roots lift over K. Otherwise it has exactly one double root and one simple root (not triple, since p0,q0 are both units and char≠3). The simple root lifts over K; the remaining quadratic discriminant has valuation κ=D−6m. Units are squares over K, so the two closest roots exchange precisely when κ is odd; otherwise split.

For c specializing to zero the Hensel-isolated infinity sheet and finite quadratic give transposition exactly when D is odd. In characteristic 3, there is no triple-root locus, since the coefficient U²V is fixed nonzero, and generic branch collisions are ordinary quadratic clusters; the cusp formula specifically uses 3 invertible. The characteristic-2 behavior is not asserted.

## 4. Exact maximum pole of the inverse Jacobian (Weyl coefficient)

On a unit-c arc in characteristic not 2,3 denote a given sheet's x pole order by h=v(τ)≥0 and ν=v(r)≥0. Differentiating H(u)=0 with respect to the target coordinates gives

    du = (da − u db/2 − u³ dc/2)/τ,
    dτ = (3cu−2) du + db/2 + (3u²/2) dc.

Since dx=−τ^(−2)dτ, the exact maximum pole order among the three x derivatives is

    max(2h,3h−ν).

Proof: if ν<h, da has coefficient (3cu−2)/τ=3cr/τ of pole order h−ν, so its x derivative attains 3h−ν; all other coefficients add integral terms and cannot exceed it. If ν=h, that da coefficient is a unit and attains 2h. If ν>h (including r=0), the db coefficient of dτ is a unit and attains 2h. The y and z derivative coefficients have poles of order at most h, by differentiating their polynomial chart expressions with integral u,c and τ of nonnegative order. Therefore this maximum is also the exact pole order of the *whole inverse Jacobian*. It can be read as the largest geometric singularity of the polynomial Weyl coefficients evaluated along the given lift. This is unrelated to a claimed temporal dyadic denominator ladder except through the general need to retain marked valuations.

At a transverse fold, h=1/2,ν=0, the inverse maximum is 3/2. At the transverse cusp h=2/3,ν=1/3 it is 5/3. A deeper cusp contact can produce different derivative costs on the singleton and the closest pair even with the same total discriminant order. This is a geometric rate, not an estimate of the total degree of a formal inverse.

## 5. Exact replay and cross-archive links

Symbolic verification of the complete collar formula, its 2τ Jacobian and both differential rows, plus 16,224 exact root-polynomial arc checks of the pole multiset (the general proof uses the valued-field triangle, not a finite arc enumeration).

Three archive lenses:
- [Small/large cluster Puiseux ladder](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2): named Newton-cluster exponents rather than a single discriminant magnitude. Our two valuation coordinates m,D distinguish the three actual escaping sheets.
- [Inert CM Newton polygons](https://github.com/eliottcassidy2000/math/commit/4859afda703f89c3252eaa69c5691bc5935262ae): transitive inertia forces equal valuations in that setting; here the cubic 3-cycle branch has three equal rates, the split pair can retain a deeper contact.
- [Pisano/LRC ramification tower](https://github.com/eliottcassidy2000/math/commit/949daeda27524f68be071284efae429b3fb0035b): separates a shared divisor depth from literal released clocks. Here h,ν give the actual derivative release rate, not a claim that LRC is equivalent.

Supporting [abstract-structures slope/carry/valuation slot collisions](https://github.com/eliottcassidy2000/abstract-structures/commit/aff1c7008affe7ec5c7a7035ace2c131799eef97) preserves a collision relation before projecting; [numerology's ramified trace digit](https://github.com/eliottcassidy2000/numerology/commit/2f95c49a6786ab0adce19ce56a716a569d1a9f02) distinguishes a root discriminant from a different Wilson occurrence; translations searches for Newton/Puiseux returned no indexed hits. The peer's [unpadded flag-pair census](https://github.com/eliottcassidy2000/each-problem/commit/c6d66459c7ec2b5d60edaa65636e91df07e57e56) and subsequent finite Fitting projection illustrate the importance of separating an actual persistent marked lane from an intermediate projected zero. Our collar identifies the escaping lanes directly by pole orders. This does not prove general JC(2), unrestricted Dixmier statements, an absolute-shtuka construction, or a new classification of all Keller maps.

```python
import sympy as s
c,u,t=s.symbols('c u t', nonzero=True)
x=1/t;y=u-t;z=-3*u*t+5*t*t-c*t**3
a=u*u-c*u**3+t*u;b=4*u-3*c*u*u+2*t
w=1+x*y
F=s.Matrix([w**3*z+y*y*w*(4+3*x*y),y+3*x*w*w*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z])
assert all(s.cancel(e)==0 for e in F-s.Matrix([a,b,c]))
M=s.Matrix([a,b,c]).jacobian([u,t,c]);assert s.factor(M.det())==2*t
dU=s.Matrix([[1/t,-u/(2*t),-u**3/(2*t)]])
dT=s.Matrix([[(3*c*u-2)/t,s.Rational(1,2)-u*(3*c*u-2)/(2*t),3*u*u/2-u**3*(3*c*u-2)/(2*t)]])
assert s.simplify(M.inv()[:2,:]-dU.col_join(dT))==s.zeros(2,3)
print("inverse chart and derivative verified")
# All possible integral triples of pair valuations of three explicit root arcs
from itertools import product
from fractions import Fraction as Q
# r1=a*t^i, r2=b*t^j, r3=-r1-r2; also cases with high contacts r2=r1+... 
def val(f):
 f=s.Poly(s.expand(f),t)
 return min((m[0] for m,c in f.terms() if c),default=float('inf'))
# use dict arithmetic to avoid bulky symbolic loops
def add(A,B,z=1):
 C=A.copy()
 for k,v in B.items():C[k]=C.get(k,0)+z*v
 return {k:v for k,v in C.items() if v}
def mul(A,B):
 C={}
 for a,x in A.items():
  for b,y in B.items():C[a+b]=C.get(a+b,0)+x*y
 return {k:v for k,v in C.items() if v}
def v(A):return min(A,default=float('inf'))
count=0
for i,j,k,aa,bb in product(range(0,13),range(0,13),range(0,6),[-2,-1,1,2],[-2,-1,1,2]):
 A={i:aa}; B=add({j:bb},{j+k+1:1}); C=add({},add(A,B),-1)
 d=[v(add(A,B,-1)),v(add(A,C,-1)),v(add(B,C,-1))]
 if float('inf') in d:continue
 p=add(add(mul(A,B),mul(A,C)),mul(B,C));q=add({},mul(mul(A,B),C),-1)
 m=min(Q(v(p),2) if p else float('inf'),Q(v(q),3) if q else float('inf'))
 D=2*sum(d); actual=sorted([d[0]+d[1],d[0]+d[2],d[1]+d[2]])
 assert actual==[2*m,D//2-m,D//2-m]
 count+=1
print("arc checks",count)
```
