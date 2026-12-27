# Transfer 708 — equivariant stable reduction: cubic degree survives, pure powers cannot

Source: [death-star S59o, THM-1320](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c). The source identifies the zero-weight core of equivariant cubic-linear maps and asks where the affine unit hides under stable reduction. Here we prove an obstruction to preserving that symmetry through *any* number of stabilizing coordinates, and give a contrasting explicit symmetry-preserving degree-three reduction. These are restricted equivariant statements, not a refutation of the ordinary stable cubic-linear reduction.

## 1. Weight-division lemma in all dimensions

Let a split torus act linearly on affine n-space over C. Choose coordinates with character weights chi_i in a free abelian character lattice, and suppose F=Lx+H is an equivariant polynomial map, with invertible L. Suppose each H_i is either zero or the d-th power of a linear form, d>=2 (scalar multiples allowed). If F is Keller then L is invertible at the origin automatically. More generally allow sums of such powers provided the summand linear forms in a row all carry its divided weight.

For any nonzero row H_i, equivariance forces its linear form to carry the character chi_i/d. To see this, a nonzero pure power is a weight eigenvector only if its factor is a weight eigenvector: in the polynomial UFD, under the torus the factor is preserved up to a scalar, and the connected torus acts by a character. Alternatively compare the extreme weight monomials in its expansion. Thus every dependency in H_i has character chi_i/d, if such a character is present at all. The linear part L is block diagonal by weight, with invertible blocks.

Order the nonzero weights by increasing Euclidean norm in any identification of the character lattice with Z^r. Every nonlinear dependency strictly decreases the norm. The weight-zero subsystem F_0 is a closed system. Solving F=target therefore reduces to solving F_0 and then solving one invertible linear system per remaining weight, recursively. In particular **if the fixed-locus restriction F_0 is a polynomial automorphism then the whole pure-power map is a polynomial automorphism**, with a polynomial inverse. No computation or bound on number of weights is involved. A zero-weight core can host nontrivial phenomena; the claim does not assert that an arbitrary zero-weight core is invertible.

## 2. Equivariant stable-equivalence obstruction, no number of extra dimensions suffices

Permute the archived 3D map's outputs to the matching weights (1,-1,-2), obtaining
```
G=(c,b,a)
a=(1+xy)^3 z+y^2(1+xy)(4+3xy)
b=y+3x(1+xy)^2z+3xy^2(4+3xy)
c=2x-3x^2y-x^3z.
```
Its determinant is +2 and its noninjectivity persists. The original torus fixed locus is the origin. Stabilizing by any number of identity coordinates, of any integer weights, gives a fixed-locus restriction equal to the identity on the added zero-weight coordinates. Pre- and postcomposition by equivariant polynomial automorphisms restricts to polynomial automorphisms on the fixed locus: equivariance holds for the automorphisms and their inverses, so they map that locus bijectively.

Therefore no equivariant stable equivalence of G can produce a pure-power map of the form in section 1 with a linear diagonal torus action. Otherwise its fixed-locus map would be a polynomial automorphism, the weight-division lemma would make the entire map invertible, and undoing the stable equivalence would make G invertible, contradicting the explicit collision.

This answers the source's follow-up more strongly than a no-cycle count for |weights|<=9. **Adding zero-weight variables, or even arbitrary nonzero-weight variables, cannot hide the affine unit in a diagonal-weight pure-power model while preserving equivariance.** A reduction to such a model must lose at least one premise: the original torus may act nonlinearly in the new cubic-linear coordinates; the chosen stable equivalence may not intertwine it; or the reduced model is not pure-power in equivariant coordinates. This does not invalidate a reduction without an equivariance constraint. A nonlinear torus transport is not the same as diagonal-weight action in the coordinates where the rows are powers of linear forms.

## 3. Contrasting constructive result: degree <=3 can retain every weight

