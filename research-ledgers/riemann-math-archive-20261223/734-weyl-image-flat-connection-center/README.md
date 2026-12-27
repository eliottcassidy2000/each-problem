# Transfer 734 — Explicit Weyl image obstruction, rank-three connection, and exact characteristic-p center lift

Source [klein S323](https://github.com/eliottcassidy2000/math/commit/63055ce03d2117655cc14e9c7a037ab89ed086b4) verified the owner-supplied cubic-degree Keller example and its Weyl/cotangent avatars, but left a concrete element outside the Weyl image as a named task. Its phrase "3-to-1 étale self-cover" must mean generically three-to-one, not a finite covering of all affine space. This map is now publicly attributed to Alpöge's July 2026 example; see Gao's [Counterexamples to the Jacobian conjecture in dimensions greater than two](https://arxiv.org/abs/2608.00222) and Shaska's [Graded Keller maps and the Jacobian Conjecture](https://arxiv.org/abs/2607.20210). We give a new explicit differential-operator and connection description of the original target ordering F=(a,b,c), not the reordered iterated map.

Put u=1+xy and

    a=u^3 z+y^2u(4+3xy),
    b=y+3xu^2 z+3xy^2(4+3xy),
    c=2x-3x^2y-x^3z.

Write R=k[x,y,z], B=k[a,b,c] inside R, J=dF/d(x,y,z), and D_i=sum_k (J^-1)_{ki} partial_k. The exact determinant is -2. Work first over characteristic zero.

## I. Direct non-surjectivity and PBW image, without a conjectural bridge

Because J is invertible, D_i(F_j)=delta_ij and the D_i commute: their commutator is a derivation annihilating all F_j, and the invertible Jacobian forces this derivation to vanish. Therefore a Weyl endomorphism phi maps the three coordinates to the F_j and the three differentiations to the D_i. Changing the basis of polynomial vector fields by J^-1 preserves the differential-order filtration; on associated graded rings the linear change of momentum variables is invertible over R. Thus

    A_3(k) = direct sum over alpha in N^3 of R D^alpha,
    im(phi) = direct sum over alpha in N^3 of B D^alpha.

Indeed, normal ordering gives spanning, and the invertible leading-symbol change gives uniqueness by induction on differential order. Polynomial F is algebraically independent (nonzero Jacobian), so the second direct sum also proves injectivity of phi. In particular

    im(phi) ∩ R = B,      C_{A_3}(F_1,F_2,F_3)=R.

The centralizer follows directly by [D_i,F_j]=delta_ij and PBW uniqueness (characteristic zero). Consequently the actual coordinate **x is not in the Weyl image**: the collision points (1,-3/2,13/2) and (-1,3/2,13/2) both map to (-1/4,0,0) but have different x values. Thus x∉B, and no higher-order differential operator can hide its way into x. This closes S323's explicitly named non-image question directly.

Multiplication R⊗_B im(phi)→A_3 is a right-im(phi)-module isomorphism (in the displayed ordering). The reverse normal order gives the analogous left statement. The induced associated graded map is precisely the polynomial cotangent lift. These are exact algebraic statements; we do not assert that the global source ring R is finite over B.

## II. Finite open chart and explicit 1+2 differential connection

On c≠0 the coordinate x cannot vanish. Use source-selected projective root U=u/x. The earlier [integral root chart](https://github.com/eliottcassidy2000/each-problem/commit/5092edd64d325dfb4966421324c4c37228c30202) gives

    c U^3-2U^2+bU-2a=0,
    L=3cU^2-4U+b,
    x=2/L, y=U-L/2, z=(2-3xy-c/x)/x^2.

The substitutions and inverse identities are independently verified below modulo the cubic. Set T=U-2/(3c), P=b/c-4/(3c^2), Q=-2a/c+2b/(3c^2)-16/(27c^3), Delta=-4P^3-27Q^2. This is the generic depressed cubic T^3+P T+Q. Over the open chart c Delta≠0, the cubic algebra is finite étale with free basis 1,T,T². The inverse formulas have invertible L, and realize an isomorphism of this chart with the localized original source. In particular after localizing along this chart both the left and right module above become free of rank three over the localized Weyl image. Localization here means adjoining inverse base functions inside the rational differential operator algebra; derivations extend by the quotient rule.

The trace splits off a trivial line, and the remaining trace-zero module has basis

    e_1=T,   e_2=T²+2P/3.

The trace form in this basis and its determinant are

    H = [[-2P,-3Q],[-3Q,2P²/3]],     det H=Delta/3.

The full flat connection, with columns recording the derivatives of the basis vectors, is explicitly d = M_P dP + M_Q dQ on the basis, where

    Delta M_P = [[-2P²,6PQ],[-9Q,-4P²]],
    Delta M_Q = [[-9Q,-4P²],[6P,-18Q]].

Derive these by implicit differentiation:
    partial_P T=-T/(3T²+P),
    partial_Q T=-1/(3T²+P).
Invert the derivative modulo the separable cubic and reduce; differentiate e_2 including its scalar 2P/3. Exact curvature zero and metric compatibility follow algebraically and are checked in the replay:

    partial_Q M_P - partial_P M_Q + M_Q M_P - M_P M_Q = 0,
    partial_i H=M_i^T H+H M_i.

In particular tr M = (1/2)d log Delta. The determinant connection is the discriminant-sign line: a horizontal determinant coefficient is Delta^(-1/2), so a loop around a smooth discriminant branch changes its sign. At a generic smooth Delta=0 point with Q≠0, the transverse residue of M_Q dQ has trace 1/2, determinant zero, hence eigenvalues 0 and 1/2. This records a single lost-root transposition in the finite completed chart, not ramification of the affine Keller map. Over the complex base, generic cubic monodromy is S3 (permutation of three independent roots with sum zero); the trace-zero rank-two piece is its irreducible standard representation, not a pair of rank-one rational connections. This is a concrete 1+2 horizontal register.

## III. The characteristic-p Weyl center is exactly the cotangent lift

For a prime ell>2 the same formulas and Jacobian hold over F_ell. As derivations of R, D_i^ell are derivations (the intermediate binomial coefficients vanish) and annihilate all F_j; the invertible J forces D_i^ell=0 *on the polynomial representation*.

But in the **abstract Weyl algebra** D_i^ell is not zero! Its order-ell symbol is sum_k (J^-1)_{ki}^ell xi_k^ell. Subtract

    sum_k (J^-1)_{ki}^ell partial_k^ell.

The difference has differential order at most ell-1 and acts as zero on R, because both displayed operators act as zero there. Every differential operator of order<ell acts faithfully on R: inductively commute with coordinates to read the coefficient of each top monomial, whose multi-factorial is nonzero since all exponents are <ell. Hence the difference is literally zero in the Weyl algebra.

Consequently for central coordinates X_k=x_k^ell and Xi_k=partial_k^ell, the induced center map is exactly

    X_i ↦ F_i(X),
    Xi_i ↦ sum_k (J(X)^-1)_{ki} Xi_k

over F_ell (over a general field apply coefficient Frobenius). This is precisely the Frobenius-twisted cotangent lift, not merely a leading-symbol approximation. No reliance on a conjectural BKK equivalence. In particular it makes the n-versus-2n object explicit even at the level of the characteristic-p center. The polynomial representation's vanishing p-curvature is perfectly compatible with the nonzero actual center and nontrivial finite étale Frobenius transport.

## IV. Exact local Frobenius table, not just an asymptotic histogram

For every finite field of cardinality L with characteristic >3, in the chart c≠0, Delta≠0 the base change (a,b,c)→(P,Q,c) is bijective. The trace-zero local system's Frobenius trace is #roots-1 and determinant is the quadratic discriminant character. The exact counts of pairs (P,Q) with Delta≠0 are

| trace | determinant | cubic type | count |
|--:|--:|:--|--:|
|2|+1|three distinct linear factors|(L²-3L+2)/6|
|0|-1|one linear, one irreducible quadratic|L(L-1)/2|
|-1|+1|irreducible cubic|(L²-1)/3|

Multiply each by L-1 for the target c parameter. Proof: among L² ordered triples summing to zero, remove the 3L-2 repeated-label triples (char>3). Divide the distinct count by six. For each linear root r, a monic irreducible quadratic with root sum -r has (L-1)/2 choices of its nonsquare discriminant; this is the second row. Of all L² depressed cubics exactly L have zero discriminant, by the repeated-root parameterization (P,Q)=(-3t²,2t³), injective for char>3. Subtraction yields the last row. This agrees with the actual finite étale affine chart, and no two-root row occurs. The limiting fractions 1/6,1/2,1/3 now have exact corrections; the earlier asymptotic inference from small prime tables is no longer needed.

The connection in section II reduces modulo every ell>3 on its good open chart and has zero p-curvature by the derivation argument (also for the P,Q coordinates). The local Frobenius table nevertheless has nontrivial trace/determinant. This is a literal comparison example for the user's absolute-shtuka work: zero differential p-curvature does not identify or determine the Frobenius class. We do not infer a universal global absolute shtuka, any conjectural comparison isomorphism, or a proof in dimension two.

## Verification

Exact symbolic computations below verify J=-2, the cubic, inverse, connection matrices, curvature, discriminant determinant and Gram compatibility, and the full local joint table on 18,324 nondegenerate depressed cubics over twelve primes 5..97. The abstract Weyl PBW and characteristic-p center arguments above are mathematical proofs. No Lean execution asserted.

```python
import sympy as s
P,Q,T=s.symbols('P Q T');D=-4*P**3-27*Q**2; f=T**3+P*T+Q
rem=lambda g:s.cancel(s.rem(g,f,T))
inv=s.invert(3*T*T+P,f,T)
E=[T,T*T+2*P/3]
def deriv(g,v):
 tp=rem(-(T if v==P else 1)*inv)
 return rem(s.diff(g,v)+s.diff(g,T)*tp)
def coords(g):
 g=s.Poly(g,T);a=g.nth(1);b=g.nth(2);assert s.cancel(g.nth(0)-2*P*b/3)==0
 return s.Matrix([a,b])
MP=s.Matrix.hstack(*(coords(deriv(e,P)) for e in E)).applyfunc(s.factor)
MQ=s.Matrix.hstack(*(coords(deriv(e,Q)) for e in E)).applyfunc(s.factor)
print('MP*Delta',s.simplify(MP*D));print('MQ*Delta',s.simplify(MQ*D))
print('traces',s.factor(s.trace(MP)),s.factor(s.trace(MQ)))
print('curvature',(MP.diff(Q)-MQ.diff(P)+MQ*MP-MP*MQ).applyfunc(s.cancel))
G=s.Matrix([[-2*P,-3*Q],[-3*Q,2*P**2/3]])
print('gram det',s.factor(G.det()))
for v,M in [(P,MP),(Q,MQ)]:
 print('metric compatibility',(G.diff(v)-M.T*G-G*M).applyfunc(s.cancel))
 print('trace difference',s.cancel(s.trace(M)-s.diff(D,v)/(2*D)))
x,y,z=s.symbols('x y z');u=1+x*y
F=s.Matrix([u**3*z+y*y*u*(4+3*x*y),y+3*x*u*u*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z])
print('Jacobian',s.factor(F.jacobian([x,y,z]).det()))
U=u/x;a,b,c=F
print('root identity',s.cancel(c*U**3-2*U**2+b*U-2*a))
print('x inverse identity',s.cancel(x*(3*c*U**2-4*U+b)-2))
# inverse formulas directly modulo generic cubic, with c and discriminant invertible
a,b,c,U=s.symbols('a b c U')
f=c*U**3-2*U**2+b*U-2*a
der=s.diff(f,U)
rem=lambda g:s.cancel(s.rem(g,f,U))
Dinv=s.invert(der,f,U)
xx=2*Dinv; yy=U-der/2
zz=rem((2-3*rem(xx*yy)-c*der/2)*der**2/4)
# polynomial reduction avoids exploding intermediate expressions
uu=rem(1+rem(xx*yy))
a1=rem(rem(uu**3)*zz+rem(yy**2*uu)*rem(4+3*xx*yy))
b1=rem(yy+3*rem(xx*uu**2)*zz+3*rem(xx*yy**2)*rem(4+3*xx*yy))
c1=rem(2*xx-3*rem(xx**2*yy)-rem(xx**3)*zz)
print('inverse check',s.cancel(a1-a),s.cancel(b1-b),s.cancel(c1-c))
from collections import Counter
rows=0
for q in [5,7,11,13,17,19,23,29,31,47,61,97]:
 counts=Counter()
 for p0 in range(q):
  for q0 in range(q):
   discr=(-4*p0**3-27*q0*q0)%q
   if not discr:continue
   roots=sum((t**3+p0*t+q0)%q==0 for t in range(q))
   sign=1 if pow(discr,(q-1)//2,q)==1 else -1
   counts[(roots-1,sign)]+=1
   rows+=1
 expected={(2,1):(q*q-3*q+2)//6,(0,-1):q*(q-1)//2,(-1,1):(q*q-1)//3}
 assert counts==expected,(q,counts,expected)
print('Frobenius rows',rows)
```

## Three fresh archive lenses and peer

- [klein S101 LyWindowEnum memoization and sector union closed forms](https://github.com/eliottcassidy2000/math/commit/a202b6d4ffdc231a41d57da777443cc0996c3ef1): isolate the reusable small exact kernel rather than repeat a full expensive enumeration. The depressed-cubic two-matrix connection and table are that kernel here; no claim of the archived unfinished Lean build having been verified.
- [opus S429 two-straddle resultant tower](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70): keep the resultant and its localization certificate, rather than claiming that a low-moment cancellation implies zero. The derivative inverse in the cubic chart really requires Delta invertible, and its determinant line retains the excluded locus. No GMC induction follows.
- [opus S90ag hierarchical partial-bit read](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17): separate a finite inexpensive read from full reconstruction. Here the exact trace/determinant pair classifies the conjugacy type of S3, while the marked rank-two connection still contains the nonabelian transport. No extrapolation of unproved Hamilton reconstruction claims.
- [Riemann iterated full ternary monodromy](https://github.com/eliottcassidy2000/each-problem/commit/8039d3a3a9efcdc251b015e98743ba313910d91d): the first standard representation is explicit here; that result treats the reordered iterates and supplies a different higher-depth tree. The trace line at each marked depth and the local rank-two port should not be conflated with an abelian sign-only tower.

Supporting lookup: abstract-structures, numerology, translations searched for Weyl trace connection, no indexed matches. math source unchanged.
