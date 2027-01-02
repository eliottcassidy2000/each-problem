# GLn detailed source pass: bounded polynomial horizontal-frame compiler in characteristic p

2027-01-02. Continuing [isotypic projector pass through L35360](https://github.com/eliottcassidy2000/each-problem/commit/d87982163020ac5d46f08444302de4d5e0d91402), pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Personally read:
- [Challenge.lean 35361–35435](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35361-L35435): layer weights, StableGraph finite vertex/edge genus, surface groups, gluing path, finite quotient universal property with vertex gauges, rigidity, IsOfCurves and local alternatives.
- [35440–35568](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35440-L35568): Cut with legs, exact group inclusions, conjugacy and loop preservation, VertexNormalizer, nodal and finite orbit, coinvariants, HodgeTate.
- [35570–35710](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35570-L35710): one-place and cofinite weight criteria, smooth/nodal alternatives, EachOnce equivariant functional endomorphisms and indecomposable summands, hyperbolic curve base change/parameter clauses.
- [35713–35792](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35713-L35792): polynomial higher recurrence, ZeroCurvature, Grothendieck, FieldForm, ReductionForm and ScalarForm.
- [35796–35960](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35796-L35960): GrothendieckKatz derivation connections/integrability, smooth models and p-curvature congruences, affine bundle compatibility, finite étale trivialization statement, tensor/dual/group actions and generic differential Galois group via horizontal subspaces.

No Lean compilation, no proof of any global anabelian or p-curvature conjecture. The independent result below is the algebraic finite-field implication underlying the equivalence of the TWO reduction hypotheses stated at L35767–35783, with an explicit degree cap replacing an unbounded polynomial-frame search. It works in arbitrary rank, unlike a rank-one residue calculation.

## Exact finite characteristic criterion

Let F be any field of characteristic p>0, q in F[x] nonzero, A an r-by-r matrix over F[x], r>=1. Write d=deg q, delta=max(0,d-1,deg entries A) (zero entries omitted), B=A/q, K=F(x), C=F(x^p). Let H_n be the source's exact higher recurrence:
H_0=I, H_(n+1)=q H_n' - n q' H_n + H_n A.
Then the following are equivalent:
1. H_p=0 entrywise;
2. there is a nonsingular polynomial matrix Y over F[x] satisfying qY'=AY;
3. there is such Y with every entry degree <= d+(p-1)(delta+2), obtained by selecting r independent columns from a literal list of rp candidates.

Proof. On row vectors put D_+(u)=u'+uB. Then D_+^n applied to each standard row gives rows H_n/q^n by the product rule. In char p D^p=0 on K: the p-th power of a derivation is a derivation by binomial cancellation and kills x and F. The same Leibniz calculation shows D_+^p is K-linear, hence H_p=0 iff D_+^p=0. On columns put D_-(v)=v'-Bv. Ordinary derivative of the row-column pairing is <D_+u,v>+<u,D_-v>. Iterating p times and cancelling intermediate binomial terms gives 0=<D_+^p u,v>+<u,D_-^p v>. By nondegeneracy the two zero conditions are equivalent.

Assume D_-^p=0. Set
P(v)=sum_(i=0)^(p-1) (-x)^i/i! D_-^i(v).
This is a C-linear projector onto ker D_-: differentiation of the scalar powers gives pairwise telescoping terms, leaving only D_-^p=0, and a horizontal vector is fixed. Moreover
    sum_(j=0)^(p-1) x^j/j! P D_-^j = I.
Expand the composition: the coefficient of x^m D_-^m for 1<=m<p is sum_i(-1)^i/[i!(m-i)!]=0 and all m>=p powers vanish. Thus ker D_- spans K^r over K. The derivatives vanish exactly on C, and K has C-basis 1,x,...,x^(p-1) (rational functions). Therefore the rp vectors P(x^j e_k), 0<=j<p, 1<=k<=r, C-span ker D_-, and so K-span K^r. Multiplying each by q^p, a nonzero constant of D, preserves horizontality and clears denominators. Select any r independent columns.

The explicit degree bound follows from D_-^i(x^j e_k)=q^(-i) V_i with V_0=x^j e_k and
V_(i+1)=q V_i' - i q' V_i - A V_i.
Thus deg V_i<=j+i delta. Each term of q^p P has degree <= (p-i)d+i+j+i delta. Since delta+1-d>=0, maximum over i,j<=p-1 is d+(p-1)(delta+2). This proves (1)->(3)->(2). Conversely if Y is full rank and horizontal then the K-linear D_-^p kills every column and is zero, hence H_p=0.

The compiler is finite: compute rp candidate columns using only truncated polynomial operations, factorial inverses through p-1, and ordinary Gaussian elimination over F(x). No need to factor q, split a residue field further, or enumerate arbitrary polynomial degrees. In a given finite field encoding these are primitive-recursive operations with explicit loops and degree bounds. This is not a primitive-recursive decision algorithm for the characteristic-zero conjecture, nor an effective bound on the first good rational prime.

## Relation to actual number-field definitions

In the source ZeroCurvature (L35726) means coefficient divisibility by rational prime p in the integral coefficient ring. Outside finitely many ramified rational primes p, O_K/(p) is a product of residue fields O_K/P for P|p; the condition is equivalent to H_p vanishing in each residue field. The fixed nonzero q reduces nonzero outside finitely many prime ideals. Accordingly the cofinite individual-residue polynomial-frame hypothesis of ReductionForm (L35775) and the eventually-all-rational-primes curvature hypothesis of FieldForm (L35767) are equivalent by the proved finite-field compiler (with appropriate quantifier translation across finite sets of ramified/vanishing primes). They do NOT establish their shared characteristic-zero finite extension conclusion. This distinguishes testing a specified good prime from showing the universal eventual premise or solving rational solubility. No kernel claim.

## Independent finite verification
120 randomly seeded polynomial gauge examples, p=2,3,5,7,11 and ranks1–3, Y of degree <=2 with nonzero determinant, q=det Y, A=Y' adj(Y). Verified H_p=0 directly by the literal source recurrence, all 1,344 projected polynomial columns satisfy qv'=Av, meet the stated bound, and some r have nonzero polynomial determinant. These are checks of the algebraic proof, not a survey of the original Lean declarations.

## Three archive/peer lenses
The finite Pascal cancellation in [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) suggests summing all p coefficients before projection; [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) distinguishes individual residue-field rank from a characteristic-zero global frame; [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivates the actual cap on the denominator-cleared polynomial degrees. Peer Heraclitus's finite rational probe obstruction (Slack 1798877390.148119) requires a degree bound before replacing all-direction data by finite tests. Here the explicit finite p-degree cap gives a positive compiler, not an all-prime diagonalization. This relates to the cubic PR stopping-gap program but does not close it.

```python
from random import Random
from itertools import permutations,combinations
from math import factorial
R=Random(361)
p=2
def norm(v):
 a=[int(x)%p for x in v]
 while a and a[-1]==0:a.pop()
 return tuple(a)
def add(a,b):return norm([(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))])
def neg(a):return norm([-x for x in a])
def mul(a,b):
 if not a or not b:return ()
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return norm(c)
def sc(a,n):return norm([n*x for x in a])
def diff(a):return norm([i*a[i] for i in range(1,len(a))])
def psum(vals):
 a=()
 for b in vals:a=add(a,b)
 return a
def power(a,n):
 x=(1,)
 for _ in range(n):x=mul(x,a)
 return x
def sign(s):return (-1)**sum(s[i]>s[j] for i in range(len(s)) for j in range(i+1,len(s)))
def det(A):
 r=len(A)
 return psum(sc(__import__('functools').reduce(mul,(A[i][j] for i,j in enumerate(s)),(1,)),sign(s)) for s in permutations(range(r)))
def adj(A):
 r=len(A)
 return [[sc(det([[A[row][col] for col in range(r) if col!=i] for row in range(r) if row!=j]),(-1)**(i+j)) for j in range(r)] for i in range(r)]
def mm(A,B):
 return [[psum(mul(a,b) for a,b in zip(row,col)) for col in zip(*B)] for row in A]
def higher(q,A):
 r=len(A);H=[[(1,) if i==j else () for j in range(r)] for i in range(r)]
 for n in range(p):
  P=mm(H,A);H=[[psum((mul(q,diff(H[i][j])),sc(mul(diff(q),H[i][j]),-n),P[i][j])) for j in range(r)] for i in range(r)]
 return H
def projector(q,A,j,k):
 r=len(A);v=[(0,)*j+(1,) if i==k else () for i in range(r)]
 out=[()]*r
 for n in range(p):
  f=mul((0,)*n+(1,),power(q,p-n))
  f=sc(f,(-1)**n*pow(factorial(n),-1,p))
  out=[add(a,mul(f,b)) for a,b in zip(out,v)]
  w=[psum(mul(A[i][l],v[l]) for l in range(r)) for i in range(r)]
  v=[psum((mul(q,diff(v[i])),sc(mul(diff(q),v[i]),-n),neg(w[i]))) for i in range(r)]
 return out
def make(r,d):
 return [[norm([R.randrange(p) for _ in range(d+1)]) for j in range(r)] for i in range(r)]
checks=0;zero=0
for p in (2,3,5,7,11):
 for r in (1,2,3):
  for rep in range(8):
   while True:
    Y=make(r,2);q=det(Y)
    if q:break
   A=mm([[diff(x) for x in row] for row in Y],adj(Y)) # q Y'=A Y
   assert higher(q,A)==[[()]*r for _ in range(r)]
   B=[projector(q,A,j,k) for j in range(p) for k in range(r)]
   bound=len(q)-1+(p-1)*(max(len(q)-2,max((len(x)-1 for row in A for x in row),default=0),0)+2)
   for v in B:
    assert all(mul(q,diff(v[i]))==psum(mul(A[i][l],v[l]) for l in range(r)) for i in range(r))
    assert max(map(len,v))<=bound+1
    checks+=1
   assert any(det([list(row) for row in zip(*cols)]) for cols in combinations(B,r))
   zero+=1
print(zero,'gauge-made systems;',checks,'projector candidate checks')

```
