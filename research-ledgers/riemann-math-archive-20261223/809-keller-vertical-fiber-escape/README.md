# Transfer 809 — named vertical-line Keller fiber histogram and escape exponents

Source: [S128c113/THM-1440](https://github.com/eliottcassidy2000/math/commit/00e52f0755e200a1088d14a272b4411fb9f28628). This source's unresolved mismatch was later explicitly corrected in [MISTAKE-282](https://github.com/eliottcassidy2000/math/commit/ff969a9ccd3c436b793bc392e3e8064a4660094e): fibers have 3,1,0 points, never 2, and an empty curve exists. Consequently its conclusion on Q2 must be qualified: a point losing two sheets does **not** refute the globally quantified hypothesis that *every* target loses at most two; this founder loses all three on the empty curve. The general globally quantified Q1/Q2 assertions are not resolved by this example. The exact finite-field global histogram and projective completion are already in [705](https://github.com/eliottcassidy2000/each-problem/commit/5092edd64d325dfb4966421324c4c37228c30202) and [737](https://github.com/eliottcassidy2000/each-problem/commit/40605b4c12c49b900e507de71e420f7a33965d1c). We refine that histogram on **each individual vertical target line** (A,B fixed, C varying), not only a whole three-dimensional grid or the earlier fixed-C planes. We also give the actual pole exponents when a vertical line crosses a missing-sheet point.

## Root chart and characteristic-zero scope

For Alpöge's map (independently [formally verified](https://isa-afp.org/entries/Jacobian_Counterexample.html)), with u=1+xy,
`A=u³z+y²u(4+3xy), B=y+3xu²z+3xy²(4+3xy), C=2x−3x²y−x³z`.
On u≠0 set t=x/u. Then, as in 808, C=g(t)=2t−Bt²+2At³, v=1−Bt+3At²=g'(t)/2, and the inverse is
`x=t/v, y=B−3At, z=A v³−y²(v²+3v)`.
Only simple roots (v≠0) count. These equations recover the source. The missing chart u=0 requires A=0, B≠0 and has exactly one point: x=2/B, y=−B/2, z=(5x−C)/x³. Over characteristic !=2 these formulas are valid on the stated charts. This is the same projective simple-root atlas, keeping the actual excluded points.

In characteristic zero, for A≠0 a double root leaves exactly one simple root and a triple root leaves none. The latter occurs exactly at A=B²/12, C=4/(3B), B≠0. At A=0,B≠0 the two finite quadratic roots leave together when BC=1, with the other chart still present; at A=B=0 one finite simple root survives. Thus there is no defect-one stratum for the founder. There is no conclusion about arbitrary Keller maps, planar JC or DC.

## Exact refinement over every odd finite field

Let q be the cardinality, χ the quadratic character extended by χ(0)=0. For each *fixed* A,B let N_i(A,B) count C∈F_q with exactly i source points. There are no size-two fibers.

When A≠0 and characteristic !=3 put
`D=B²−12A, R=1+χ(D), e=χ(−3)`.
Then

- D≠0: **N₃=(q−e−3R)/6**.
- D=0: **N₃=(q−1)(1+e)/6**.
- in both cases **N₀=R+2N₃, N₁=q−R−3N₃**.

Thus the entire line's histogram is determined by a *single marked quadratic class*, not by the unmarked global histogram. In characteristic 3:
- A≠0,B≠0: (N₀,N₁,N₃)=(q/3,(q+1)/2,(q−3)/6).
- A≠0,B=0: if χ(−A)=1 the histogram is (2q/3,0,q/3); otherwise (0,q,0).

In every odd characteristic A=0,B≠0 gives (0,(q+1)/2,(q−1)/2), and A=B=0 gives (0,q,0).

### Proof
For A≠0, C ranges over all possible values of the cubic g(t). The total number of simple-root incidences is q−R, where R is the number of roots of v. A fiber has 3 simple roots iff the cubic splits into three distinct roots; two simple rational roots would force the third rational and simple. Consequently N₁+3N₃=q−R and N₀+N₁+N₃=q.

For char !=3, translate by B/(6A) and divide by 2A. The monic depressed cubic has linear coefficient p=(12A−B²)/(12A²). Its ordered triples of roots (X,Y,Z) satisfy X+Y+Z=0 and XY+XZ+YZ=p. Eliminating Z yields X²+XY+Y²=−p. The binary form factors into distinct lines over F_q when e=+1 (change to independent coordinates, then count pairs with prescribed product), and otherwise is equivalent to a nondegenerate quadratic norm from F_(q²) (the nonzero norm fibers each have q+1 points, and zero has one). Thus for p≠0 its count is q−e; for p=0 it is q+(q−1)e. When p≠0 each of the three equal-pair conditions removes R=1+χ(−p/3)=1+χ(D) points, and they are disjoint. When p=0 their union is just the triple zero. Each unordered distinct triple determines a unique C and has six orders. This proves both formulas, including the degenerate cusp.

In char 3 with B≠0, monic root sum s=B/(2A) is nonzero and pair sum P=1/A. With d=X−Y and h=X+Y, the equation d²−s h=−P determines h for every d. Exactly three points of these q pairs have an equal pair of roots: each equality determines one, and triple equality is impossible since s≠0. Hence N₃=(q−3)/6; v is linear and R=1. With B=0, g is an additive map t↦2At³+2t with derivative 2, and its kernel has size 3 iff −1/A is a square, otherwise 1. All nonempty fibers are kernel cosets.
For A=0,B≠0 the derivative-zero quadratic root is excluded and the other chart contributes one for every C; the quadratic has two simple roots exactly on the (q−1)/2 nonzero square discriminants. A=B=0 is linear.

Summing the strata reproduces the earlier global histogram, but the exceptional proportionality N₀=2N₃ in the global total does not hold on each nondegenerate vertical line: its additional R is literally the number of forbidden derivative roots. This separates geometric boundary loss from simple counting cancellation.

## Physical escape exponent over C

In a fixed vertical line approaching a repeated finite root t₀ (necessarily nonzero), let ε=C−g(t₀), δ=t−t₀ and β=6At₀−B. Exactly
`ε=βδ²+2Aδ³, v=βδ+3Aδ²`.
On a fold β≠0 each escaping branch has δ∼±sqrt(ε/β), and hence x∼±t₀/sqrt(βε). On a triple root β=0 and A≠0 each of the three branches has δ=(ε/(2A))^(1/3), with its own cube-root phase; x∼t₀/(3Aδ²). Thus the actual x-coordinate diverges with exponent **1/2 at a fold and 2/3 at a cusp**, not one sheet per shared root value. Both cases have y→1/t₀ and xz→−3/t₀. These statements describe transverse vertical approaches (not arbitrary tangent paths). At A=0,B≠0 the separate u=0 chart remains finite at the fold; the A=B=0 line is contained in the nonproper locus and not such a transverse approach.

## Three niche archive lenses and peer result

- [Cubic discriminant norm slice](https://github.com/eliottcassidy2000/abstract-structures/commit/29e795190fee1abe0e4b71fa21e92d3e8f8dafb3) distinguishes the exact 4/27 discriminant operation from numerical echoes; the norm conic now prices root triples on a physical target line.
- [Root-normalized ternary projective chart](https://github.com/eliottcassidy2000/numerology/commit/f4bdb3fd4cfcc9070ac379c17cef61f92a37667e) records the first order-six obstruction in a different Q3 model. Here 3 is special because the depressed-cubic translation fails and an additive chart replaces it. Could finite root-line multiplicity expose analogous marked directional obstructions?
- [Stripped denominator fibers](https://github.com/eliottcassidy2000/translations/commit/9932326c581901984faad8d286624bbfc2012e90) distinguishes state period from denominator. Here the global fiber-size histogram likewise loses the named line and its derivative-zero residual.
- Peer [THM-4621 coordinate-pair fibrations](https://github.com/eliottcassidy2000/math/commit/7f03d06bb820e2b580dfd8008490fec62e91407d) describes punctured lines and their degree-three maps. This refines the named C-line into a full point count over finite fields and exact pole orders transversely over C.

## Replay

434,909 actual source evaluations and 434,909 target checks across 17 finite fields (including F9,F27,F25,F49), using direct original map evaluation and the per-line formulas, no root-count approximation.

```python
from collections import Counter
from itertools import product
def tables(p,mod):
 k=len(mod);q=p**k
 ds=[[(x//p**j)%p for j in range(k)] for x in range(q)]
 def enc(d):return sum((v%p)*p**j for j,v in enumerate(d))
 def mul(a,b):
  d=[0]*(2*k-1)
  for i,j in product(range(k),repeat=2):d[i+j]+=ds[a][i]*ds[b][j]
  for i in range(2*k-2,k-1,-1):
   for j in range(k):d[i-k+j]-=d[i]*mod[j]
  return enc(d[:k])
 return q, [[enc([a+b for a,b in zip(x,y)]) for y in ds] for x in ds], [[mul(a,b) for b in range(q)] for a in range(q)]
total=0
for p,mod in [(3,[0]),(5,[0]),(7,[0]),(11,[0]),(13,[0]),(17,[0]),(19,[0]),(23,[0]),(29,[0]),(31,[0]),(37,[0]),(41,[0]),(43,[0]),(3,[1,0]),(3,[2,2,0]),(5,[2,0]),(7,[1,0])]:
 q,add,mul=tables(p,mod)
 sq={mul[t][t] for t in range(1,q)}
 def chi(a):return 0 if a==0 else (1 if a in sq else -1)
 def neg(a):return mul[p-1][a]
 def sub(a,b):return add[a][neg(b)]
 counts=Counter()
 for x,y in product(range(q),repeat=2):
  xy=mul[x][y];u=add[1][xy];u2=mul[u][u];u3=mul[u2][u]
  w=add[4%p][mul[3%p][xy]];y2=mul[y][y];x2=mul[x][x];x3=mul[x2][x]
  a0=mul[mul[y2][u]][w];b0=add[y][mul[mul[mul[3%p][x]][y2]][w]]
  b1=mul[mul[3%p][x]][u2];c0=sub(mul[2][x],mul[mul[3%p][x2]][y])
  for z in range(q):
   A=add[a0][mul[u3][z]];B=add[b0][mul[b1][z]];C=sub(c0,mul[x3][z]);counts[A,B,C]+=1
 for A,B in product(range(q),repeat=2):
  actual=Counter(counts[A,B,C] for C in range(q))
  if A==0:
   n3=(q-1)//2 if B else 0;n0=0
  elif p==3:
   if B:n3=(q-3)//6;n0=q//3
   elif chi(neg(A))==1:n3=q//3;n0=2*q//3
   else:n3=n0=0
  else:
   d=sub(mul[B][B],mul[12%p][A]);R=1+chi(d);e=chi((-3)%p)
   n3=((q-1)*(1+e)//6 if not d else (q-e-3*R)//6)
   n0=R+2*n3
  n1=q-n0-n3
  assert tuple(actual[i] for i in (0,1,3))==(n0,n1,n3),(q,A,B,actual,(n0,n1,n3))
  assert not actual[2] and sum(actual.values())==q
 total+=q**3
 print(q, "targets",q**3)
print("total target and source points each",total)

```
