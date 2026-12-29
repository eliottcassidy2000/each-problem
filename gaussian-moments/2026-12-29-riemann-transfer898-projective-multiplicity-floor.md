# Transfer 898 — radial multiplicities add, not max: a projective lower bound and exact quadratic strip

Source [mac-mini S150, THM-1740](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96). It proposes replacing the prior factor 2 by the maximum same-charge multiplicity. That replacement is false even with only two distinct charges. Here is a dimension lower bound on every single straddle and a sharp upper bound on an unbounded degree/offset family. Wilson's [general lower-face theorem](https://arxiv.org/html/2607.23887v1) is separate.

## I. Exact lower obstruction from product-projective dimension
Let s=zw, G(z^a w^b)=a! if a=b, otherwise zero. Let p,q>0, write g=gcd(p,q), u=q/g,v=p/g,m=u+v. Let P=z^p A(s)+w^q B(s), with A and B drawn respectively from spans of R and S distinct nonnegative monomial exponents. Thus the two charge multiplicities are R,S. The coefficient spaces may include zero coefficients, as in the archive's all-pairs saturation. For nonzero A,B, the exact tower identity is
G(P^(jm))=binom(jm,jv) L((s^(up) A^u B^v)^j), L(s^k)=k!,
and every positive degree not divisible by m has zero moment. Balance forces exactly ju positive and jv negative factors; this proves the identity without asymptotics.

**Theorem.** The uniform mixed-charge detection depth is at least (R+S−1)m for *every* such support. In particular maximum multiplicity times m is too small as soon as both R,S≥2.

Proof: work over C on X=P^(R−1)×P^(S−1), so both A and B are nonzero. The j-th tower equation has bihomogeneous degree (ju,jv). Under the Segre–Veronese embedding of multidegree (u,v), it is the restriction of a homogeneous form of degree j: every coefficient monomial of bidegree (ju,jv) splits into j monomials of bidegree (u,v). The image is projective of dimension R+S−2. Intersecting it with at most R+S−2 hypersurfaces of positive degree has nonempty intersection by the projective dimension theorem (or iterated hyperplane intersection after Veronese). Identically zero equations simply impose no conditions. Thus mixed P exists satisfying the first R+S−2 tower equations, hence all ordinary moments of degree <(R+S−1)m. The product A^uB^v is nonzero since the coefficient ring is a domain. This argument is on the actual mixed locus, not just the affine origin.

This supplies an unconditional obstruction for arbitrary radial multiplicities and coprime return lengths. The one-rich-shore formula Rm in the archive is a lower bound from dimension when S=1; no generic upper bound follows from it. For two rich shores the multipliers must add minus one, at least. The same projective argument for a single radial polynomial in R coefficients supplies R−1 vanishing moments, but does not force its extreme coefficient nonzero or give a sharp R-moment upper bound.

## II. Sharp example, both sides multiplicity two
Take p=q=1, A,B linear in s. Let Q=AB=s²+x s+y. First tower equation forces y=−6−2x. The next tower moment is
L(s² Q²)=8(x²+15x+63).
Choose x=(-15+3i√3)/2, y=9−3i√3. Factor Q into two monic linear factors over C. The resulting P has both nonzero charge polynomials, G(P^j)=0 for j≤5, but G(P^6)≠0 by the calculation below. Thus the old corrected bound max(2,2)*2=4 fails with exact depth 6 and genuine mixed terms. The projective proof gives this counterexample without any special coefficient tuning; the displayed numbers make it explicit.

## III. Quadratic radial strip — exact three tower moments for 1≤d≤50, every radial offset N
Let t=s^d, N≥0 an arbitrary integer, and Q(t) any polynomial of degree at most 2. Then
L(s^{jN}Q(s^d)^j)=0 for all j=1,2,3 implies Q=0.
For a nonzero constant the first moment detects. For a linear polynomial normalize monic; the first moment forces a real constant, so its second square under the positive gamma measure is nonzero. For a quadratic normalize Q=t²+x t+y. The first condition forces y=−μ_2−μ_1 x where μ_i=(N+di)!/N!. Put U=t²−μ_2 and V=t−μ_1. The second and third normalized moments are
F_2(x)=a x²+b x+c,
F_3(x)=h x³+e x²+f x+g_0.
All coefficients are real polynomials in N for fixed d after normalizing by (2N)! and (3N)!, since L(s^(jN) t^i)/(jN)!=R(j,di) with R(j,l)=prod_{i=1}^l(jN+i).
The quadratic has a>0 and no real root: it is the strictly positive integral of (U+xV)^2 for real x. Therefore if F_3 shares a root, the conjugate is also shared and F_2 must divide F_3. Its remainder after multiplication by a² is
p_1 x+p_0,
p_1=h(b²−ac)−eab+fa²,
p_0=hbc−eac+g_0 a².
The enclosed exact polynomial replay proves every coefficient of both p_1 and p_0 strictly positive for each d=1,...,50 (24,325 coefficient signs; maximum degree 500). Thus p_1>0 for all real N≥0. The remainder cannot vanish at a nonreal root. This proves the uniform-in-N claim, via finitely many polynomial coefficient identities rather than a sampled array of N. The all-d sign assertion remains a conjecture.

