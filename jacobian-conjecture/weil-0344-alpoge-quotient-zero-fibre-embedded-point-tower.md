# The complete scheme-theoretic quotient-zero fibre of the Alpoge composition tower

Transfer 344/5415, extends [S144's equivariant composition tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/jacobian/equivariant_composition_tower.md). That source explicitly proves only the set-theoretic fibre. Here the embedded scheme points are identified and counted exactly, using a 3-adic good-reduction argument. This concerns the actual two-variable quotient of the three-variable Keller map, not a positive-dimensional fibre of the Keller map and not a planar Jacobian conjecture solution.

Use the source notation over an algebraically closed field of characteristic zero:
```
l=2-3v-t,
K=(1+v)^2 t+v^2(4+3v),
A=v+3K, B=(1+v)K,
H=(l A,l^2 B),
f_j=l o H^j, L_m=prod_(j<m) f_j.
```
Inherited: Jac(H)=2l², H(0)=0, l(0)=2; the V(f_j) are pairwise disjoint smooth reduced divisors; (H^m)^-1(0)={0} union V(L_m) set-theoretically. The [fixed-map fibre audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/jacobian/independent/INDEPENDENT_AUDIT.md) gives at most three points in any actual three-dimensional fibre.

## 1. The embedded point of the seed
Let P=(-3/2,13/2), and denote the maximal ideals of origin and P by m_0,m_P. On l=0, K=2+v, A=4v+6, B=(1+v)(2+v). Thus A vanishes only at P on the line; B(P)=-1/4 is nonzero, and (l,A)=m_P. Away from l=0, the common zeros of A and lB are just the origin by the source zero-fibre computation.

At the origin A,lB have independent differentials (use det DH(0)=8 and l(0)=2). At P, dA and dl are independent since A mod l is linear of slope4, and B(P) is a unit. Hence (A,lB) has exactly two reduced points, so equals m_0 intersect m_P. The coordinate ideal of H is
```
I_1=(lA,l²B)=l (m_0 intersect m_P)
   = m_0 intersect (l) intersect m_P².
```
The final equality follows by localization: at 0, l is a unit; at P, l is one of two regular parameters and (l) intersect m_P² = l*m_P; at all other points of l=0, m_P is a unit ideal; outside the fibre everything is a unit. Equality of coherent ideals follows from equality at all maximal localizations.

Thus the quotient curve is reduced generically but the fibre is not reduced as a whole. The nilradical of its coordinate ring has length1, supported at P (the local quotient (l)/(l m_P) is the residue field).

## 2. Exact embedded preimage count: three per rank forever
For a nonzero quotient target (V,T), every source point in its inverse image satisfies l!=0. The reconstruction x=1/l, y=v/x, z=t/x² maps it bijectively to a fibre of the reordered three-variable G with first coordinate1, second V, third T. The source fibre classification bounds the number by3; all such quotient preimages are simple because det DH=2l².

Over F3 the quotient formulas reduce to
```
H_1=(2-t)v,
H_2=(2-t)^2 (1+v)[(1+v)^2 t+v²].
```
In particular any target over the algebraic closure of F3 with V=0 and T!=0 has exactly three distinct inverse points of the form
```
v=0, t(2-t)^2=T.
```
Indeed t=2 is impossible, so v=0. The cubic has derivative 2(2-t) in F3, nonzero at every root. All t are nonzero. The full two-variable determinant is also nonzero there.

The rational point P has reduction v=0,t=2 at3. Work in an algebraic closure of Q3, starting at the 3-integral rational P. For any 3-integral target reducing to v=0 and t!=0, use the three simple residue solutions above, each in a finite residue extension; multivariate Hensel lifting over the corresponding unramified complete extension gives three distinct integral inverse points. They again reduce to v=0,t!=0. These lifts solve the polynomial system with finite fibre, so are algebraic over the field of the target, and are actual geometric points over an algebraic closure of Q. The characteristic-zero bound of three preimages excludes any additional ones. Inductively
```
|H^(-j)(P)|=3^j,  every point simple,  all distinct at each rank.
```
They lie on V(f_j), and ranks are pairwise disjoint by the inherited divisor argument. Notice that the target P itself need not avoid t=2 mod3; its PREIMAGES avoid t=2 because T!=0, exactly what Hensel needs. A nonzero residue target also rules out the collapsed quotient origin. This argument supplies an arithmetic carrier for a geometric count, not a claim about all finite-field fibres.

## 3. Full exact ideal at every m
Write I_m=(coordinates of H^m), and E_j=H^(-j)(P). Then
```
I_m = m_0 intersect (L_m) intersect
      ( intersect_{0<=j<m, p in E_j} m_p² ).
```
Proof at a point on V(f_j): all earlier factors are nonzero, so H^j is étale and its local differential is invertible. At its image on V(l), the seed ideal is (l) except at P where it is l*m_P. All later compositions occur at the quotient origin. The subsequent map H^r is étale at0 and fixes0, so its coordinate functions generate the maximal ideal there; composing with the previous local map does not alter the zero-fibre ideal. More explicitly H^r(y)=M(y)y for a polynomial matrix with M(0) invertible, so the coefficient matrix remains invertible in the local ring. Thus at a point p of V(f_j) the local I_m is generated by f_j unless p lies in E_j, in which case it is f_j*m_p. Pullback of local parameters under H^j is a parameter system because its differential is invertible. At the origin the coordinate ideal is the maximal ideal (invertible derivative), and elsewhere the fibre is absent. This proves the displayed global ideal by localization, as in the seed case.

Hence its radical is m_0 intersect (L_m). The nilradical of the zero-fibre coordinate ring is squarezero (each local quotient is annihilated by its maximal ideal) and has length
```
sum_{j=0}^{m-1} 3^j = (3^m-1)/2.
```
There are exactly that many embedded point components; the origin is an isolated reduced point, not an embedded point. This is an explicit invariant of the marked quotient tower. It does not claim the individual smooth curves V(f_j) irreducible or classify arbitrary equivariant maps.

## Replay of the arithmetic skeleton
Direct polynomial iteration of T(t)=t(t-2)^2 over F3 yields degree3^j and gcd(T^j(t)-2, derivative)=1 for j=0..6 (degrees1,3,9,27,81,243,729). For j>=1 these polynomials are nonzero at t=0,2. All-order proof is the derivative and avoidance of zero above. The local ideal calculations use exact linear identities A mod l=4v+6, B mod l=(1+v)(2+v); B(P)=-1/4; derivative determinant at origin8. The proof of the full characteristic-zero count uses only the cited explicit three-dimensional fibre bound plus standard multivariate Hensel for simple roots, not a numerical complex-root solver.

Archive lenses: [Kummer carry / adelic separation](https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968) keeps the different roles of local valuation and global map; [named cycle inclusion](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) separates actual maps from scalar dimensions; [root-graded resonance](https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1) preserves the exact rank. The peer's [physical valuation automaton](https://github.com/eliottcassidy2000/math/commit/185e2e4670875037ae6c7706fa76b572df90dd25) is a parallel where local residues distinguish actual path states. Here the local-to-geometric step is justified by Hensel and a degree bound; this is not a constructed absolute shtuka.
