# Transfer 923 / S415: complete finite-field fiber census of Alpöge's cubic seed and its two archived presentations

[Archived S415](https://github.com/eliottcassidy2000/math/commit/dbda3cda0e167e1a2c57a6ce0cda89503c9ed18c) gives two scaled versions of the July 2026 three-dimensional Jacobian counterexample, with determinants 4 and 6 and three rational colliding points each. The underlying counterexample is credited to Alpöge; its ordinary characteristic-zero refutation has [independent formal verification](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html). This note resolves the exact finite-field value-set and collision-count question for the seed, including all exceptional targets, characteristic 3, arbitrary prime powers, and the collision zeta function. It makes no claim regarding the surviving two-variable conjecture.

## 1. Reduction of S415 and global root chart

Use F(x,y,z)=(tQ, y+3xQ, x(2−3xy−x²z)), t=1+xy, Q=t²z+y²(1+3t). S415's A is diag(1,−1,−1) F(−x,2y,z); B is (3F_1,F_3,F_2)(3x,y,z/3). These formulas verify both archived determinants and triple collision points directly (symbolic replay below). They are scalar-linear equivalences over characteristic zero. A has the same finite-field counts at all odd primes; B at p≠2,3.

For an arbitrary field k of characteristic not 2, the exact fiber of F over (a,b,c) is in bijection with the k-rational SIMPLE projective roots of

    C(X,Y)=2a X³−b X²Y+2XY²−cY³.

Here is a full verification including the omitted charts. Let P=x²Q. Polynomial identities x²F_1=tP, xF_2=t−1+3P, t²F_3=x(t+1−P) follow by multiplication. If xt≠0, write λ=x/t. Then t=1/(1−bλ+3aλ²), x=λ t, y=(t−1)/x, P=a λ²t and

    z=[P−(t−1)²(1+3t)]/(x² t²),
    2a λ³−b λ²+2λ−c=0.

These identities are reversible. The inverse exists at exactly the nonzero finite roots with C'(λ,1)≠0, since half that derivative is 1−bλ+3aλ². The affine root λ=0 is present iff c=0 and is always simple; it corresponds uniquely to x=0, y=b, z=a−4b². The projective root infinity is present iff a=0; it is simple iff b≠0. On t=0 one has y=−1/x, b=−2y, x=2/b, and c=x(5−x²z), giving the unique corresponding point. All three cases together prove the global chart. In particular an apparent x-coordinate coincidence cannot merge these named projective roots.

One may also obtain the chart over char zero from [the public fiber-coordinate derivation](https://openmaths.org/courses/jacobian-conjecture-and-affine-spaces/a-counterexample-in-dimension-three.html), but the argument just given independently covers every odd characteristic and both boundary roots.

## 2. Exact distribution over F_q

Let N_j be the number of targets with j rational preimages. A normalized binary cubic can never have exactly two distinct simple rational roots: after those two factors the third linear factor is rational, and cannot repeat either of them. Therefore j=0,1,3. There are q³ inputs and q³ targets, so counting incidences gives N1+3N3=q³=N0+N1+N3, hence N0=2N3 exactly.

A triple of distinct unordered projective roots determines its binary cubic up to scale. It gives one normalized target iff its XY² coefficient is nonzero. There are binom(q+1,3) candidate triples.

- A triple containing infinity and finite roots r,s is forbidden exactly when r+s=0. There are (q−1)/2 such unordered pairs.
- For all-finite roots forbidden means rs+rt+st=0. None may be zero (otherwise distinctness makes the remaining product nonzero). Taking reciprocals gives distinct nonzero r',s',t' of sum zero. Choose r'≠0, then s'/r' must avoid {1,−1,−2,−1/2} so the third is nonzero and distinct. These are four forbidden ratios in characteristic other than 2,3, but only two (1,−1) in characteristic 3. Divide ordered choices by 6.

Consequently for q odd, with e=1 if characteristic is not 3 and e=0 otherwise,

    N3=(q−1)(q²+2e)/6,
    N0=(q−1)(q²+2e)/3,
    N1=q³−(q−1)(q²+2e)/2,
    N2=0.

Thus the archive's asymptotic 1/6,1/3,1/2 fractions are the leading terms of exact polynomials. The char-3 anomaly is genuine: q=3 gives (N0,N1,N3)=(6,18,3), and the different polynomial persists over all F_(3^k). Since only elementary factor counting was needed, the O(q²) error is fully explicit and needs no Chebotarev estimate. The number of ordered distinct collision pairs AND ordered distinct collision triples is exactly 6N3. The first equality follows because every target with a pair also has a third distinct rational point. This directly answers the collision count open in [archive S140/S128c98](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf), while crediting that session's field-degree and splitting results.

## 3. Exact discriminant strata and image complement

A repeated projective root of a cubic over a finite field is rational (its multiplicity singles it out unless all roots simple). Count targets with one double and one simple root.

- Double finite r, simple finite s: the XY² coefficient is r²+2rs. Require r≠0 and s neither r nor −r/2. Two exclusions for char≠3; one for char=3.
- Double finite r and simple infinity: r≠0, q−1 targets.
- Double infinity and simple finite s: q targets, all valid.

A triple root must be finite r≠0 with 3r²≠0, hence q−1 in characteristic other than 2,3 and none in characteristic 3. It follows that double-root targets number q²−e(q−1), triple-root targets e(q−1), and the TOTAL discriminant wall has q² points in every odd field. Distinct splittings and the above wall counts give the complete Frobenius-cycle-type census off the wall: split N3, mixed linear plus irreducible quadratic N1−(q²−e(q−1)), irreducible cubic N0−e(q−1).

Over algebraically closed k of odd characteristic the global simple-root chart proves the image misses exactly the triple-root curve

    (a,b,c)=(1/(3r²), 2/r, 2r/3),  r≠0,

when characteristic ≠3; in characteristic 3 it is surjective over the algebraic closure. The double-root locus has one geometric preimage, so the discriminant wall is not the nonimage set. This distinguishes the [archived trisection/Jelonek discriminant](https://github.com/eliottcassidy2000/math/commit/2dccc2d101844b69bb92f89a791bba4dd9031a9b) from the actual missing target curve. Finite-field surjectivity does NOT follow in characteristic 3, because missing rational roots are different from missing geometric roots.

## 4. Collision zeta function

Let X be the locally closed locus of ordered distinct pairs of source points having equal F-image (or use ordered distinct triples). Then #X(F_(p^k))=q³−q²+2e q−2e for q=p^k. The Hasse–Weil counting zeta function, defined as exp(sum_(k≥1) #X(F_(p^k)) T^k/k), is

    Z_X(T)=(1−p²T)(1−T)^(2e)/[(1−p³T)(1−pT)^(2e)].

Here e is constant over a fixed characteristic. This is a genuine all-extension collision series, not an assertion that every cubic Keller map has this zeta function. In particular one may distinguish same-degree seeds by more than asymptotic reflection/monodromy type: the lower-order collision polynomial and exceptional-prime behavior are invariant under integral linear changes wherever invertible. The October [value-set and spectral audit](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447) stresses this distinction between a generic asymptotic and literal finite exceptional strata.

## 5. Exact replay

The following exhaustively compares the original polynomial to the global root chart at every target for ten odd primes through 31, and verifies the repeated-root and multiplicity counts. 82,142 target checks (and as many direct input evaluations).

```python
from collections import Counter
from itertools import product
from math import comb
for p in [3,5,7,11,13,17,19,23,29,31]:
 counts=Counter()
 for x,y,z in product(range(p),repeat=3):
  t=(1+x*y)%p;Q=(t*t*z+y*y*(1+3*t))%p
  counts[(t*Q%p,(y+3*x*Q)%p,(x*(2-3*x*y-x*x*z))%p)]+=1
 hist=Counter(counts.values());hist[0]=p**3-len(counts)
 n3=(p-1)*(p*p+2*(p!=3))//6
 assert hist==Counter({0:2*n3,1:p**3-3*n3,3:n3})
 dbl=trip=0
 for a,b,c in product(range(p),repeat=3):
  roots=[r for r in range(p) if (2*a*r**3-b*r*r+2*r-c)%p==0]
  simple=sum((6*a*r*r-2*b*r+2)%p!=0 for r in roots)
  simple+= a==0 and b!=0
  assert simple==counts[a,b,c]
  rep=[r for r in roots if (6*a*r*r-2*b*r+2)%p==0]
  if rep:
   if (6*a*rep[0]-b)%p==0:trip+=1
   else:dbl+=1
  elif a==b==0:dbl+=1
 assert trip==(p-1 if p!=3 else 0)
 assert dbl+trip==p*p
 print(p,dict(hist),dbl,trip)
```

Independent S415 verification:
```python
import sympy as s
x,y,z=s.symbols('x y z');u=1-2*x*y;v=1+3*x*y
A=[u**3*z+8*y**2*u*(2-3*x*y),-2*y+3*x*u**2*z+24*x*y**2*(2-3*x*y),2*x+6*x**2*y-x**3*z]
B=[v**3*z+3*y**2*v*(4+9*x*y),6*x-27*x**2*y-9*x**3*z,y+3*x*v**2*z+9*x*y**2*(4+9*x*y)]
for P,det,pts,target in [(A,4,[(0,0,-1),(s.Rational(1,2),s.Rational(3,2),26),(-s.Rational(1,2),-s.Rational(3,2),26)],[-1,0,0]),(B,6,[(0,0,-s.Rational(1,12)),(1,-s.Rational(1,2),s.Rational(13,6)),(-1,s.Rational(1,2),s.Rational(13,6))],[-s.Rational(1,12),0,0])]:
 assert s.factor(s.Matrix(P).jacobian([x,y,z]).det())==det
 for pt in pts: assert [f.subs(dict(zip([x,y,z],pt))) for f in P]==target
```

Three archive roots are linked in sections 2–4. The [peer binary-reversal named residual](https://github.com/eliottcassidy2000/each-problem/commit/47bf1da396a8724a32c029c30cce5bfc7de0d17e) likewise illustrates why a count on an exact physical fiber can have a different correction from a generic limiting law. Here the forbidden root triples replaced an unknown finite-size correction by exact set cardinality.

Next: compute collision counts of F composed with itself, where the two successive cubic root charts may be coupled. The degree-nine field extension alone does not imply independent fiber statistics. No JC(2) or generic degree-four classification claim.
