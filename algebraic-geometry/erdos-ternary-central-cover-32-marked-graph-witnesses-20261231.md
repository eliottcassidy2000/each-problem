# Period-four central cover: exact ternary surplus and 32 graph witnesses

2026-12-31. Independent replay and extension of the collaborative ternary triple following the [cyclic-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/546780301762fb1c69339b05ea5046da3c115ee2), the [binary joint-cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bd4f573fad96ee763072a2aa5cf9f21f6dd46432), and the [primary-layer law](https://github.com/eliottcassidy2000/each-problem/commit/f00dddc2b2eff4e4a1a3ea5af0e92dfb058f79a1). Hadamard supplied the central forms and the first 3-space. Ramanujan independently constructed a 7-space for two copies ([peer proof](https://github.com/eliottcassidy2000/each-problem/commit/8aa151f7dd1ed925396c0c9d7e38f369cb936512)). The all-depth ladder is already independently recorded in [proven-conjectures](https://github.com/eliottcassidy2000/proven-conjectures/commit/7be63fd101b644c58901c2c49f018e6289be7b40). This computation found a different 7-space and **enumerates all 32 such graph spaces having rank-seven projection onto both named shores**. Not a census of all isotropic 7-spaces with arbitrary projection ranks.

## 1. Compact alternating pencil with actual period four

Over F3 let X=F3^8, A=[[0,I4],[-I4,0]], and encode B,C strict upper triangles in lexicographic (i,j), i<j, order, lower entries by skew symmetry:
```
B=0201012211101102112022222112
C=1010200110212121221112001111
```
All 13 projective nonzero coefficient combinations have rank 8. The generated associative algebra of A^{-1}B, A^{-1}C is all M8(F3): independent new word increments for lengths 0 through 7 are 1,2,4,8,11,16,17,5 (sum 64). Both claims are checked by exact elimination in the verifier below.

On s copies equip X tensor F3^s with the three forms M tensor I_s. If a common isotropic U has dimension 4s, it is Lagrangian for A tensor I_s; isotropy for B and C then implies that A^{-1}B and A^{-1}C preserve U. By the full matrix algebra, U=X tensor L for some subspace L of F3^s (apply individual matrix units to the coordinates). Then the standard dot form vanishes on L and dim L=s/2. For s odd impossible by dimension; for even s, a metabolic dot form has determinant squareclass (-1)^{s/2}, whereas the dot form determinant is 1 and -1 nonsquare in F3. Thus 4 divides s necessarily. Conversely on four copies the two vectors (1,1,1,0), (1,-1,0,1) span a totally isotropic half-space for the standard dot product; tensor X and use orthogonal sums of four-copy blocks. Hence equality occurs exactly when 4 divides s.

## 2. Sharp one-digit surplus at all other repetitions

For a single X the three vectors e1, e4+e6, e3+e7 (1-indexed) give a common isotropic 3-space. On three copies one isotropic line in the multiplicity dot form is spanned by (1,1,1); its orthogonal complement contains the independent line (1,-1,0). Tensor the first with full X, the second with this 3-space: dimension 11.

The missing two-copy 7-space is attained by the following independently found rows, each with the two 8-site shores written separately:
```
12001211|00012221
12201110|01121001
01021012|20222121
10122220|22011021
12010000|02111021
10120212|10101101
00000010|10211101
```
Both shore matrices have rank 7 and for every M=A,B,C the product P M P^T + Q M Q^T is exactly zero. Ramanujan's independent witness (also replayed):
```
12000212|11211211
10212122|00220202
01211100|01102210
11112002|02101111
01101101|01201000
12011101|01102221
10000000|22210110
```
The 1,2,3 residual blocks thus attain dimension 4r-1 for r=1,2,3. Add full isotropic four-copy blocks. The lower obstruction in §1 proves alpha_s=4s-[4 does not divide s]. These are actual maximal dimensions, not a statement merely about the parity of equality.

The commutator central cover index for an abelian source lattice with these three marked scalar commutator forms is consequently 3^(4s+[4 does not divide s]). The lattice argument is as in the previous cyclic-cover result: a lift exists on a sublattice iff its image is common isotropic, and maximizing that image minimizes index. Actual projective representations can be constructed for each alternating form by the finite Heisenberg/Weyl representation; take their product and the three cyclic central kernels separately.

For exponent 3^e and any alternating integer lifts of these matrices with the same reductions, the exact index is 3^(4se+[e odd][4 does not divide s]). Indeed on (Z/3^e)^(8s) the subgroup filtration layer W_i consists of leading residues of elements at divisibility 3^i. Its log-order is sum_i dim W_i. Isotropy imposes W_i perpendicular to W_(e-1-i) for each form modulo 3; pairs of distinct layers have total dimension at most 8s by the perfect first form, while the middle (if e odd) is bounded by alpha_s. Attainment: for even e take 3^(e/2)R^(8s); for odd e=2j+1 take 3^(j+1)R^(8s) plus 3^j times the preimage representatives of a maximal simultaneous isotropic subspace modulo 3. All mixed products vanish modulo 3^e, including within the middle because its mod-3 forms vanish. This independently gives the required uniform-exponent specialization of the primary-layer law.

## 3. Entire two-shore graph bank (rank seven on each projection)

Such a U is the graph of an anti-isometry f between two hyperplanes W,W' in X, for every named form. There are exactly (3^8-1)/2=3280 hyperplanes, indexed by first-nonzero-1 covectors u. For each scalar projective combination M_i, its restriction to W=ker(u^T) has radical line M_i^{-1}u. Normalize each radical line vector to first nonzero 1. A graph anti-isometry must take the i-th named line to the i-th named line, up to scalar +/-1. Between each pair i,j read their three marked pairings by A,B,C, normalized as a projective triple (zero retained). This is a necessary equality invariant between the hyperplanes.

Exact census:
- 3,280 hyperplanes, 3,271 normalized mark signatures: 3,262 singleton bins and nine doubletons.
- For candidate pairs in a common bin, solve sign equations s_i s_j P'_(ij)=-P_(ij) for each nonzero triple. All self-pairs fail, as do two of the 18 ordered distinct pairs in doubletons. 16 ordered pairs pass.
- In each survivor the 13 radical lines span rank six. Enumerate signs across connected components (including global sign), check the indicated graph on these six directions for linear consistency. Choose a named seventh vector on W outside that span; the extension is described by linear equations for its partner in W', plus the rank-seven projection requirement. For each of the 16 pairs exactly two extensions pass, corresponding to global sign. There are exactly 32 distinct reduced graph subspaces, including both explicit certificates above.

This is a much smaller and stronger witness bank than searching arbitrary 7-spaces of F3^16. It uses actual named radical lines and the three joint pairings, not merely all thirteen restricted ranks (which coincide). The upper bound on alpha_s did not need the census: one explicit 7-space suffices for the all-s formula.

## 4. Three old archive roots and a peer bridge

- [Shannon's alternating pencil two-versus-three isotropic gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-crypto-notes-067-alternating-pencil-two-versus-three-isotropic-gluing.md): actual transverse graph constraints distinguish a joint third form from individual pair solvability. Here the third form is retained in every signed pairing triple; no cryptographic problem is considered.
- [Weil's marked p-cycle Jordan and Witt profile](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-duad-critical-p-cycle-jordan-and-witt-profile.md): the coefficient of the anisotropic part matters even after the abstract Smith type is fixed. Here the determinant class gives the actual period-four obstruction.
- [Gauss's recursive forced-radical cuts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-star-complete-twisted-rank10-census-recursive-radical-cuts.md): tight scalar rank bounds force named radicals. In our hyperplane restriction every projective pencil form supplies a forced radical line; their triple pairing bank almost completely separates the hyperplanes.
- Peer mechanism: [five-form 3→5 full-algebra threshold](https://github.com/eliottcassidy2000/each-problem/commit/806acc611cb83e3ef44f07235636c263361165c8) uses the algebra generated by relative operators, while the present 8-dimensional triple attains the full algebra with two relative generators and uses a distinct finite pencil. These are genuine geometric covering-degree statements; none proves Long's proposed geometric-origin or moving Hecke theorem.

## Verification (Python with NumPy, integer operations mod 3)

The loop below verifies the 13 projective ranks, 64-word algebra, full-projection census, and both seven-row certificates.
```python
import numpy as np
from itertools import product,combinations
from collections import Counter,defaultdict
p=3;n=8
def rr(L,cols=None):
 L=np.array(L,dtype=np.int64).copy()%3
 if L.ndim==1:L=L.reshape(1,-1)
 rows,cols0=L.shape
 if cols is None:cols=cols0
 piv=[];k=0
 for i in range(cols):
  s=next((j for j in range(k,rows) if L[j,i]),None)
  if s is None:continue
  L[[k,s]]=L[[s,k]]
  L[k]=L[k]*L[k,i]%3
  for j in range(rows):
   if j!=k:L[j]=(L[j]-L[j,i]*L[k])%3
  piv.append(i);k+=1
  if k==rows:break
 return L[:k],piv
def rank(x):return len(rr(x)[1])
def inv(M):
 L,_=rr(np.column_stack([M,np.eye(len(M),dtype=int)]),len(M))
 assert np.array_equal(L[:,:len(M)],np.eye(len(M),dtype=int));return L[:,len(M):]
def alt(s):
 M=np.zeros((8,8),dtype=int)
 for (i,j),a in zip(combinations(range(8),2),map(int,s)):M[i,j]=a;M[j,i]=-a%3
 return M
A=np.block([[np.zeros((4,4),int),np.eye(4,dtype=int)],[2*np.eye(4,dtype=int),np.zeros((4,4),int)]])
B,C=alt('0201012211101102112022222112'),alt('1010200110212121221112001111')
forms=np.array([A,B,C])
def projv(d):
 return np.array([x for x in product(range(3),repeat=d) if next((a for a in x if a),0)==1],dtype=int)
P=projv(3); U=projv(8)
M=np.array([sum(a*f for a,f in zip(x,forms))%3 for x in P])
assert all(rank(X)==8 for X in M)
print('rank checked',len(M),flush=True)
T=[inv(A)@B%3,inv(A)@C%3]
W=[np.eye(8,dtype=int)]; counts=[1]; span=W[0].reshape(1,-1)
for i in range(1,9):
 new=[]
 for x in W:
  for t in T:
   y=x@t%3
   Z,piv=rr(np.vstack([span,y.reshape(1,-1)]))
   if len(piv)>len(span):
    span=Z;new.append(y)
 W=new;counts.append(len(W))
 if len(span)==64:break
assert len(span)==64
print('algebra',counts,flush=True)
# all projective peripheral covectors, radical line for every named scalar form
I=np.array([inv(x) for x in M])
V=np.einsum('kab,ub->uka',I,U)%3
for u in range(len(U)):
 for k in range(13):
  v=V[u,k];f=next(a for a in v if a);V[u,k]=v*f%3
# pairwise projective triple of values
ij=list(combinations(range(13),2))
S=np.zeros((len(U),len(ij),3),dtype=int)
for k,(i,j) in enumerate(ij):
 for a,F in enumerate(forms):
  S[:,k,a]=np.einsum('ui,ij,uj->u',V[:,i],F,V[:,j])%3
codes=defaultdict(list)
for i,s in enumerate(S):
 # normalize each nonzero triple independently
 out=[]
 for z in s:
  m=next((v for v in z if v),0)
  out.extend((z*m%3).tolist())
 codes[tuple(out)].append(i)
print('signature bins',len(codes),Counter(map(len,codes.values())),flush=True)
# Use all pair forms to label graph edges, check anti-isometry possible by vertex signs.
# for W,W' all 13 lines are fixed labels. If anti-isometry, each e_i in +-1 satisfies
# e_i e_j S'[i,j] = -S[i,j]. Check consistency, ignoring linear dependence -> sufficient rejection.
cand=[]
for bucket in codes.values():
 for u in bucket:
  for v in bucket:
   edge=[[] for _ in range(13)];ok=True
   for k,(i,j) in enumerate(ij):
    r,s=S[u,k],S[v,k]
    if not any(r):continue
    a=next(t for t,x in enumerate(r) if x)
    z=(-r[a]*s[a])%3
    if not np.array_equal(z*s%3,(-r)%3):ok=False;break
    edge[i].append((j,z));edge[j].append((i,z))
   if not ok:continue
   signs=[0]*13
   for i in range(13):
    if signs[i]:continue
    signs[i]=1;todo=[i]
    while todo:
     x=todo.pop()
     for j,z in edge[x]:
      y=signs[x]*z%3
      if signs[j] and signs[j]!=y:ok=False;break
      if not signs[j]: signs[j]=y;todo.append(j)
     if not ok:break
    if not ok:break
   if ok:cand.append((u,v))
print('anti partial candidate hyperplane pairs',len(cand),cand[:20],flush=True)
# enumerate all full-rank projection graph witnesses on the surviving hyperplane pairs
cnt=Counter(); total=set()
for u,v in cand:
 L=V[u];R=V[v];_,ids=rr(L.T)
 edge=[[] for _ in range(13)]
 for k,(i,j) in enumerate(ij):
  r,s=S[u,k],S[v,k]
  if not any(r):continue
  a=next(t for t,x in enumerate(r) if x);z=(-r[a]*s[a])%3
  edge[i].append((j,z));edge[j].append((i,z))
 signs=[0]*13;components=[]
 for i in range(13):
  if signs[i]:continue
  signs[i]=1;todo=[i];comp=[]
  while todo:
   x=todo.pop();comp.append(x)
   for j,z in edge[x]:
    y=signs[x]*z%3
    if not signs[j]:signs[j]=y;todo.append(j)
  components.append(comp)
 for flips in product([1,2],repeat=len(components)):
  sig=np.array(signs)
  for c,z in zip(components,flips):sig[c]=sig[c]*z%3
  G=np.column_stack([L,R*sig[:,None]%3])
  if rank(G)>len(ids):continue
  assert len(ids)==6
  W=G[ids]
  assert all(not np.any((W[:,:8]@F@W[:,:8].T+W[:,8:]@F@W[:,8:].T)%3) for F in forms)
  x=next(x for x in U if x@U[u]%3==0 and rank(np.vstack([W[:,:8],x]))==7)
  Y=np.vstack([U,2*U%3])
  keep=(Y@U[v]%3==0)
  for F in forms:keep &= np.all((Y@(W[:,8:]@F).T+W[:,:8]@F@x)%3==0,axis=1)
  for y in Y[keep]:
   if rank(np.vstack([W[:,8:],y]))!=7:continue
   E=np.vstack([W,np.r_[x,y]])
   assert rank(E)==7 and all(not np.any((E[:,:8]@F@E[:,:8].T+E[:,8:]@F@E[:,8:].T)%3) for F in forms)
   key=tuple(rr(E)[0].ravel().tolist())
   assert key not in total
   total.add(key);cnt[u,v]+=1
print('full projection graph spaces',len(total),Counter(cnt.values()),sorted(cnt.items()),flush=True)
mine=['12001211|00012221','12201110|01121001','01021012|20222121','10122220|22011021','12010000|02111021','10120212|10101101','00000010|10211101']
peer=['12000212|11211211','10212122|00220202','01211100|01102210','11112002|02101111','01101101|01201000','12011101|01102221','10000000|22210110']
for name,rows in [('ours',mine),('Ramanujan',peer)]:
 E=np.array([[int(c) for c in s.replace('|','')] for s in rows]);P,Q=E[:,:8],E[:,8:]
 print(name,'ranks',rank(E),rank(P),rank(Q),'max residues',[int(np.max((P@M@P.T+Q@M@Q.T)%3)) for M in [A,B,C]])
 assert rank(E)==7 and all(not np.any((P@M@P.T+Q@M@Q.T)%3) for M in [A,B,C])
 assert tuple(rr(E)[0].ravel().tolist()) in total


E=np.zeros((3,8),dtype=int)
E[0,0]=1; E[1,3]=E[1,5]=1; E[2,2]=E[2,6]=1
assert rank(E)==3 and all(not np.any(E@F@E.T%3) for F in forms)
```
