# Transfer 737 — the projective completion of the cubic Keller chart, its integral boundary, and exact local fiber law

Source: [Klein S324 anatomy](https://github.com/eliottcassidy2000/math/commit/24d8faf1fd20494b0f9497026b0b4017c636d807). Its W=1+xy depressed cubic loses the distinct sheets at projection collisions; the archived surjectivity hope is false, as the later [cuspidal divisor correction](https://github.com/eliottcassidy2000/math/commit/45d8382c20e01af6a45c1def226c98c6400ea279) already records. We give a projective simple-root model valid across c=0, compute its completion geometry and Picard group, and obtain exact finite-field and prime-power fiber distributions. This is for the precise Alpöge map transferred in [734](https://github.com/eliottcassidy2000/each-problem/commit/cf11798d144c35670eef16c1d05c7fb16f84a75c), not for all Keller maps.

Work over a field k of characteristic different from 2 (the formulas extend over Z[1/2]). Put w=1+xy and

    a=w^3 z+y²w(4+3xy),
    b=y+3xw²z+3xy²(4+3xy),
    c=2x-3x²y-x³z.

The determinant is -2. Define the binary cubic
    H(U,V)=cU³-2U²V+bUV²-2aV³.
Let X be its zero scheme inside A³_(a,b,c) × P¹_[U:V]. Let R be the locus where the marked projective root is multiple, with its derivative scheme structure.

## 1. Global source-selected root chart

The map (x,y,z) ↦ ((a,b,c),[1+xy:x]) lands in X. The two projective coordinates cannot vanish together. In the chart V≠0 set u=U/V, L=3cu²-4u+b. On simple roots (L≠0) recover

    x=2/L,  y=u-L/2,  z=(2-3xy-c/x)/x².

These were verified in Transfer 734 without assuming c≠0 for the root identity. In the other chart U≠0 take t=V/U, h=1-bt+3at²; the root equation is c=2t-bt²+2at³ and its derivative in t is -2h. On h≠0 recover

    x=t/h, y=b-3at,
    z=-h(18a³t⁴-21a²bt³+30a²t²+8ab²t²-22abt-a-b³t+4b²).

These expressions are regular at t=0, giving x=0,y=b,z=a-4b². Substitution verifies all source and target coordinates; 1+xy=1/h here. The inverse expressions agree on overlaps since t=1/u. Thus the source is **isomorphic to X minus R**, and the original map is exactly the restriction of the finite root incidence projection X→A³. It is not a finite étale cover of the entire base. The point at infinity is a simple root precisely when c=0, since the t derivative at zero is -2. This restores the missing chart.

## 2. The finite completion is not affine three-space: Picard and canonical boundary

The incidence is smooth: on V≠0, solve for a using the unit -2; on U≠0, solve for c using coefficient 1. Both charts are A³, and their intersection is G_m × A². Since the polynomial H always has fixed nonzero U²V coefficient, every geometric projective fiber is a finite scheme of length three. The projective projection is therefore finite; moreover it is finite locally free of rank three. One direct proof pushes forward the exact sequence O(-3)→O→O_X on A³×P¹: H⁰(O(-3))=H¹(O)=0, H¹(O(-3)) free rank two, so there is an extension of the trivial rank-two module by rank one, which splits as modules over the affine target. Its algebra need not split.

R lies wholly in V≠0 (the infinity root is simple). In that chart the equations H=∂_u H=0 solve for
    b=4u-3cu², a=u²-cu³.
Hence R≅A² with parameters (c,u), smooth irreducible, including the triple-root curve when characteristic≠3. As a section on X, the vertical derivative is in O(3)⊗Ω¹_(P¹)=O(1); it has zero divisor R with the displayed reduced scheme structure. Thus O_X(R) is the pullback O(1).

The two affine charts have trivial Picard groups and only constant units; the overlap has units k^× u^Z. The transition function u therefore generates Pic(X)≅Z. In particular R is not principal on X, even though its complement is A³! Adjunction in A³×P¹ gives K_X≅O_X(1)≅O_X(R), so the actual ramification is precisely the generator of the canonical class. This distinguishes the finite completion from the original source without relying on point counts.

There is also a geometric torsor description. Over P¹ the map O³→O(3) has coefficients (-2V³,UV²,U³); its kernel is O(-1)⊕O(-2), with syzygies (U,2V,0) and (0,U²,-V²). The minors generate fiberwise because one among U,V is nonzero. The incidence is a torsor under this kernel with prescribed right-hand side 2U²V. No global section exists, since three constants a,b,c cannot furnish the missing U²V coefficient. The O(-1) part has H¹=0 and H¹(O(-2)) is one-dimensional, hence the O(-2)-quotient torsor is nonzero. It is isomorphic, after a nonzero scalar choice, to P¹×P¹ minus the diagonal: the fiber over a line is the affine line of complementary lines, a torsor under Hom(k²/line,line)=O(-2); no global section exists because every self-map of P¹ has a geometric fixed point. That base is affine (it is the space of rank-one idempotent projections, trace one). The remaining O(-1)-torsor splits there by affine vanishing, so X is noncanonically the total space of the pulled-back O(-1) line bundle over this affine quadric. This is a description of the finite root completion, not an asserted algebraic-group structure on it.

In the Grothendieck ring, [X]=L²(L+1), [R]=L², [X\R]=L³. The same equations recover the missing-fiber locus: a binary cubic has no simple geometric root exactly when it is a cube of a linear factor. Infinity cannot be multiple. For char≠3, the complete missing curve is
    c≠0, u=2/(3c), b=4/(3c), a=4/(27c²).
For char=3 no triple root is possible because its U²V coefficient would vanish. Thus this exact map is surjective on algebraically closed characteristic 3, but not in characteristic zero or >3. This does not imply injectivity in characteristic 3.

## 3. Exact global Frobenius histogram and all unramified lifts

For every finite field k of odd cardinality q, a source point is exactly a simple rational projective root. In particular no fiber has two points. Use the following counts N_i for target points with exactly i source points:

| characteristic | N0 | N1 | N3 |
|---|---|---|---|
| !=3 | (q-1)(q²+2)/3 | (q³+q²-2q+2)/2 | (q-1)(q²+2)/6 |
| 3 | (q-1)q²/3 | q²(q+1)/2 | (q-1)q²/6 |

Proof. At c=0, infinity is simple and the quadratic has discriminant b²-16a. As a varies for each b, that discriminant takes every value once. Thus N3=q(q-1)/2, N1=q(q+1)/2, N0=0 on that plane. At c≠0 the monic cubic has specified root sum 2/c. Its ordered split root triples have q² choices prior to excluding coincidences. If char≠3, the three equal-pair conditions have union 3q-2; if char=3, the nonzero root sum excludes triple intersections and the union is 3q. Divide by six for distinct split cubics. Exactly q(q-1)/2 cubics have one simple linear root and an irreducible quadratic: pick the linear root, then a nonsquare discriminant of the quadratic with prescribed root sum. Exactly q repeated-root cubics occur (parameter repeated root unique); for char≠3 one is triple and contributes zero, the rest contribute one. For char=3 none is triple. Subtraction from q² gives the irreducible counts (q²-1)/3 and q²/3 respectively. Sum over q-1 choices of c and add the infinity plane. The tables satisfy N0=2N3 and N1+3N3=q³ exactly.

Over Z/p^k for odd p, every source point modulo p above a target lifts uniquely to a source point above **each specified lift of that target**: the linear correction at each step is determined by the invertible Jacobian modulo p. Therefore N_i(p^k)=p^(3(k-1)) N_i(p). More generally this holds for truncated unramified local rings with residue field q, replacing p by q. The literal local root multiplicities are stable throughout all unramified digits; the missing projective sheets cannot be recovered by retaining only the scalar number of finite roots. This is a concrete arithmetic comparison motif, not a proof of a global absolute-shtuka construction.

## Verification

Exact symbolic inverse on the reciprocal chart, 137,260 direct field target comparisons (enumerate the original polynomial map and the independently computed simple-root incidence) at p=3..43, and complete direct prime-power histogram checks at 9, 27, 25:
```python
import sympy as s
from collections import Counter
a,b,c,t,U=s.symbols('a b c t U')
h=1-b*t+3*a*t*t
x=t/h;y=b-3*a*t
cz=2*t-b*t*t+2*a*t**3
z=s.factor((2-3*x*y-cz/x)/x**2)
def F(x,y,z):
 w=1+x*y
 return [w**3*z+y*y*w*(4+3*x*y),y+3*x*w*w*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z]
print('reciprocal chart z=',z)
assert [s.cancel(i-j) for i,j in zip(F(x,y,z),(a,b,cz))]==[0,0,0]
assert s.cancel(1+x*y-1/h)==0
# Original source projective pair [1+xy:x] is always defined.
checks=0
for p in [3,5,7,11,13,17,19,23,31,43]:
 C=Counter()
 for x0 in range(p):
  for y0 in range(p):
   for z0 in range(p): C[tuple(i%p for i in F(x0,y0,z0))]+=1
 hist=Counter()
 for A in range(p):
  for B in range(p):
   for D in range(p):
    simple=int(D==0)+sum((D*u**3-2*u*u+B*u-2*A)%p==0 and (3*D*u*u-4*u+B)%p!=0 for u in range(p))
    assert C[A,B,D]==simple
    hist[simple]+=1;checks+=1
 if p==3: exp={0:(p-1)*p*p//3,3:(p-1)*p*p//6,1:p*p*(p+1)//2}
 else: exp={0:(p-1)*(p*p+2)//3,3:(p-1)*(p*p+2)//6,1:(p**3+p*p-2*p+2)//2}
 assert hist==exp,(p,hist,exp)
 print(p,dict(hist))
print('target checks',checks)
# Actual p^2 and p^3 targets for small p; no need to loop over all lifted source points for p=5^3.
for p,k in [(3,2),(3,3),(5,2)]:
 q=p**k;C=Counter(tuple(v%q for v in F(x,y,z)) for x in range(q) for y in range(q) for z in range(q))
 H=Counter(C.values());H[0]=q**3-len(C)
 base={0:(p-1)*p*p//3,3:(p-1)*p*p//6,1:p*p*(p+1)//2} if p==3 else {0:(p-1)*(p*p+2)//3,3:(p-1)*(p*p+2)//6,1:(p**3+p*p-2*p+2)//2}
 assert H=={i:v*p**(3*(k-1)) for i,v in base.items()}
 print('prime powers',q,dict(H))
```

## Cross-archive lenses and next test

* [Projective Tribonacci root phases](https://github.com/eliottcassidy2000/math/commit/66187eaaccd745a89fdac7a80245fd47af7810a9): a projective read separates actual coset positions from scalar aggregate counts. Here the marked infinity root is likewise indispensable.
* [Projective root pruning horizon](https://github.com/eliottcassidy2000/math/commit/5ce14f089d5dc4f32c9bef5612851ff442af6eb7): separate extendable prefixes from raw candidates; here the simple-root condition gives immediate unique lifts, but the completed cubic contains other roots at discriminant targets.
* [Tunable simple-root Frobenius defect](https://github.com/eliottcassidy2000/abstract-structures/commit/1b72a6a6adfe8382a0d98d270fae0547a9b4bc59): fixed simple unit-slope reads leave hidden powered-versus-ordinary defects. Our complete marked projective chart is a different concrete example of why counting fields alone cannot locate an integral boundary. 
* [Numerology cubic-bank census](https://github.com/eliottcassidy2000/numerology/commit/b37672144b17175e787739117dc4cb50bcbfb13b) keeps scalar discriminant normalization distinct from a count of singular points. Here the divisor is intrinsically O(1), not a numerical normalization artifact. Translations projective-root search returned no indexed hit.
* [Peer's rational-space ceiling](https://github.com/eliottcassidy2000/each-problem/commit/2a687dd5cee1376efa2f35550e65aabd859c3270) fixes a rational subspace from marked relations before asking for the observed margin; analogously the marked-root relation defines a finite algebra, while deleting its derivative-zero divisor defines the actual source. Can the comparison root chart be upgraded to a marked trace-zero lattice with a boundary-aware Frobenius action, rather than only a scalar histogram?

The later archive already locates the missing curve; the contribution here is the complete reciprocal chart, nonprincipal boundary/Picard calculation, projective torsor and all-prime-power arithmetic replay. No general classification of Keller maps or proof concerning JC(2) is asserted.
