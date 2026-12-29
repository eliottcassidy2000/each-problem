# S421 transfer 929: explicit infinite nonvanishing subsequence in the Zhao witness

The [historical S421 frontier](https://github.com/eliottcassidy2000/math/commit/5f4e848a3e5d8ed7450833d760ed4a8993451624) prioritized extracting explicit Zhao/Mathieu witnesses. Its "none known" statement is outdated. William Thompson published a 24-coordinate cubic-homogeneous reduction of Alpöge–Fable's example ([pinned primary source](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9)). Explicit Vanishing Conjecture (VC) witnesses now include the [48-variable consequence cascade](https://zenodo.org/records/21554281), other smaller reported examples, and [de Bondt's economic stabilization paper](https://arxiv.org/abs/2610.24889). Dvorsky's [GVC(5) construction](https://arxiv.org/abs/2608.07338) also supplies a Special Image Conjecture witness. So the following is an independent **explicit evaluated infinite subsequence** for the Thompson chart, not a first counterexample or a dimension-minimality claim. Unlike a finite nonzero census or eventual-nonvanishing argument from a collision, it specifies the actual coefficient at every index of an infinite arithmetic progression.

## 1. Fixed polynomial, fixed point, fixed multipliers

Let G=x+H denote Thompson's cubic-homogeneous map with 24 coordinates. H is defined by the exact 54-term list in [cubic_map.txt](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/cubic_map.txt), SHA256 10f416c2bf813771cddc392469d937fa06a5a9f4aeff1ed2a99af4214b64b632. Put
```
G_t(x)=x+t H(x),   P(x,y)=−Σ_{i=1}^{24} y_i H_i(x),
D=Σ_i ∂_(x_i) ∂_(y_i),
x_*=e1+e3+e24, y_*=e1,
E(y^alpha f(x))=∂_x^alpha f(x).
```
These specify a homogeneous quartic P, an explicit point and a linear multiplier x1 without choosing a varying polynomial or point.

**Theorem.** E(P^m)=0 for every m≥1, and for every k≥0,
```
E(x1 P^(3k))(x_*) = (3k)! (-1)^k binom(3k+1,k).
```
All other E(x1 P^m)(x_*) with m not a multiple of 3 vanish. Moreover, for each k≥1,
```
D^(3k−1)(P^(3k))(x_*,y_*)
   = (3k)! (3k−1)! (-1)^k binom(3k+1,k).
D^m(P^m) = 0 identically for every m≥1.
```
So the nonvanishing sequence is literal and unbounded; it is not an extrapolation from 100 or any other finite number of tests.

For the usual Laplacian set x=u+iv,y=u−iv, and P_std(u,v)=P(u+iv,u−iv) (48 variables, coefficients in Q(i)). Then Δ=Σ(∂u²+∂v²) acts as 4D on the pulled-back polynomial. At the fixed point (u_*,v_*)=((x_*+y_*)/2,(x_*−y_*)/(2i)), the displayed nonzero values are multiplied by 4^(3k−1). This gives a literal standard-VC witness, as in the known doubling route, now with explicit evaluations for infinitely many m. The standard Hessian nilpotence also follows from homogeneity and the block triangular Jacobian of (−H,−JH^T y), or from Zhao's [Hessian nilpotence criterion](https://arxiv.org/abs/math/0409534).

## 2. Why the infinite identities hold

Write g_t=G_t^{-1} as a formal inverse in t. The homogeneous cubic Keller determinant implies det JG_t=1 identically in t (substitute x→s x and t=s²). The following change-of-variables identity is purely formal:
```
Σ_{m≥0} E(f(x)P^m) t^m/m! = f(g_t(x)).
```
For proof first expand the left in angular multi-indices α: its terms are t^|α|/α! times ∂^α(f(x)(−H)^α). Pair with any Laurent monomial in x by formal multivariate residue (coefficient of x1^-1…x24^-1). Move each derivative by integration by parts; the two signs cancel and Taylor expansion replaces the test monomial r(x) by r(G_t(x)). The formal substitution z=G_t(x), with Jacobian determinant 1, gives residue of f(g_t(z)) r(z). Laurent monomials detect every polynomial coefficient, proving the identity. Every coefficient requires only finite arithmetic.

Take f=1 to get E(P^m)=0 for m≥1, or f=x1 to obtain inverse coefficient values. Because P^m is homogeneous of y-degree m, D^m P^m=m! E(P^m). Similarly
```
Σ_{m≥0} [D^m P^(m+1)] t^m /[m!(m+1)!]
   = Σ_i y_i (−H_i(g_t(x))) = y·(g_t(x)−x)/t.
```
This follows by differentiating the extra y factor in the multinomial expansion (the same formal identity with f=−H_i). No analytic convergence or universality of an unverified reduction is assumed.

## 3. Exact algebraic inverse on the marked line

The crucial point is the **actual** stable-equivalence ladder, not merely a theorem that one could produce such a map. Thompson starts from normalized f0=L^-1 F of the three-variable counterexample, L(x,y,z)=(z,y,2x). Seven degree-lowering moves give f_low(X)=X+R2(X)+Bγ(X), with 17 coordinates, R2 quadratic, γ a six-component cubic. Each move uses a source addition and target subtraction of the product of the two appended coordinates. Thus on the target section with all 14 auxiliary coordinates zero, the first three inverse coordinates are precisely those of f0. This assertion holds for the formal inverse as well as every actual preimage.

In Thompson's final cubic chart, with homogenizing coordinate τ=1, the inverse equations with target W=0 read
```
W = t γ(X),
X+t R2(X)+t B W = t^-1 f_low(tX).
```
Hence for x_*= (first target (1,0,1), all auxiliaries zero, τ=1), the first inverse coordinate is t^-1 times the first coordinate of f0^-1(t,0,t). This is the shared marked section whose existence failed in the naive archive stacking arguments.

In the original (unnormalized) target chart this is (a,b,c)=(t,0,2t). As verified in [prior projective cubic chart](https://github.com/eliottcassidy2000/each-problem/commit/bd11764267a75840e6a2a7a656c7000972d5fcdc), its simple small root λ obeys 2a λ³−b λ²+2λ−c=0 and the source first coordinate is λ/(1−bλ+3aλ²). Here λ+tλ³=t. Write λ=t U and z=t³. Then
```
U=1−z U³, U(0)=1,
(g_t(x_*))_1 = U/(1+3z U²) = (1+z d/dz) U².
```
The latter equality follows by implicit differentiation of U and 1=U(1+z U²). Lagrange inversion gives [z^k]U²=(-1)^k 2 binom(3k+2,k)/(3k+2). Multiplying by k+1 gives exactly (-1)^k binom(3k+1,k). This establishes the entire nonzero subsequence and the formula in section 1.

## 4. A direct Image/Mathieu witness using the same polynomial

Let R=Q[x1,…,x24,y1,…,y24] and M=Σ_i (∂_(x_i)−y_i)R, the special image subspace (the y_i are a regular sequence over Q[y]). Normal ordering gives ker E=M: every monomial is congruent modulo M to its differentiated polynomial representative, and E kills each generator's image by commuting partial derivatives. Therefore P^m∈M for every m≥1, but x1 P^(3k)∉M for every k≥1 by the explicit nonzero formula. The fixed multiplier x1 witnesses failure of the Mathieu property, not just an argument that some unspecified multiplier exists. This is an alternative explicit 24-pair witness on the classical quartic support, not a claim to improve Dvorsky's different lower-dimensional Special Image construction.

## 5. Independent exact replay and archive corrections

The following script reconstructs each stable reduction, checks the determinant of the original normalized map, the rank-six cubic factorization and all final homogeneous components against the pinned source. It also independently computes all 24 formal inverse coordinates at x_* through degree 33 by exact rational recurrence and verifies the sequence. To run, place the pinned cubic_map.txt alongside this script. The exact proof above covers every index, independently of the finite check.

```python
import sympy as s
import hashlib
raw=open('cubic_map.txt','rb').read().rstrip(b'\n')+b'\n'
assert hashlib.sha256(raw).hexdigest()=='10f416c2bf813771cddc392469d937fa06a5a9f4aeff1ed2a99af4214b64b632'
from fractions import Fraction
from math import comb
u=s.symbols('u1:25');x,y,z=u[:3];r=1+x*y
F=[x-s.Rational(3,2)*x*x*y-s.Rational(1,2)*x**3*z,
   y+3*x*r*r*z+3*x*y*y*(4+3*x*y),
   r**3*z+y*y*r*(4+3*x*y)]
assert s.expand(s.Matrix(F).jacobian(u[:3]).det())==1
v=lambda i:u[i-1]
steps=[(3,x*x*y*y,x*y*z+3*y*y),(2,x*x*y,3*x*y*z+9*y*y),(3,x*x*y,-v(5)*y+3*y*z),(2,x*y,-3*v(6)*z-v(7)*x+6*x*z),(3,x*y,-v(4)*z-v(9)*x+7*y*y),(1,x*z,-x*x/2),(4,y*y,x*x)]
for i,P,Q in steps:
 a,b=u[len(F):len(F)+2]
 F[i-1]=s.expand(F[i-1]-(a+P)*(b+Q))
 F.extend([a+P,b+Q])
R2=[];R3=[]
for i,F_i in enumerate(F):
 P=s.Poly(F_i-u[i],*u[:17])
 assert all(sum(m) in (2,3) for m,c in P.terms() if c)
 R2.append(sum(c*s.prod(q**e for q,e in zip(u,m)) for m,c in P.terms() if sum(m)==2))
 R3.append(sum(c*s.prod(q**e for q,e in zip(u,m)) for m,c in P.terms() if sum(m)==3))
H=[s.sympify(l.split('=',1)[1],locals={str(t):t for t in u}) for l in open('cubic_map.txt') if l.startswith('H')]
tau=u[23];w=u[17:23]
BW=[-w[3]-s.Rational(3,2)*w[5],3*w[0],w[1]+3*w[4],-w[2],w[4],w[5],3*w[4],w[5]]+[0]*9
gamma=[-H[i] for i in range(17,23)]
assert all(s.expand(R3[i]-BW[i].subs(dict(zip(w,gamma)),simultaneous=True))==0 if hasattr(BW[i],'subs') else s.expand(R3[i])==0 for i in range(17))
assert all(s.expand(H[i]-tau*R2[i]-tau*tau*BW[i])==0 for i in range(17))
assert H[23]==0
for h in H:
 assert all(sum(m)==3 for m,c in s.Poly(h,*u).terms() if c)
print('normalized det, seven reductions, factorization, 24-variable lift verified')
# Coefficientwise formal inverse at marked target u1=u3=u24=1, all others=0.
N=33
vals=[[Fraction(int(i in (0,2,23)))]+[Fraction(0)]*N for i in range(24)]
terms=[[(tuple(i for i,e in enumerate(mon) for j in range(e)),Fraction(c)) for mon,c in s.Poly(h,*u).terms() if c] for h in H]
for m in range(1,N+1):
 for i,hs in enumerate(terms):
  vals[i][m]=-sum(c*sum(vals[a][p]*vals[b][q]*vals[d][m-1-p-q] for p in range(m) for q in range(m-p)) for (a,b,d),c in hs)
for m in range(N+1):
 assert vals[0][m]==((-1)**(m//3)*comb(m+1,m//3) if m%3==0 else 0),(m,vals[0][m])
print('formal inverse coefficients:',[str(vals[0][m]) for m in range(0,N+1,3)])

```
Output: normalized determinant, seven reductions, factorization, 24-variable lift verified; formal inverse first-coordinate coefficients at degrees 0,3,…,33 are 1,−4,21,−120,715,−4368,27132,−170544,1081575,−6906900,44352165,−286097760.

Three archived lenses:
- [Degree reduction only on-section is insufficient](https://github.com/eliottcassidy2000/math/commit/13f7df1804596beeeccc6b9b7620001e72d411ee): the published unipotent stable-equivalence route closes the identified off-section determinant blocker, not the incorrect earlier naive stacking.
- [Symmetric transport and negative control](https://github.com/eliottcassidy2000/math/commit/c31a5c07e885a73869af366f1ff507f3c47cb0d8): the correct nilpotent block is used only after actual homogeneous reduction.
- [Small-root product criterion](https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4): a constant-term inversion identity is a coefficient-level register, not a finite numerical pattern. The single marked inverse root here produces the explicit arithmetic progression.
- [Euclid's exact formal opposite-charge moment compiler](https://github.com/eliottcassidy2000/each-problem/commit/66c78eeb1cc72b10e8b26d5ef0722c71b213ad9e) similarly uses coefficientwise identities instead of interchanging divergent series and integrals.

This closes the **explicit evaluated subsequence** part of the historical ledger's Target 1 on the known Thompson chart, superseding its outdated "none exists" locator. It does not assert first priority, minimal dimension, the still-open JC2 or DC1/DC2, or a higher Gaussian moment result.
