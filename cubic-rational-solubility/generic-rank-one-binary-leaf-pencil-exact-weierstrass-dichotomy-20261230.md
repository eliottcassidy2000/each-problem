# Generic-rank-one binary-leaf cubic pencils: exact affine/elliptic dichotomy

30 December 2026. Companion to the [rank-two cubic star secant compiler](https://github.com/eliottcassidy2000/each-problem/commit/dcdc16d2d62e59cedf084808ea188a182402dc82). This establishes a constructive open YES branch, an exact reduction of the remaining generic-rank-one branch to explicitly marked Weierstrass curves (not general genus-one torsors), and further unconditional primitive-recursive subclasses. It does not decide arbitrary elliptic ranks or unrestricted rational cubic solubility.

Let
```
F(t,v)=v^T Q(t)v+2 ell(t)^T v+p(t),  v=(v1,v2),
Q(t)=Q0+t Q1,    Q_i symmetric rational 2×2,
deg ell≤2, deg p≤3,
```
be a polynomial of total degree at most three with Q(t) of generic rank precisely one over Q(t). The main theorem concerns genuine total degree three; the quadratic edge case is included at the end.

## 1. Rank-one affine pencils have a constant kernel

The determinant vanishes identically, so det Q0=det Q1=0. Every nonzero symmetric rank-one rational matrix has the form c ww^T with rational c≠0 and nonzero rational vector w: choose a nonzero diagonal (a nonzero symmetric rank-one matrix has one), then use rank one to express the other columns. If two such matrices have independent image lines w,z, then det(c ww^T+t d zz^T)=t c d det(w,z)^2, impossible. Thus both nonzero matrices have the same image and kernel. If only one matrix is nonzero this is immediate as well.

Take a constant rational leaf basis consisting of a vector nonzero under the rank-one form and a kernel vector. Constant congruence reduces F exactly to
```
q(t)x²+2 f(t)x+2 g(t)y+p(t),
q(t)≠0 as polynomial, deg q≤1, deg f,g≤2.
```
This is effective by rational linear algebra. If g is not identically zero, choose t in {0,1,2} with g(t)≠0, x=0 and y=−p(t)/(2g(t)). This is a bounded rational witness, with no rank or solubility assumption. Otherwise y is a spectator and can be set to zero. The remaining equation is
```
q(t)x²+2 f(t)x+p(t)=0.                         (1)
```
The split identity W=q(t)x+f(t), W²=f(t)²−q(t)p(t) is always valid on q(t)≠0. At a rational zero of q test the original linear/constant fiber separately, not by division.

## 2. Nonconstant q: either immediate witness or one marked cubic

Write q(t)=a(t−t0), a≠0. If f(t0)≠0, take t=t0 and x=−p(t0)/(2f(t0)); if f(t0)=p(t0)=0, the entire fiber is a zero. These are unconditional direct yes cases. The remaining case is f(t0)=0 and p(t0)≠0. Since f has degree≤2, f/q is a rational polynomial of degree≤1. Put u=x+f/q and h(t)=p(t)−f(t)²/q(t); h is polynomial degree≤3, and h(t0)=p(t0)≠0. Equation (1) becomes a(t−t0)u²+h(t)=0, necessarily t≠t0. Invert
```
T=1/(t−t0),  X=T u,
X²=P(T):=−T³ h(t0+1/T)/a,   T≠0.             (2)
```
P is cubic with nonzero leading coefficient −h(t0)/a. This is an exact equivalence of rational points on the stated affine opens: t=t0+1/T, x=X/T−f(t)/q(t). The excluded finite point(s) on X²=P(T) have T=0; there are at most two over Q. The projective cubic always has the rational point at infinity.

This handles, for example, the negative FLT4 instance 1+t²+t x²=0. Here t0=0, f=0, p(0)=1 and (2) is X²=−(T³+T), T≠0. Indeed a hypothetical root has t=−r<0 and x²=(r²+1)/r. Writing r=m/n positive reduced forces both mn and m²+n² to be squares by coprimality. Then m,n are squares and two nonzero fourth powers would sum to a square, impossible by Fermat's classical descent. Thus there cannot be a blanket rank-one YES theorem.

## 3. Constant q: direct linear exit covers the generic quartic

Suppose q=q0≠0 is constant. If deg f≤1 and F is genuinely cubic, deg p=3. Complete the square W=q0 x+f(t); then
```
W²=f(t)²−q0 p(t)
```
is an exact cubic with nonzero leading coefficient. All finite t are allowed. The inverse x=(W−f)/q0 is everywhere affine. Again there is a rational point at infinity.

If deg f=2, write f=f2 t²+f1 t+f0 with f2≠0 and p=p3 t³+p2 t²+p1 t+p0. Without assuming any affine point, set
```
A=−p3/(2f2),
B=−(q0 A²+2f1 A+p2)/(2f2).
```
Substituting x=A t+B cancels the cubic and quadratic terms identically, leaving
```
F(t,A t+B)=L t+C,
L=2q0 A B+2f1 B+2f0 A+p1,
C=q0 B²+2f0 B+p0.
```
If L≠0, take t=−C/L and that x. If L=C=0, the whole line solves. These cover a Zariski-open dense set of this coefficient branch (L not identically zero as a function of p1), plus the reducible line case, and their witness construction is bounded rational arithmetic.

Only the exceptional equation L=0,C≠0 remains. Put x=u+A t+B and g(t)=f(t)+q0(A t+B). Then g is quadratic with leading coefficient f2 and
```
F=q0 u²+2g(t)u+C.
```
Since C≠0, necessarily u≠0. Complete the square in g by t=s−g1/(2f2), so g=A0 s²+B0, A0=f2≠0. Put Y=u s. Multiplying F by u gives the exact cubic equivalence
```
Y²=−(q0 u³+2B0 u²+C u)/(2A0),   u≠0.        (3)
```
The inverse is s=Y/u, t=s−g1/(2f2), x=u+A t+B. The cubic has nonzero leading and linear coefficients, and its only excluded finite point is (u,Y)=(0,0), a rational 2-torsion point in the smooth case. Thus the superficially quartic case never requires an arbitrary quartic torsor solver: it either gives an immediate rational point or reduces literally to a marked cubic with a known rational infinity and a stated 2-torsion point.

A check: q0=1,f=t²,p=t³+1 gives A=−1/2,B=−1/8, L=1/8,C=65/64, so t=−65/8 and x=63/16. For the exceptional case q0=1,f=t²,p=1, equation (3) becomes Y²=−(u³+u)/2 with u≠0, and u=−1,Y=1 lifts to t=−1,x=−1. Both examples are exact substitutions.

## 4. Every singular reduced cubic is a constructive YES

All three reductions use Y²=P(T) with cubic P and nonzero leading coefficient; the open condition is either no finite exclusion or T≠0. If P has a multiple root, it is rational: a repeated irreducible factor of degree≥2 would give degree≥4. Thus P(T)=a(T−r)²(T−s) with a≠0 and rational r,s, including the triple-root case r=s. For any rational z,
```
T=s+z²/a,    Y=(T−r) z
```
solves. Taking z in {0,1,2} gives distinct T values and avoids T=0 if required. Rational polynomial gcd and exact division find a,r,s. This solves every singular branch without any hypothesis on rational points, and proves that only nonsingular genus-one cases can remain.

## 5. Precise remaining rank problem and torsion-readable YES branches

For nonsingular cubic P, homogenization of Y²=P(T) gives a smooth geometrically integral plane cubic with distinguished rational infinity O, hence a genuine elliptic curve E/Q. This is not a torsor with unknown rational origin. The affine domain excludes O and, in (2) or (3), the finite fiber T=0. Denote this finite set of rational points by B (always include O); its extra points are computed by testing whether P(0) is a rational square. In (3), B={O,(0,0)} with the latter rational 2-torsion. In the constant-q, deg f≤1 branch, B={O}.

There is a primitive-recursive exact enumeration of E(Q)_tors. To see it explicitly, transform Y²=aT³+bT²+cT+d by X=aT,Z=aY, shift X to remove the quadratic term and rescale by a common integer to obtain a nonsingular integral short model Z'²=X'³+A X'+B. By Nagell–Lutz every finite torsion point has integral coordinates with ordinate V=0 or V² dividing the nonzero integer |4A³+27B²|. Enumerate a bounded interval for V and then all integer roots of the monic cubic in X' (Cauchy bound 1+max(|A|,|B−V²|) suffices), testing the torsion condition by exact elliptic addition. Mazur's theorem bounds point order by twelve over Q, so check orders1,...,12. Transform back to the original coordinates and test the excluded finite fiber. All operations are bounded arithmetic, no integer height search for nontorsion points. Standard references: Nagell–Lutz and [Mazur's torsion theorem](https://pmihes.centre-mersenne.org/articles/10.1007/BF02684339/).

If an admissible torsion point lies outside B, this produces a bounded affine witness. If B contains a known nontorsion point P, the same exact torsion test detects that fact and one of P,2P,3P,4P lies outside B (distinct nonidentity multiples and |B|≤3), yielding another bounded witness. Thus the finite tests enlarge the unconditional explicit YES subclass beyond the direct and singular branches.

If neither succeeds, all known excluded points are torsion and every torsion point lies in B. By the Mordell–Weil theorem and finiteness of B,
```
(1) has a rational affine zero  iff  rank E(Q)>0.
```
The forward implication holds because there is no admissible torsion point; the reverse holds because a positive-rank group has infinitely many points, hence some outside B. This is an exact remaining problem, not a proposed algorithm for unrestricted rank. For (3), any torsion order≥3 guarantees an admissible torsion point; for (2) order≥4 guarantees one; for the no-finite-exclusion branch any nontrivial torsion suffices.

In particular this rank-one class contains arbitrary nonsingular short-Weierstrass affine equations by q0=1,f=0,p(t)=−(t³+A t+B). On the promise of trivial torsion, deciding its rational affine solubility *is exactly* deciding positive Mordell–Weil rank. Conversely the transformations above reduce the entire unresolved branch to rank positivity on an explicitly constructed elliptic curve, with a literal finite excluded set and no undetected genus-one torsor issue.

A sharper embedded family: given a smooth elliptic cubic P(T) and designated rational abscissa 0 (after rational translation), equation t x²−t³P(1/t)=0 has the same open rational points as Y²=P(T), T≠0, when P is cubic and leading coefficient nonzero. This is a genuine polynomial since t³P(1/t) is cubic in t, and t=0 is impossible because its constant is the nonzero cubic leading coefficient. Thus rank positivity is also exactly encoded for curves whose entire torsion consists of O and the finite fiber T=0 (e.g. a sole rational nontrivial 2-torsion point, or a pair of nontrivial points of order three with common abscissa). This explains the persistent rank-one obstruction rather than merely rephrasing it.

## 6. Lower-degree edge case

If F is allowed degree≤2, then after eliminating the null-port case the only previously unhandled case is constant q, deg f≤1 and deg p≤2. Complete the square to W²=D(t)=f²−q p, deg≤2. D constant is decided by a rational square test; D linear gives a rational zero at its root; quadratic with repeated root gives a rational zero with W=0. If D is squarefree quadratic, homogenization is a nonsingular ternary conic. Clear denominators to an integral symmetric matrix. Cassels' small-zero theorem provides a finite integer isotropic-vector search bound 3 times the sum of the absolute matrix entries for three variables (enlarge by a fixed factor if using another coefficient convention); see [Cassels, 1955, Bounds for the least solutions of homogeneous quadratic equations](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8). If no nonzero zero exists within this bound the conic is insoluble. If one exists at infinity, the standard rational projection from that point parameterizes a smooth conic. In particular a bounded choice of line yields an affine point: for homogeneous Q and isotropic P, its second point along direction V is Q(V)P−2B_Q(P,V)V. The last coordinate polynomial in V is degree≤2 and nonzero (the projection is dominant), hence some V in {0,1,2}³ makes it nonzero. This gives an affine witness without assuming one at the outset. Thus the quadratic edge case is completely PR decided.

## Conclusion

The generic-rank-one binary-leaf pencil has a fixed kernel. Nonaligned linear terms, the direct singular-q fiber, generic constant-q quadratic-leaf linear exit, every singular reduced cubic and the explicitly torsion-readable smooth branches admit unconditional bounded witnesses. The precise remaining genuine-cubic case is positive rank on a rational-origin Weierstrass curve with an explicit finite forbidden fiber, not a general genus-one torsor or unknown local-global obstruction. This is a constructive finite decision on the stated decidable subclasses and a literal equivalence on the unresolved rank branch; it proves neither general primitive-recursive cubic decision nor bounded nontorsion generators.