The pure-power obstruction does NOT prohibit a mixed cubic-degree map. Here is an integral elementary gadget. Suppose one row of a weight-equivariant polynomial map contains a term AB, where A,B are polynomial weight eigenvectors of degrees >=2, and their product is that term. Adjoin coordinates Y,Z of the respective weights of A,B and stabilize by their identities. Apply precomposition (x,Y,Z)->(x,Y+A,Z+B), then postcomposition subtracting the product of the two added output coordinates from the specified old row. The result is exactly
```
G_i' = G_i - AB - AZ - BY - YZ,
G_Y'=Y+A,
G_Z'=Z+B.
```
All other old rows are unchanged. Both operations are triangular polynomial automorphisms of determinant one and are equivariant. The maximum degree of each replacement term is strictly less than deg(AB) when both factors have degree >=2. For a term of degree >=4, split its monomial into two pieces each of degree >=2; the multiset of degrees >=4 decreases lexicographically, so the procedure terminates in degree <=3. This proof constructs the stable equivalence, not a projection with spurious fibers.

For the archived G, expand the polynomials and repeatedly split a highest-degree monomial at its middle (the code fixes a deterministic tie order). Exactly 18 replacements are made, yielding a 39-coordinate polynomial map of degree <=3, with determinant still +2. It has 39 linear, 47 quadratic and 38 cubic monomials. The weight multiplicities are
```
-5:1, -4:4, -3:6, -2:8, -1:2, 0:4, 1:5, 2:7, 3:2.
```
The four zero-weight coordinates (zero-based 10,20,22,23) restrict to the literal identity, not just a map equivalent to the identity. The three original collision inputs lift recursively by setting Y=-A,Z=-B at each new step. All lift to exactly the same 39-dimensional target, with old part (0,0,-1/4) and 36 auxiliary zeros. In particular no new numerical precision or rational divisions are used in the stable equivalence itself. The unit u=1+xy is now distributed over mixed-weight monomials; the constant coefficient survives as the original linear part and the source-label dependency of the auxiliary equations, rather than becoming an affine constant inside a pure cube.

Degree two cannot suffice: for any quadratic polynomial map over a field of characteristic not 2, F(x)-F(y)=JF((x+y)/2)(x-y). A nowhere singular JF forces injectivity. Hence degree three is minimal for any polynomially stably equivalent noninjective witness in this sense. This does not say 39 is the minimum dimension, or that all its degree-3 terms can be made homogeneous while preserving symmetry.

## 4. Cross-archive connections