Two consequences where the dimension bound is attained:
* p=q=k arbitrary; A=s^a(A_0+A_1s^d), B=s^b(B_0+B_1s^d), d≤50. The product radial factor is s^(k+a+b) times a quadratic in t. Thus 3 tower levels suffice, exact ordinary moment depth 6, independent of k,a,b.
* One charge carries three monomials on an AP of radial exponents with stride d≤50, opposite charge one monomial, and the primitive number of copies of the rich charge is 1 (u=1 if positive charge is rich, or v=1 if negative is rich). Then the product is a quadratic in t times an integer power of s, and 3m is exactly the detection depth. This is an infinite extension of the archived finite tests. Arbitrary unequal radial strides or primitive multiplicity >1 with three rich monomials are not covered.

## Connections from the archive
* [S152 single-straddle lattice layer](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3) derives the one-rich-shore tower. We generalize to two independent projective coefficient coordinates. Infinite radial nonvanishing does not by itself bound a finite moment count.
* [S411 charge lattice](https://github.com/eliottcassidy2000/math/commit/eb417ad22803fc382df081c6720f7c32d2fb0998) isolates the exact primitive return. Its real Hankel positivity argument cannot directly exclude complex coefficients; here the second polynomial's conjugate roots and third remainder are used explicitly.
* [S387 permanent/determinant](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2) highlights factorial weights. This is a literal projective dimension obstruction, not a complexity separation or a general claim that there is no finite cutoff at bounded support.
* The peer's [Alpöge local reduced moduli](https://github.com/eliottcassidy2000/each-problem/commit/52fafeaabf8b6325244fa9dae76f197f3300dec5) separates tangent dimension from actual nonlinear solutions. Here projectivity of the coefficient product guarantees actual common solutions below the dimensional count, not merely infinitesimal ones.

## Exact polynomial replay
All computations over Z[N]. The final d=50 row contains 451 positive coefficients for p_1, 501 positive coefficients for p_0. For each d, lengths 9d+1 and 10d+1 give 24,325 signs total.
```python
import sympy as S
from math import comb
n=S.symbols('n')
def R(j,t):
 out=S.Poly(1,n)
 for i in range(1,t+1):out*=S.Poly(j*n+i,n)
 return out
def mul(a,b):
 out=[S.Poly(0,n) for _ in range(len(a)+len(b)-1)]
 for i,x in enumerate(a):
  for j,y in enumerate(b):out[i+j]+=x*y
 return out
def power(a,j):
 r=[S.Poly(1,n)]
 for _ in range(j):r=mul(r,a)
 return r
for d in range(1,51):
 a0=[-R(1,2*d),S.Poly(0,n),S.Poly(1,n)];a1=[-R(1,d),S.Poly(1,n)]
 def moment(j):
  return [comb(j,i)*sum((a*R(j,d*t) for t,a in enumerate(mul(power(a1,i),power(a0,j-i)))), S.Poly(0,n)) for i in range(j+1)]
 c,b,a=moment(2);g,f,e,h=moment(3)
 p=h*(b*b-a*c)-e*a*b+f*a*a
 q=h*b*c-e*a*c+g*a*a
 assert all(x>0 for x in p.all_coeffs()+q.all_coeffs())
 print(d,len(p.all_coeffs()),sum(1 for x in p.all_coeffs() if x>0),sum(1 for x in p.all_coeffs() if x<0),len(q.all_coeffs()),sum(1 for x in q.all_coeffs() if x>0),sum(1 for x in q.all_coeffs() if x<0),flush=True)

```
Review requested: exact lower bound, exact upper bound on named strips, not a uniform arbitrary multistraddle bound or a new full proof of GMC(2).
