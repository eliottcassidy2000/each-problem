# Hadwiger–Nelson detailed reading 1: the Voronoi tie gate from three plane tilings to three spatial cells

Source: user-supplied 248-page *The chromatic number of the Euclidean plane is seven*, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, also [public source](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Full front matter and §§1–4, pp. 1–13, read across the two passes. Earlier selective reads of §36.3 and §41.3–4 are not counted as full sections. This is the beginning of a full ordered section reading, not independent verification of all computational tables.

Section 3 Proposition 3.1 constructs the seven-coloring via an Eisenstein norm-seven sublattice, with lexicographic tie-breaking to exclude equality at both interval ends. We extend precisely that *upper-bound mechanism*, and independently classify five fixed Voronoi-lattice coloring schemes. The lower bound of the manuscript is not newly proved here.

## 1. Exact tie-breaking gate for any lattice Voronoi cell

Let Λ be a full-rank Euclidean lattice, V its closed Voronoi cell at 0, D=2 max_{u∈V}||u|| its diameter. Assign each point to its nearest lattice center, breaking ties by lexicographic order in a fixed Euclidean coordinate frame. This is Borel and translation-equivariant. Write V* for the assigned half-open subset of V. For every boundary point q∈∂(2V), q/2 lies on some actual Voronoi facet, determined by an inequality <x,w>≤||w||²/2 for a nonzero lattice vector w. If u−u'=q with u,u'∈V, midpoint equality forces u and −u' to lie on that same facet. Thus u ties with w and u' with −w; one of w,−w precedes zero in lexicographic order. They cannot both be in V*. We obtain the stronger conclusion
    V*−V* ⊂ int(2V).
In particular intra-cell distances are strictly less than D. For a sublattice L⊂Λ of finite index, set δ=min_{v∈L\{0}}dist(v,2V). If δ≥D, every same-color pair from distinct cells has distance strictly greater than δ: for v outside 2V its nearest point in 2V is on the boundary, not in V*−V*. Scale by 1/D. The Borel coset coloring with index [Λ:L] excludes the CLOSED interval [1,δ/D], even if δ=D. This applies to non-vertex closest points too, whereas the source checks an extreme vertex in its specific hexagonal geometry.

For a scalar sublattice kΛ, k≥2, δ=(k−1)λ_1(Λ). Indeed <q,v>≤||v||² for q∈2V and v∈Λ. For a shortest nonzero v, v/2∈V by Cauchy–Schwarz against every lattice vector. Thus equality is attained in the closed-cell separation by kv and q=v. This supplies a literal extension from the plane to any Euclidean lattice, not a proof of the optimal arbitrary coloring of higher dimensional space.

## 2. Two triangles, cube projection, and the root/weight split

Let m=d+1, E the sum-zero hyperplane in R^m, π orthogonal projection onto E. Put A_d=Z^m∩E and A_d*=π(Z^m). The projected cube π([-1/2,1/2]^m) is exactly Vor(A_d): it is given by max x_i−min x_i≤1 (choose a scalar shift to fit into the original cube), which is necessary from the shortest roots e_i−e_j. It is sufficient for every v∈A_d: if sum positive coordinates of v is R, then <x,v>≤R(max x_i−min x_i)≤R≤||v||²/2. The generators π(e_i) have pairwise angle cosine −1/d. In d=2 they make the 60°/120° rhombus, equivalently two equilateral triangles; the projected three-cube is a hexagon. At d=3 the projected four-cube is a rhombic dodecahedron; each facet is a projected two-face of the cube. Its two generator angles have cosine ±1/3, not ±1/2, and the diagonal ratio is √2. This quantifies precisely what changes under the dimensional lift of the same marked two-generator seam.

The dual Voronoi cell Vor(A_d*) is the permutohedron with vertices permutations of
    ((m−1)/(2m), (m−3)/(2m), ..., −(m−1)/(2m)).
For a nonempty proper subset S of {1,...,m}, its defining inequality is Σ_{i∈S}x_i≤|S|(m−|S|)/(2m), the Voronoi inequality of π(1_S). These inequalities suffice: after subtracting the minimum integer coordinate of any representative z∈Z^m, z is a sum of nested nonempty proper subset indicators; their projected pairwise inner products are nonnegative. Thus summing their individual bounds implies the bound for π(z) itself. The displayed inequalities describe the permutohedron by majorization, since its sorted prefix/suffix sums are exactly their right-hand sides. In d=2 root and dual lattices are similar, giving hexagonal Voronoi / triangular Delaunay cells; in d=3 the root gives FCC with rhombic dodecahedron and the dual gives BCC with truncated octahedron. The weight permutohedron has 2^m−2 facets (one for each nontrivial subset; its facet is the product of the two smaller permutohedra). For m=4, eight hexagons and six squares; the root cell has twelve rhombi.

This also makes the earlier *tournament score polyhedron* literal: the convex hull of all centered permuted transitive scores, divided by m, is precisely Vor(A_(m−1)*). By contrast the centered root-lattice chart is A_(m−1). The archived [actual score shells and polyhedra, S15 §D](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c) identifies the cube, octahedron and truncated octahedron at four sites; the root/weight duality says which cell is structural rather than a numerical resemblance. This also extends our [first Weyl shell result](https://github.com/eliottcassidy2000/each-problem/commit/bff1b7d65dc80a775ff71ae0302fca310aa5e011) without identifying the score lattice with the entire orientation space.

## 3. Exact fixed-Voronoi sublattice census

A sublattice is admissible for this diameter/separation method iff it contains no nonzero center v with dist(v,2V)<D. For positive-width interval require dist>D instead. Every potentially forbidden v satisfies ||v||≤2D by the triangle inequality. Thus a finite marked center bank gives an exhaustive **index** test. Enumerate every integer column Hermite normal form of each index in increasing order relative to a fixed lattice basis. Membership is exact triangular back substitution. No optimization over general colorings or cell shapes is claimed.

The five literal models give:

| cell | lattice | D² | min index for δ≥D (number of HNFs) | min index for δ>D (number of HNFs) | positive δ² |
|---|---|---:|---:|---:|---:|
| square | Z² | 2 | 8 (3) | 9 (5) | 4 |
| hexagon / triangular dual | A₂ | 8/3 | 7 (2) | 7 (2) | 14/3 |
| cube | Z³ | 3 | 26 (8) | 27 (109) | 4 |
| rhombic dodecahedron | FCC D₃ | 4 | 20 (6) | 21 (48) | 14/3 |
| truncated octahedron | doubled BCC | 5 | 15 (6) | 20 (16) | 11/2 |

All minimal nonpositive-width spatial solutions have δ=D exactly; the lexicographic tie gate is genuinely needed at their endpoints. In contrast the Eisenstein index-seven hexagon has a positive-width interval already at its minimum index, ratio √7/2 exactly as Proposition 3.1. For the three positive spatial banks their ratios are respectively 2/√3, √(7/6), √(11/10). This is an exact comparison of these particular lattice schemes, not a claim that any listed number is the optimal chromatic number of R³.

For reproducibility the cube has 2V inequalities |x_i|≤1. The FCC even-sum integer lattice has V given by |x_i±x_j|≤1; necessity comes from its roots; sufficiency follows by repeatedly subtracting 2 signed units along any lattice coordinate with absolute value≥2 (its dot contribution≤2 while its squared norm/2 decreases by at least2), until a root or zero remains. Its radius is 1: for sorted coordinate absolute values a≥b≥c, a+b≤1; if a≤1/2 all squares sum≤3/4; else a²+2(1−a)²≤1. Doubled BCC consists of integer triples all the same parity; V is |x_i|≤1, Σ|x_i|≤3/2. Even lattice vectors satisfy the Voronoi inequality by the three axis bounds, and odd vectors decompose into a signed (1,1,1) plus sign-aligned even offsets, giving the inequality from the sum bound plus axes. Its maximum squared radius is 5/4 at (1,1/2,0). The square and hexagonal radii follow from the cube and projected three-cube.

For each finite v, the exact nearest point on 2V is obtained by enumerating independent active facet normals A, in sets of size at most d, computing λ=(AAᵀ)⁻¹(Av−b), q=v−Aᵀλ, and testing λ≥0 and all inequalities. The normal-cone optimality condition ensures at least one such active set gives the projection (conic Carathéodory within the normal space). All arithmetic rational. The code uses ambient integer ||v||≤5 for all five models; this includes all possible forbidden vectors and, by ||v||−D, all vectors capable of improving the reported positive separation witnesses.

## 4. Fermat and curvature: exact connection, exact limit

For regular triangular/spherical links with p-sided faces and q faces at every vertex, the spherical/Euclidean/hyperbolic sign is the sign of 4−(p−2)(q−2). Flat gives exactly (3,6),(4,4),(6,3). Positive curvature gives factor products 1,2,3, hence five Platonic pairs (3,3),(3,4),(4,3),(3,5),(5,3). These face and link polygons are constructible: 3 and 5 are Fermat primes and 4,6 satisfy Gauss–Wantzel. But constructibility does not cause curvature (4,5) is already negative curvature with both polygons constructible, while 7 is not constructible). This distinguishes the Fermat-prime register from the geometric one. The cubical/rhombic/ truncated Voronoi cells above tile three-dimensional space and are not being identified with the five Platonic boundaries.

Other archive lenses: [S15 tetrahedral duality and P7 torus](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c) keeps the actual face pattern; [curvature and duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) treats girth, degree and curvature separately; [paired-face geometric reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/f0165afaa0114f2c520a67bb83a9732707b8ddc7) is the marked analogue of our exact center bank, rather than an untested equivalence. Next read §5 (pp.14–18), actual compactness/smoothing mechanism; continue all sections including Appendix A, distinguishing source reading from replay.

## Exact replay

```python
from fractions import Fraction as F
from itertools import combinations, product
from math import isqrt

def dot(a,b): return sum(x*y for x,y in zip(a,b))
def inv(M):
 n=len(M); a=[list(map(F,r))+[F(i==j) for j in range(n)] for i,r in enumerate(M)]
 for j in range(n):
  k=next((i for i in range(j,n) if a[i][j]),None)
  if k is None:return None
  a[j],a[k]=a[k],a[j];d=a[j][j];a[j]=[x/d for x in a[j]]
  for i in range(n):
   if i!=j:
    d=a[i][j];a[i]=[x-d*y for x,y in zip(a[i],a[j])]
 return [r[n:] for r in a]
def mv(M,x):return [dot(r,x) for r in M]
def dist(v,ineq,projs):
 if all(dot(a,v)<=b for a,b in ineq):return F(0)
 for A,b,G in projs:
  lam=mv(G,[dot(a,v)-c for a,c in zip(A,b)])
  if min(lam)<0:continue
  q=[F(v[i])-sum(w*a[i] for w,a in zip(lam,A)) for i in range(3)]
  if all(dot(a,q)<=c for a,c in ineq):return sum((x-y)**2 for x,y in zip(v,q))
 raise ValueError(v)
def hnfs(n,d):
 for a in range(1,n+1):
  if n%a:continue
  if d==2:
   for b in range(a):yield [[a,b],[0,n//a]]
  else:
   for c in range(1,n//a+1):
    if n%(a*c):continue
    for b,u,v in product(range(a),range(a),range(c)):
     yield [[a,b,u],[0,c,v],[0,0,n//(a*c)]]
def has(M,v):
 v=list(v)
 for i in reversed(range(len(v))):
  if v[i]%M[i][i]:return False
  t=v[i]//M[i][i]
  for j in range(i):v[j]-=M[j][i]*t
 return True
axes=lambda d,b:[(tuple(s if i==j else 0 for i in range(3)),b) for j in range(d) for s in(-1,1)]
pairs=lambda d,b,op:[(tuple(s if i==j else t if i==k else 0 for i in range(3)),b) for j,k in combinations(range(d),2) for s,t in product((-1,1),repeat=2) if op(s,t)]
pts=[v for v in product(range(-5,6),repeat=3) if 0<dot(v,v)<=25]
FBI=inv([[1,1,0],[1,0,1],[0,1,1]])
BBI=inv([[2,0,1],[0,2,1],[0,0,1]])
models=[
 ('square',2,F(2),axes(2,1),lambda v:v[:2] if v[2]==0 else None),
 ('A2',2,F(8,3),pairs(3,2,lambda s,t:s==-t),lambda v:v[:2] if sum(v)==0 else None),
 ('cube',3,F(3),axes(3,1),lambda v:v),
 ('FCC',3,F(4),pairs(3,2,lambda s,t:True),lambda v:mv(FBI,v)),
 ('BCC doubled',3,F(5),axes(3,2)+[(s,3) for s in product((-1,1),repeat=3)],lambda v:mv(BBI,v))]
for name,d,D2,ineq,decode in models:
 projs=[]
 for k in range(1,d+1):
  for ids in combinations(range(len(ineq)),k):
   A=[ineq[i][0] for i in ids];b=[ineq[i][1] for i in ids];G=inv([[dot(a,c) for c in A] for a in A])
   if G is not None:projs.append((A,b,G))
 vals=[]
 for v in pts:
  x=decode(v)
  if x is None or any(F(z).denominator!=1 for z in x):continue
  vals.append((tuple(map(int,x)),dist(v,ineq,projs)))
 for positive in (False,True):
  bad=[x for x,z in vals if z<D2 or (positive and z==D2)]
  checked=0
  for n in range(1,65):
   good=[]
   for M in hnfs(n,d):
    checked+=1
    if all(not has(M,x) for x in bad):good.append(M)
   if good:
    delta={min(z for x,z in vals if has(M,x)) for M in good}
    assert all(float(D2)**.5+float(a)**.5<5 for a in delta)
    print(name,positive,'bad',len(bad),'index',n,'hnfs',len(good),'delta2',delta,'trials',checked,'first',good[0]);break

```
