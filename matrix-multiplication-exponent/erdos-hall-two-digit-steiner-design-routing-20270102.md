# Two-digit saturated matrix-multiplication routing for every Steiner 2-design

2027-01-02. Source: Kias Henry, *Exact Asymptotic Tensor Rank, Border Rank, and Formal Arithmetic Circuit Lower Bounds for Hypergraph and Block-Design Contractions*, v2 (Jan 1, 2027), [Zenodo record 25641080](https://zenodo.org/records/25641080), supplied manuscript §7, Theorem 5 and Remark 8.1. I read the actual 16-page manuscript. Its §7 constructs the all-field saturated formal contraction for arbitrary Steiner triple systems using four base-q digits per hyperedge and notes that two digits suffice for STS(7) and STS(9). The following Hall matching argument proves that **two digits suffice for EVERY Steiner triple system and EVERY nontrivial Steiner 2-(v,r,1) design, for arbitrary uniformity r>=3**. This is an extension of the combinatorial routing theorem, not an independent proof of the Contact Tripod input or its conjectured matrix multiplication exponent.

## Theorem

Let (V,E) be a Steiner 2-(v,r,1) design with v>r>=3, and D=(v-1)/(r-1) the number of blocks through each site. For any integer q>=2, n=q^2, work over any field F. The hypergraph contraction polynomial is

```
C(X)=sum_{a:E->[n]} product_{v in V} X_v((a_e)_{e contains v}).
```

For every noncollinear triple A,B,C of active points, there exists a 0/1 specialization of all passive input tensors, plus bijective reshaping of the three active inputs, such that the resulting formal polynomial is tr(M_A M_B M_C), with square matrix dimension M=q^D=n^(D/2). It uses all n^D variables of each active input and each surviving term has coefficient 1. No field characteristic constraint.

Consequently, exactly as in source Theorem 5, formal differentiation and bilinear extraction give R_F(T_M)<=6 L_times(C) unconditionally; hence the formal circuit exponent satisfies tau_F(D)>=omega_F D/2. Under the source's explicitly unrefereed Contact Tripod hypothesis omega_F=9/4 this becomes tau_F>=9D/8>D. The latter numerical improvement is CONDITIONAL, unlike the new combinatorial specialization.

## Proof: the missing degree is smaller than one complete row

Choose noncollinear A,B,C; then their three distinct pair blocks E_AB,E_AC,E_BC intersect pairwise in exactly the named active point. The passive set W consists of all points outside their union. For X=A,B,C let L_X be the D-2 single-active blocks through X, excluding the two pair blocks through X. No L_A block contains a point on E_AB or E_AC other than A, by pair uniqueness. It contains at most one point on E_BC, again by pair uniqueness. Each of the r-2 passive points on E_BC belongs to its own distinct L_A block; conversely these are precisely the L_A blocks with one fewer W point. Thus in L_A there are exactly r-2 blocks meeting W in r-2 points, and all others meet W in r-1. The same holds for B and C.

For each pair of active points X,Y form a bipartite graph G_XY between L_X and L_Y: an edge joins distinct blocks exactly when their intersection is a point z in W. The mark z is unique, since two blocks cannot meet twice. Every z in W lies on exactly one block in each bank. Consequently the graph is simple, with every vertex degree r-2 or r-1 and total degree deficiency exactly r-2 on EACH shore, relative to degree r-1.

Hall now follows with no further design geometry. For any U subset of the left bank,

```
(r-1)|U|-(r-2) <= #edges(U,N(U)) <= (r-1)|N(U)|.
```

If |N(U)|<|U|, then r-1<=r-2, impossible. Both banks have size D-2, so G_XY has a perfect matching. Independently choose one perfect matching for each of AB, AC, BC. Standard augmenting-path search gives all three in polynomial time in the design size.

Every single-active block e at X now carries exactly TWO base-q digits, one for each other active vertex. At the unique passive point z marking the matching contact between an X block e and a Y block f, specialize X_z to require equality of the designated X-to-Y digit of e and Y-to-X digit of f. If several matching contacts occur at the same z, they involve separate designated digits; impose their conjunction. The passive tensors also pin every block disjoint from the active triple to one fixed index. No other condition is imposed; in particular the two-active pair blocks each transmit their two digits untouched.

Thus each of the D-2 single-active blocks supplies one q-wire to each of its two matched partners, while the unique direct pair block supplies two q-wires. Each of the three pairs has exactly D base-q wires; each active site's 2D digit coordinates occur exactly once in a wire. There are no free summation variables. A choice of the three pair wire words uniquely determines every block index in one surviving term, and conversely each surviving term defines just those words. This proves the formal trace identity with full input saturation, including characteristic two (there is no scalar factor arising by summing unassigned indices).

For the complexity bound, a division-free circuit for the trace gives the entire matrix product by formal differentiation with respect to the third matrix. Reverse-mode differentiation incurs at most two extra non-scalar multiplications per original multiplication gate. After setting the third matrix entries to zero, extract the (1,1) bihomogeneous component in the first and second matrices. Each multiplication gate contributes at most the two rank-one products of its linear components of bidegrees (1,0) and (0,1), while the previous bilinear contributions propagate linearly through scalar terms. This yields the factor six, without division by two. To pass to arbitrary n, embed the nearest smaller square q^2 by zero padding, then take asymptotic exponents. No claimed value of omega_F is needed for the reduction.

## Independent computational proof checks

The perfect matchings were actually constructed with exact augmenting paths for all noncollinear active triples of the following nine designs; each active digit incidence is tracked and checked for unique use. The finite checks verify the routing map, not a full arithmetic circuit execution at the enormous matrix dimensions. The proof above applies to every nontrivial Steiner 2-design.

| Design | v | r | D | noncollinear triples | matchings | active digit incidences checked |
|---|---:|---:|---:|---:|---:|---:|
| PG(2,2) |7|3|3|28|84|504|
| PG(2,3) |13|4|4|234|702|5,616|
| PG(2,5) |31|6|6|3,875|11,625|139,500|
| PG(2,7) |57|8|8|26,068|78,204|1,251,264|
| AG(2,3) |9|3|4|72|216|1,728|
| AG(2,5) |25|5|6|2,000|6,000|72,000|
| AG(2,7) |49|7|8|16,464|49,392|790,272|
| AG(2,4) |16|4|5|480|1,440|14,400|
| cyclic STS(13) |13|3|6|260|780|9,360|
| TOTAL ||||49,481|148,443|2,284,644|

The cyclic STS(13) uses modulo-13 translates of (0,1,4) and (0,2,7). Thus the source's quarter-digit local allocation can be avoided even in the indicated large STS case. The new allocation is deliberately nonlocal: matching assigns digits to one of the available physical intersections, not equal shares to every incident passive point.

Exact Python replay:
```python
from itertools import combinations, product
def projective(p):
 def norm(v):
  s=next(x for x in v if x)
  return tuple(x*pow(s,-1,p)%p for x in v)
 pts=sorted({norm(v) for v in product(range(p),repeat=3) if any(v)})
 return len(pts),[tuple(i for i,v in enumerate(pts) if sum(x*y for x,y in zip(v,w))%p==0) for w in pts]
def affine(p):
 pts=list(product(range(p),repeat=2))
 E=[tuple(i for i,(x,y) in enumerate(pts) if y==(a*x+b)%p) for a,b in product(range(p),repeat=2)]
 E += [tuple(i for i,(x,y) in enumerate(pts) if x==a) for a in range(p)]
 return len(pts),E
def affine4():
 pts=list(product(range(4),repeat=2))
 def mul(a,b):
  z=0
  while b:
   if b&1:z^=a
   a<<=1
   if a&4:a^=7
   b>>=1
  return z
 E=[tuple(i for i,(x,y) in enumerate(pts) if y==mul(a,x)^b) for a,b in product(range(4),repeat=2)]
 E += [tuple(i for i,(x,y) in enumerate(pts) if x==a) for a in range(4)]
 return 16,E
def cyclic13():
 return 13,[tuple(sorted((x+t)%13 for x in B)) for t in range(13) for B in [(0,1,4),(0,2,7)]]
def check(name,V,E):
 r=len(E[0]);D=(V-1)//(r-1);pairs={};inc=[[] for _ in range(V)]
 for k,e in enumerate(E):
  for i in e:inc[i].append(k)
  for i,j in combinations(sorted(e),2):
   assert (i,j) not in pairs;pairs[i,j]=k
 assert len(pairs)==V*(V-1)//2 and all(len(L)==D for L in inc)
 Es=list(map(set,E));triples=0;matchings=0;coords=0
 for A in combinations(range(V),3):
  direct=[pairs[a,b] for a,b in combinations(A,2)]
  if len(set(direct))!=3:continue
  W=set(range(V))-set.union(*(Es[k] for k in direct))
  L=[set(inc[i])-set(direct) for i in A]
  used=set()
  for i,j in combinations(range(3),2):
   adj={e:{f:next(iter(Es[e]&Es[f]&W)) for f in L[j] if Es[e]&Es[f]&W} for e in L[i]}
   assert sum((r-1)-len(v) for v in adj.values())==r-2
   assert all(len(v) in (r-2,r-1) for v in adj.values())
   rev={}
   def augment(e,seen):
    for f in sorted(adj[e]):
     if f in seen:continue
     seen.add(f)
     if f not in rev or augment(rev[f],seen):
      rev[f]=e;return True
    return False
   assert all(augment(e,set()) for e in sorted(L[i])) and len(rev)==D-2
   for f,e in rev.items():
    z=adj[e][f];assert z in W
    assert (i,e,j) not in used and (j,f,i) not in used
    used.add((i,e,j));used.add((j,f,i))
   matchings+=1
  assert used=={(i,e,j) for i in range(3) for e in L[i] for j in range(3) if j!=i}
  coords+=len(used)+12 # two direct base-q digits at each of 6 active incidences
  assert len(used)+12==6*D
  triples+=1
 print(name,V,r,D,triples,matchings,coords,flush=True)
 return triples,matchings,coords
total=[0,0,0]
for p in (2,3,5,7):
 v,e=projective(p);a=check('PG(2,%d)'%p,v,e);total=[x+y for x,y in zip(total,a)]
for p in (3,5,7):
 v,e=affine(p);a=check('AG(2,%d)'%p,v,e);total=[x+y for x,y in zip(total,a)]
for name,fn in [('AG(2,4)',affine4),('cyclic STS13',cyclic13)]:
 v,e=fn();a=check(name,v,e);total=[x+y for x,y in zip(total,a)]
print('TOTAL',total)
```

## Three genuinely separate historical lenses

* [Oriented Steiner triple systems and tournament scheduling](https://github.com/eliottcassidy2000/math/commit/22b937bb4f0492e66021b4c1ae7b35362ecf780d) keeps one occurrence of every unordered pair. The present theorem ignores orientation and uses precisely that unique-pair incidence axiom, not any extremal Hamilton path assertion. In particular the archived STS(9) Hamilton extremality claim fails; the saturated contraction result does not rely on it.
* [The Ramsey saturated-port ledger](https://github.com/eliottcassidy2000/math/commit/418329f059cf1e4a323deed670c4aaebf90780e3) distinguishes globally saturated counts from the deficits obstructing further propagation. Here the exact total deficiency r-2 is strictly smaller than the r-1 deficit required for Hall failure.
* [Conditional degree-57 Moore equality residue](https://github.com/eliottcassidy2000/math/commit/452edcb8b8973279fa3db3c5dbc16b3c986f6f8e) produces a 2-(343,7,1) Steiner design with D=57, conditional on existence of the Moore graph and its marked equality face. The present theorem implies that its formal contraction contains saturated matrix multiplication of dimension q^57 with inputs n=q^2, and tau>=57 omega_F/2 (conditional numerical value >=513/8). This is an actual typed implication on the hypothetical residue, not a construction of a degree-57 graph.

The source paper's §§3–6 distinguish unconditional upper/shadow arguments and conditional Contact Tripod improvements. The hidden dependency is preserved: the all-field combinatorial reduction above does not use the claimed omega=9/4. It also does not close the separate Fano asymptotic rank gap in Open Problem 8.2, or the r>=4 upper-bound question in Open Problem 8.3. A next sharp question is whether an analogous deficit-vs-Hall argument survives multiplicity lambda>1 by keeping actual pair copies instead of collapsing the shadow.