* [Opus S253 dependency digraphs](https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b): dependency DAGs are a literal linear-block inversion algorithm here. Weight division imposes a strict rank, rather than merely sparsity.
* [KPS S37 tight-locus grid repulsion](https://github.com/eliottcassidy2000/math/commit/27b4570a7485baf83b1a45d694f7840052dfd4e3): a local forbidden branch excludes a proposed global extremal mechanism, without resolving the unrestricted conjecture. The fixed-locus obstruction similarly excludes a constrained reduction, not general cubic-linear maps.
* [Opus S51 slack-preserving tower](https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075): the invariant travels through each elementary rung. Here determinant, character, and every named lifted fiber travel exactly, unlike the pure-cube step.
* Peer [Gauss's dyadic-cycle forcing](https://github.com/eliottcassidy2000/each-problem/commit/a6a2264d87dca6da3559e3871ac08f5eee4f163f) distinguishes actual formally balanced relations from additive uniqueness. In the pure-power dependency graph a nonzero character cannot complete a division cycle, but the mixed-degree gadget has products with cancelling opposite weights. The arithmetic of the relation itself dictates whether a feedback loop can survive, rather than a graph's unsigned sparsity.

Supporting repositories abstract-structures/numerology/translations searched for stable equivalence, Druzkowski, cubic linear; no indexed excerpts returned. Archived mathematical source and peer relation proof are the verified connections.

## 5. Replay

Exact original 3x3 symbolic determinant; exact weight test after each gadget; 100 integer input lifts; 60 Jacobian determinant replays in five odd finite fields at arbitrary (not only lifted) points; exact rational triple collision. General determinant and stable equivalence are proved by the elementary maps above. The code emits the sparse final map in G and both the character list W and exact move history.

```python
import sympy as s
from collections import Counter
from random import Random
x,y,z=s.symbols('x y z');u=1+x*y;w=4+3*x*y
F=[2*x-3*x*x*y-x**3*z, y+3*x*u*u*z+3*x*y*y*w,u**3*z+y*y*u*w]
assert s.factor(s.Matrix(F).jacobian([x,y,z]).det())==2
# row map monomials are sorted tuples of coordinate indices
def sparse(P):
 return {tuple(j for j,e in enumerate(ex) for _ in range(e)):int(c) for ex,c in s.Poly(P,x,y,z).terms()}
G=list(map(sparse,F));W=[1,-1,-2];history=[]
def add(row,mon,c):
 mon=tuple(sorted(mon));row[mon]=row.get(mon,0)+c
 if not row[mon]:del row[mon]
def verify():
 for i,row in enumerate(G):
  for mon,c in row.items():assert sum(W[j] for j in mon)==W[i]
verify()
while True:
 d,i,mon,c=max((len(mon),i,mon,c) for i,row in enumerate(G) for mon,c in row.items())
 if d<=3:break
 A=mon[:d//2];B=mon[d//2:];j=len(G);k=j+1
 G.extend([{(j,):1,A:c},{(k,):1,B:1}])
 W.extend([sum(W[t] for t in A),sum(W[t] for t in B)])
 add(G[i],mon,-c);add(G[i],A+(k,),-c);add(G[i],B+(j,),-1);add(G[i],(j,k),-1)
 history.append((i,A,c,B,j,k));verify()
print('dimension',len(G),'steps',len(history),'weights',dict(sorted(Counter(W).items())),'degrees',Counter(len(mon) for row in G for mon in row))
def ev(m,p):
 r=1
 for i in m:r*=p[i]
 return r
def calc(G,p):return [sum(c*ev(m,p) for m,c in row.items()) for row in G]
# Lift original input to final map (new output coords zero by setting inputs to negative shift).
def embed(p):
 p=list(p)
 for i,A,c,B,j,k in history:
  assert len(p)==j
  p.extend([-c*ev(A,p),-ev(B,p)])
 return p
base=list(map(sparse,F))
rng=Random(708)
for _ in range(100):
 p=[rng.randrange(-5,6) for _ in range(3)];v=calc(G,embed(p));assert v[:3]==calc(base,p) and not any(v[3:])
# exact collision
from fractions import Fraction as Q
P=[(0,0,Q(-1,4)),(1,Q(-3,2),Q(13,2)),(-1,Q(3,2),Q(13,2))]
assert len(set(tuple(embed(p)) for p in P))==3
assert len(set(tuple(calc(G,embed(p))) for p in P))==1
print("collision output",calc(G,embed(P[0]))[:3], "zero auxiliary targets",len(G)-3)
# A named Jacobian determinant test over prime field using elimination; chain proof is exact over Z
def jac(p,l):
 n=len(G);A=[[0]*n for _ in G]
 for i,row in enumerate(G):
  for mon,c in row.items():
   for k,j in enumerate(mon):A[i][j]=(A[i][j]+c*ev(mon[:k]+mon[k+1:],p))%l
 return A
def det(A,l):
 d=1;n=len(A)
 for j in range(n):
  i=next((i for i in range(j,n) if A[i][j]),None)
  if i is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];d=-d
  q=A[j][j];d=d*q%l;u=pow(q,-1,l)
  for i in range(j+1,n):
   if A[i][j]:
    c=A[i][j]*u%l
    for k in range(j+1,n):A[i][k]=(A[i][k]-c*A[j][k])%l
    A[i][j]=0
 return d%l
for l in (3,5,7,11,101):
 for _ in range(12):
  p=[rng.randrange(l) for _ in W];assert det(jac(p,l),l)==2%l
zero=[i for i,w in enumerate(W) if w==0]
assert zero==[10,20,22,23]
for i in zero:
 assert {m:c for m,c in G[i].items() if all(W[j]==0 for j in m)}=={(i,):1}
print("100 lifts, 60 determinant replays, 3 collision points; fixed core identity")
```
