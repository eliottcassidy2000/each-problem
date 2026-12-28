# Transfer 792 — Three involution indices separate, and the free metagraph locus retains a near-full sphere

Source [death-star S59y](https://github.com/eliottcassidy2000/math/commit/ef43120bd41b18bb6f944734d7d7d5f159cc8274) connects Hadwiger growth to free/aspherical versus sphere-like involutions. The order-eight checkpoint already corrects the earlier prospective count to 3528/45550; [Transfer 791](https://github.com/eliottcassidy2000/each-problem/commit/60c906602fb60d4efbb0aca1d924bea84f351ee8) independently confirms these and supplies K78 and the asymptotic rate. In this transfer we resolve the topological distinction rigorously. The [peer's thinner one-sentinel construction](https://github.com/eliottcassidy2000/each-problem/commit/14b354c1b5ca8778861bfc9079a24508f66d911e) improves the ordinary quotient's marker overhead to log₂ n+O(1); our new paired-sentinel construction serves a different purpose: it preserves the antipodal action rather than firewalling converse.

## 1. Correct the aspherical index statement, preserve the torus conclusion

For a free Z/2-space X, distinguish:

- coind(X): largest d admitting an equivariant map S^d→X;
- ind(X): least d admitting an equivariant map X→S^d;
- h_w(X): largest d for which the double-cover characteristic class w has w^d≠0.

The standard implications are coind≤h_w≤ind, not equivalences. See the explicit index/coindex definitions in [Strengthening topological colorful results for graphs](https://www.sciencedirect.com/science/article/pii/S0195669817300367). [THM-1385](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e) equates coindex with both other indices. Its torsion argument proves the coindex assertion only.

Indeed for a connected finite-dimensional aspherical CW space with a free cellular involution and the usual covering hypotheses, the quotient is aspherical with torsion-free fundamental group Γ (a finite-dimensional contractible universal-cover CW complex gives finite cohomological dimension). A map S²→X equivariant for the antipodal action would descend to RP²→X/Z2, inducing an element of order two in Γ mapping to the nontrivial deck class. Impossible. A path from any x to τx supplies an equivariant circle map, so coind=1.

The criterion for **ind=1** is stronger: the cover character ε:Γ→Z/2 must lift to a homomorphism Γ→Z. Necessity follows by passing an odd map X→S¹ to the quotient, identifying the antipodal circle quotient via squaring. Conversely a map from the quotient to S¹ realizing the integral lift pulls back the squaring cover to the desired double cover, giving an equivariant circle map. A connected CW base realizes H¹ by maps to S¹.

### Explicit counterexample to the blanket aspherical claim

Use the Klein bottle group Γ=<a,b | aba⁻¹=b⁻¹> acting on R² by a(x,y)=(x+1,−y), b(x,y)=(x,y+1). Choose ε(a)=0, ε(b)=1 mod2. The double cover X=R²/<a,b²> is itself a Klein bottle; its involution induced by b is free. Its coindex is 1 by the previous argument. But b is order two in Γ_ab, so no integral lift of ε exists and ind≥2. The dimension bound for free finite-dimensional complexes gives ind≤2. Also ε cannot lift to Z/4 (an element killed by 2 maps to 0 or 2, both even), so its mod-two Bockstein Sq¹(w)=w² is nonzero. Thus

    coind(X)=1, h_w(X)=ind(X)=2.

In particular every equivariant map X→R² has a zero, despite both total and quotient spaces being aspherical. The archive's particular torus-to-Klein orientation cover is a different character (ε(a)=1, ε(b)=0), which does lift.

### The intended torus result is true for a different reason

Let the total aspherical connected space have π₁=L=Z^d (in particular a torus). For any free cellular involution with finite-dimensional quotient as above, choose t∈Γ outside L, with t²=w∈L. Conjugation on L is an integral involution A (since L is abelian). Torsion-freeness implies w∉(I+A)L: otherwise some v t would square to identity. Also A w=w.

Put P=(I+A)/2 on the rational lattice. Its image P L is a discrete lattice in the invariant rational subspace. Since w∈P L but w∉2P L, there is an integral linear functional u_0:P L→Z with u_0(w) odd (choose an odd coordinate in a lattice basis). Write u=u_0∘P on L. Define

    φ(v)=2u(v) for v∈L,     φ(t)=u(w).

This respects conjugation (uA=u) and t²=w, so is a homomorphism Γ→Z reducing mod2 to ε. Therefore ind=1, and h_w=coind=1 as well. This does not assume an affine model or a topological conjugacy of the action. In the familiar affine involution x↦Ax+b, one can also choose an invariant integral character u with u·b≡1/2, where freeness means b∉im(I−A) on the torus; exp(2πi u·x) is the explicit circle witness.

Thus the torus conclusion survives but its proof is the free-abelian deck-kernel condition rather than asphericity alone.

## 2. Exact cubical skeleton ladder

Let X_(D,s) be the s-skeleton of the D-cube [-1,1]^D, 0≤s<D, with central antipodal action. It lies in the boundary, so the action is free. For s≥1, the skeleton is (s−1)-connected: extend each map S^j (j<s) across the contractible full cube and use relative cellular approximation into its (j+1)-skeleton. An equivariant map S^s→X_(D,s) is built inductively over paired hemispherical cells, choosing opposite images on the antipodal mates; each required extension exists by (s−1)-connectivity. Therefore coind≥s.

For an explicit upper index witness, let M=D^s+2 and take the (s+1)×D matrix A_(r,j)=M^j j^r for 0≤r≤s,1≤j≤D. On any s-face with free coordinates F of size s, the polynomial P_F(t)=∏_(i∈F)(t−i) gives a linear combination of rows annihilating the free columns. The remaining scalar is Σ_(j∉F) M^j P_F(j) ε_j with ε_j=±1. Its highest-index term has magnitude at least M^j, and the remaining terms have total magnitude ≤D^s M^j/(M−1)<M^j. Thus A x is never zero on the s-skeleton. Normalize to an odd map into S^s. For s=0 the same argument is a sign function. Hence

    coind(X_(D,s)) = h_w(X_(D,s)) = ind(X_(D,s)) = s.

In particular the *graph* Q_D has index one for D≥2; the cubical *boundary* has index D−1. Treating graph realization as sphere-like in the topological sense is incorrect. As a further correction to S59y's speculation: Q_D as a graph and its antipodal quotient are both aspherical graphs, but the quotient contains a copy of Q_(D−1) by fixing one coordinate at the vertex level. Its Hadwiger number is unbounded by the row-column construction of 791. Thus free plus aspherical never implies bounded Hadwiger number absent other restrictions (e.g. actual embedding in a fixed surface).

## 3. A converse-equivariant cubical face in the tournament quotient

Let N=binom(n,2), and let Y_(n,s) be the S_n quotient of the s-skeleton of the arc cube [-1,1]^N. Work with its actual PL quotient, not a graph obtained by suppressing loops. Converse is central negation. Let Y_(n,s)^free be its complement-fixed-point-free locus.

Choose even k, m=n−6−k≥1 with m≤2^(k/2). Make two cyclic anchor triples A,B, with A→B, and a transitive bank of k singleton markers M. Require B→M→A. The m free vertices F satisfy A→F→B. Their distinct binary codes to the markers satisfy c_i=1−c_(k+1−i); there are exactly 2^(k/2) possible codes. Every arc among the free vertices is allowed to vary.

Every tournament obtained is strong (the four blocks lie on the directed cycle A→F→B→M→A). The only directed-triangle modules are A and B: any module overlapping a strongly connected anchor without containment would contradict the anchor's strong connectivity as in [791](https://github.com/eliottcassidy2000/each-problem/commit/60c906602fb60d4efbb0aca1d924bea84f351ee8); a triangle without anchors cannot mix M and F since A separates them, cannot lie in transitive M, and cannot lie in F because distinct codes are separated by a marker. An isomorphism must preserve A→B and hence both anchors; the two different profiles to them identify the marker bank and free sites. The transitive order pins each marker and codes pin the free sites.

Converse, followed by exchanging A with B and reversing the marker order (and reversing the orientation within each exchanged triangle by a transposition), preserves all fixed relations and all free vertex labels. On the free-edge cube it is exactly central negation. The self-complement-reversed code is the essential identity. This is different from the one-sentinel construction that prevents converse from returning to the same bank.

Now allow the D=binom(m,2) free-edge variables to be real in [-1,1], and fix every other coordinate at its prescribed sign. This is a cubical face F_D. Its injection into the topological quotient is not merely a vertex argument: if a label permutation carries a point of F_D to another, it carries the minimal cube face containing that point to the corresponding minimal face. Both faces are subfaces of F_D, so it sends a vertex of F_D to a vertex of F_D. The proved anchor recognition pins every free vertex, and hence the permutation acts trivially on free-edge coordinates. This proves injectivity for points as well. Compactness and Hausdorffness give a homeomorphic image.

Every noncentral point is free for converse on the quotient, since the face injection identifies x and −x only at zero. The s-skeleton of this D-cube (s<D) therefore embeds equivariantly in Y_(n,s)^free. By Section 2 it has all three indices s. The free locus of a finite k-dimensional PL quotient with an involution has index ≤k: take an invariant triangulation with the fixed locus a subcomplex, subdivide once to make it a full subcomplex, then equivariantly renormalize the barycentric coordinates on vertices outside the fixed locus to obtain a deformation retract to the free subcomplex. Its barycentric subdivision maps equivariantly to S^k by assigning opposite signs of basis vector e_dim(face) to the two vertices in each orbit; the dimensions in a simplex are distinct, so the normalized sum is nonzero. Consequently

    coind(Y_(n,s)^free)=h_w(Y_(n,s)^free)=ind(Y_(n,s)^free)=s
    for 0≤s<D.

For the quotient of the entire arc-cube boundary (s=N−1), the same embedded sphere gives coind≥D−1 and dimension gives ind≤N−1. Choose k the least even integer ≥2log₂ n, so m=n−O(log n). All three indices on the free locus, despite many fixed classes in the whole quotient, have leading order n²/2−O(n log n) to n²/2. The graph free locus remains index1, the higher cell structure really matters.

This construction is asymptotically optimal in marker count **within fixed-contact codes that keep each free label under the equivariant converse operation**: if the marker permutation has a fixed marker, no such code can exist; for even cycles every code alternates, giving at most one freely chosen bit per cycle, hence ≤2^(k/2) distinct codes. The two-sentinel scheme meets that capacity with six additional vertices. It does not prove optimality among all equivariant embeddings.

## 4. Archive/peer bridges

- [Two-reverser dihedral pair-orbit incidence](https://github.com/eliottcassidy2000/abstract-structures/commit/f72b07dc4916877d07c7dd02529a0c3ac4997e15) separates a physical anti-map from a scalar orbit count. The new equivariant subface has its stabilizer pinned by actual anchor profiles, so the odd action is not inferred from a count.
- [24+24+96 sphere repair and carrier obstruction](https://github.com/eliottcassidy2000/numerology/commit/022ad4ab437d75cf945bb47a8c64c8cda46ce3ae) distinguishes the span supplied by geometric carriers from that of weight corrections. The cubical graph and boundary likewise have radically different indices despite identical vertex sets.
- [Paley seven's two directed Fano planes form a torus](https://github.com/eliottcassidy2000/translations/commit/4cb6d4272ddc7c49a8b4532ab8c119c0047fc023) motivates retaining actual attached faces before discussing topology. Aspherical torus conclusions depend on the deck character, not merely a numerical index.
- Credit the [peer's single-sentinel marker improvement](https://github.com/eliottcassidy2000/each-problem/commit/14b354c1b5ca8778861bfc9079a24508f66d911e): its log n overhead is better for the ordinary converse-merged cube. Our complement-equivariant version changes the code capacity to 2^(k/2), preserves a free antipodal sphere, and therefore answers the different index question. Neither construction licenses LRC convergence nor a general Hadwiger theorem.

## 5. Replay

10,748 exact checks of randomized relabelling/converse recovery, strongness, and the Vandermonde nonzero witness on every face through dimension 8. For the topology statements the proofs above are independent of these finite checks.

```python
from itertools import combinations,product
from math import comb
from random import Random
def build(k,m,mask):
 assert k%2==0 and 1<=m<=2**(k//2)
 n=6+k+m;A=[[0]*n for _ in range(n)]
 def arc(i,j):A[i][j]=1
 for a in (0,3):
  for t in range(3):arc(a+t,a+(t+1)%3)
 for i in range(3):
  for j in range(3,6):arc(i,j)
 for h in range(k):
  x=6+h
  for i in range(3):arc(x,i);arc(i+3,x)
  for j in range(h+1,k):arc(x,6+j)
 for v,c in enumerate(product((0,1),repeat=k//2)):
  if v>=m:break
  c=c+tuple(1-x for x in c[::-1]);x=6+k+v
  for i in range(3):arc(i,x);arc(x,i+3)
  for h,b in enumerate(c):
   if b:arc(x,6+h)
   else:arc(6+h,x)
 for i,(v,w) in enumerate(combinations(range(m),2)):
  x,y=6+k+v,6+k+w
  if mask>>i&1:arc(x,y)
  else:arc(y,x)
 return A
def decode(A,k,m):
 n=len(A);tri=[]
 for B in combinations(range(n),3):
  if all(sum(A[x][y] for y in B)==1 for x in B) and all(len({A[y][x] for x in B})==1 for y in range(n) if y not in B):tri.append(B)
 assert len(tri)==2
 a,b=tri
 if not A[a[0]][b[0]]:a,b=b,a
 rest=set(range(n))-set(a)-set(b)
 markers={v for v in rest if A[v][a[0]]};free=rest-markers
 assert len(markers)==k and len(free)==m
 markers=sorted(markers,key=lambda v:-sum(A[v][w] for w in markers))
 free=sorted(free,key=lambda v:tuple(A[v][w] for w in markers))
 return sum(A[free[i]][free[j]]<<q for q,(i,j) in enumerate(combinations(range(m),2)))
def strong(A):
 for B in (A,list(map(list,zip(*A)))):
  seen={0};todo=[0]
  while todo:
   i=todo.pop()
   for j,v in enumerate(B[i]):
    if v and j not in seen:seen.add(j);todo.append(j)
  assert len(seen)==len(A)
rng=Random(792);checks=0
for k,m in [(2,2),(4,4),(6,8),(8,16)]:
 masks=range(2**comb(m,2)) if m<=4 else [rng.getrandbits(comb(m,2)) for _ in range(120)]
 for mask in masks:
  A=build(k,m,mask);p=list(range(len(A)));rng.shuffle(p)
  B=[[A[i][j] for j in p] for i in p];strong(B)
  assert decode(B,k,m)==mask
  assert decode(list(map(list,zip(*B))),k,m)==((1<<comb(m,2))-1)^mask
  checks+=3
# Check the polynomial sign witness on all k-faces: for each free-coordinate
# set, polynomial annihilator has exact nonzero scalar product of fixed bits.
for d in range(2,9):
 for k in range(d):
  M=d**k+2
  for F in combinations(range(1,d+1),k):
   rest=[j for j in range(1,d+1) if j not in F]
   vals=[M**j for j in rest]
   for i,j in enumerate(rest):
    for f in F:vals[i]*=j-f
   for s in product((-1,1),repeat=len(rest)):
    assert sum(a*b for a,b in zip(s,vals))!=0
    checks+=1
print(checks,'exact cube and marker checks')

```
