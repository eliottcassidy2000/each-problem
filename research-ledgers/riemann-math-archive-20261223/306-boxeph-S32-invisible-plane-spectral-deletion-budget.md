# Transfer 306/5047 — invisible skew-plane deletion deck and linear marked-probe cost

Source [boxeph S32](https://github.com/eliottcassidy2000/math/commit/5cfc913a8d76f843e2384bc1e43960138fb892fa), manifest index 3870; [THM-896](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-896-kendall-wei-perron-atlas.md) resolves n=7 and conjectures n−1 at all orders. Transfers 304/305 give its exact n=8 failure and depth4 completion at n=7. The new result is much stronger than one collision: **2^k pairwise nonisomorphic strongly connected tournaments at n=8k+2 have identical labeled full score towers, full spectrum, and every labeled one-vertex-deleted spectrum.** Even a two-vertex deletion query can read at most one hidden bit; k named queries are necessary and sufficient in this explicit family. No claim about the full isomorphism deletion deck, full 1-WL ambiguity, or unrestricted tournament reconstruction.

The other S32 target, the negative residue-six limiting sign, was subsequently closed by the archived [THM-910](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-910-projective-pair-ray-completion-residue-six.md): 32/343<.097 using projective pair-ray certificates on 2,801 directions. No need to reproduce that success as new. The finite-t wall remainder and sharp 16/343 target remain separate.

## 1. Resolvent sign loss on a two-dimensional hidden plane

As in transfer 304, A+Aᵀ=J−I. Let K=span(A^j1:j≥0), W=K^⊥. Both are reducing. In defect2, A|W=−I/2+T, T skew-symmetric (T²=−ω²I_W), and the nontrivial cospectral mate B agrees on K and replaces T by −T. Put h=z+1/2, and extend T by 0 on K. The resolvents split exactly:

R_A(z)=C(z)+D(z), R_B(z)=C(z)−D(z),
C(z)=R_{A|K}(z) on K, plus h P_W/(h²+ω²),
D(z)=T/(h²+ω²).

D is skew, so all diagonal resolvent entries are unchanged. Cramer's rule gives χ_{A\i}(z)=χ_A(z)R_A(z)_{ii} and similarly B. Therefore **every named single-vertex-deleted characteristic polynomial agrees**, not merely the multiset. This holds for any physical hidden-plane sign flip, even when H differs. More strongly every single-site variable diagonal perturbation has the same characteristic polynomial (matrix determinant lemma); assigning two sites can expose a product of hidden and visible skew entries.

For a pair {i,j}, Jacobi's complementary-minor identity gives

χ_{B\{i,j}}−χ_{A\{i,j}}
 = 2χ_A(z) D_ij(z)(C_ji(z)−C_ij(z)).

Derivation: the diagonal entries agree, and in the two-by-two determinant the mixed product of the skew term and the opposing off-diagonal visible entries reverses sign. Thus a pair card differs **iff both** D_ij is nonzero and C_ji−C_ij is a nonzero rational function. In particular unflipped arcs cannot distinguish by the double deletion; even a flipped arc may fail if its visible skew part vanishes. For general deleted set I, χ_{A\I} = χ_A det R_A[I,I], so any set whose restriction of D is zero is blind. These identities initially hold away from eigenvalues, hence as rational identities with the polynomial factors restored. They refer to principal adjacency deletions, not path homology.

## 2. Six eight-site pairs: exact named spectral deletion census

Reuse the six n=8 mask pairs and unique row-tower matchings from 304. Each pair has 15 changed arcs. Enumerate every deletion of sizes 1,2,3,4 (8+28+56+70=162 per pair) and compare exact integer characteristic polynomials. Counts of differing named cards:

| pair A-mask/B-mask | size1 | size2 | size3 | size4 |
|---|---:|---:|---:|---:|
|17965208 / 84459684|0|14|30|32|
|10617617 / 50905537|0|14|30|32|
|17371684 / 25481506|0|14|32|30|
|17896460 / 25514385|0|11|28|28|
|17118242 / 25522322|0|14|32|30|
|17641889 / 17928458|0|11|28|28|

Every distinguishing pair is one of the 15 flipped arcs as predicted; one or four flipped arcs are not sufficient. On first founder A/C with B relabelled p=(0,1,2,3,5,4,7,6), deleting (0,3) produces x⁶−5x³−6x²−4x−1 vs x⁶−6x³−7x²−4x−1 (triangle counts 5 vs6). Deleting (2,3) preserves triangle counts but changes x² coefficient; deleting (4,5) changes an arc but leaves the card charpoly exactly unchanged. This is an explicit first marked spectral repair, not a general reconstruction theorem. The exact code below reproduces all 972 named cards and the switch matrix.

## 3. Independently hidden planes make exponential ambiguity

Let A_0,A_1 be the first matched eight-founder pair. It has identical named full tower and spectrum; scores min2,max5, and a two-dimensional reducing complement W supported on seven sites (one isolated in the changed-edge graph). For each bit tuple ε∈{0,1}^k place A_{ε_i} on module i of size 8, and direct all arcs from module i to j for i<j. Add two singleton vertices x,y with all modules→x→y→all modules. Denote tournament T_ε of order N=8k+2. It is strong (cyclic three-part quotient), and the degrees distinguish the modules: vertices in module i have outdegree in [3+8(k−i),6+8(k−i)], x has 1, y has 8k. Any isomorphism must preserve each module, and A_0,A_1 are not isomorphic, so all 2^k choices are pairwise nonisomorphic.

The embedded local planes W_i are mutually orthogonal reducing subspaces of T_ε, because all outside arcs are uniform to the whole module and every vector of W_i sums to zero. The complement K_* is common, contains the all-ones vector, and the matrices agree there. On W_i, the only distinction is ±T_i for the original two-plane oscillator. Therefore all T_ε have identical labeled full score towers and full spectra, and their resolvents have the form

R_ε(z)=C(z)+Σ_i (−1)^{ε_i} D_i(z),

where C is independent of ε and each D_i is skew supported on the i-th eight-site principal block. Diagonal resolvent entries agree, so even the **entire labeled one-deleted spectrum bank** is identical. More generally a deletion set selecting at most one site per module, or only D_i-zero pairs within each module, gives the same spectrum for all ε. If a set contains multiple sites of some modules, the observation can depend only on the bits of those modules (and only where a nonzero restriction actually occurs). This proves the claimed blind family even for large simultaneous deletions across many different modules, not merely singletons.

## 4. Exact local observation cost, even adaptively

Observation model A: the observer knows both eight-founder matrices and the construction, and receives full tower, spectrum, and all single-deleted spectra free. A paid query requests the characteristic polynomial after deleting any two named vertices. If the pair crosses modules or touches the two singleton sites it is blind by the preceding restriction. Otherwise it depends only on the bit of one module. Hence after r adaptive queries, at most r distinct bits can be learned: under uniform independent bits mutual information≤r log2, and a deterministic exact decoder needs at least k queries. The bound is sharp: in each module delete the local pair (0,3), which changes the triangle count of that module's remaining six vertices by one. Every triangle using ≥2 modules/singleton parts is determined by their sizes and uniform cross orientations: a 2+1 triangle is transitive, and a 1+1+1 triangle is determined by the quotient. All other modules have the same full triangle count. Thus the x^(N−5) coefficient of this double-deleted card alone recovers the chosen bit (card order N−2, triangle term x^(N−5)). Exactly k paid queries suffice. No reliance on statistical separation or computational hardness.

Observation model B: a query marks a vertex i and returns the labeled rooted powers A^j e_i, j≥0 (both incoming and outgoing allowed). A bit in another module never affects this query: e_i has zero projection onto its W_j, and orthogonal reduction prevents any new projection at later powers. One query can therefore reveal at most the bit of its own module. If the marked site lies on a flipped arc, the first column already determines the module bit. Exactly k named probes again suffice/are necessary; allowing dense probe vectors spanning several modules would change the resource model. This isolates a **linear resource lower bound** for physical named probes despite a fixed zero-mark spectral ambiguity at a single eight-site founder. It is not a lower bound on arbitrary algorithms given the graph itself.

Direct small replay checks all single deletions and within/cross double-deletion probes for k=1,2,3; proof establishes every k without numerical spectral comparison. For each k we tested all single deletion spectra of the extreme all-zero/all-one boards; sufficiency is exact from triangle counts even for intermediate bits. This family has no global 1-WL equivalence claim (304's original pairs split by a refinement of tower colors).

## 5. Cross-archive and peer connections

- [S82 Cayley U-spectrum blindness](https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9) proves a spectral reparametrization cannot regain the hidden flip-rank. Here even the entire diagonal resolvent and one-site characteristic perturbations cannot regain a local orientation; a mixed principal minor can. Could a Cayley **marked** resolvent have the same two-probe boundary?
- [S27 relative deletion seesaw](https://github.com/eliottcassidy2000/math/commit/af0ddc66c6dfd239fa605d289f9c30ff73c5ba73) has a relative homology missing piece; pointwise deletion vanishing does not automatically survive joint removal. Here complementary-minor identity makes the analogous distinction exact, without transferring homology assumptions. Could the deleted-pair inclusion map see the skew-plane sign even when both one-card Betti readouts match?
- [S47 structured sampling miss](https://github.com/eliottcassidy2000/math/commit/7d4090fd34fea63984b2076d573029270c9c2eed) shows random sampling misses structured tight families. Here the ambiguity family is exponential, yet every singleton card is provably blind. Sampling more of the same view cannot replace the missing marked mode.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): object = skew-plane sign bits; kernel = reducing invisible planes, quotient = full tower+spectrum; recovery = a localized two-site card or named root, with exact cost. [Numerology](https://github.com/eliottcassidy2000/numerology): 8k+2 sites and 2^k choices arise from eight-founder modules plus two return sites, not a coincidence with Bott periodicity. [Translations](https://github.com/eliottcassidy2000/translations): exact decision equivalence between recovering a k-bit string and reconstructing this **promised** tournament family with physical queries, not a general isomorphism complexity reduction.
- Peer [finite-precision Hamilton information threshold](https://github.com/eliottcassidy2000/each-problem/commit/248754b9b681c4013d38d912d74b462be0f4f5dc) and [two-spine information limit](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3) compare different statistical observers. Our family makes named observation capacity exact at one bit per localized query, and shows that even unlimited precision on scalar spectral data can be worthless. The [renewable four-site +2 stock](https://github.com/eliottcassidy2000/each-problem/commit/afff2e5c21ff8f419eb573b53332cd553900b343) uses the same plane gauge, but module composition need not preserve the exact H gap. Open: characterize which named multi-vertex deleted cards recover all bits from fewer global queries when the allowed deletion budget grows.

## Exact replay (Python+SymPy)
```python
from itertools import combinations
import sympy as sp
pairs=[(17965208,84459684,(0,1,2,3,5,4,7,6)),(10617617,50905537,(1,0,3,2,5,4,6,7)),(17371684,25481506,(0,2,3,1,6,5,4,7)),(17896460,25514385,(0,1,3,2,4,6,5,7)),(17118242,25522322,(0,2,1,3,5,6,4,7)),(17641889,17928458,(0,2,3,1,6,5,4,7))]
def board(m,n=8):
 A=sp.zeros(n);k=0
 for i in range(n):
  for j in range(i+1,n):A[i,j]=(m>>k)&1;A[j,i]=1-A[i,j];k+=1
 return A
def K(A):
 v=sp.ones(A.rows,1);cols=[]
 for _ in range(A.rows):cols.append(v);v=A*v
 return sp.Matrix.hstack(*cols)
for a,b,p in pairs:
 A=board(a);B=board(b).extract(p,p);X=K(A);assert K(B)==X
 cmp=[]
 for k in range(1,5):
  bad=[]
  for I in combinations(range(8),k):
   J=[i for i in range(8) if i not in I]
   if A.extract(J,J).charpoly().all_coeffs()!=B.extract(J,J).charpoly().all_coeffs():bad.append(I)
  cmp.append(len(bad))
  if k==2:print(a,'two deletion difference',bad,'flips',sum(A[i,j]!=B[i,j] for i,j in bad),'of 15')
 print('deletion counts',cmp)
a,b,p=pairs[0];A=board(a);B=board(b).extract(p,p)
for I in [(0,3),(0,4),(2,3),(4,5)]:
 J=[i for i in range(8) if i not in I]
 print(I,A.extract(J,J).charpoly().as_expr(),B.extract(J,J).charpoly().as_expr(), 'triangles',sp.trace(A.extract(J,J)**3)//3,sp.trace(B.extract(J,J)**3)//3)
# product families exact direct small
def family(bits):
 k=len(bits);n=8*k+2;C=sp.zeros(n)
 for i,e in enumerate(bits):
  C[8*i:8*i+8,8*i:8*i+8]=B if e else A
 for i in range(8*k):
  C[i,8*k]=1;C[8*k+1,i]=1
  for j in range(i+1,8*k):
   if i//8!=j//8:C[i,j]=1
 C[8*k,8*k+1]=1
 assert C+C.T==sp.ones(n)-sp.eye(n)
 return C
for k in (1,2,3):
 F=family([0]*k);G=family([1]*k)
 assert F.charpoly().all_coeffs()==G.charpoly().all_coeffs()
 for i in range(F.rows):
  J=[x for x in range(F.rows) if x!=i]
  assert F.extract(J,J).charpoly().all_coeffs()==G.extract(J,J).charpoly().all_coeffs()
 for i in range(k):
  J=[x for x in range(F.rows) if x not in (8*i,8*i+3)]
  assert sp.trace(F.extract(J,J)**3)!=sp.trace(G.extract(J,J)**3)
 for i in range(k):
  for j in range(i+1,k):
   J=[x for x in range(F.rows) if x not in (8*i,8*j)]
   assert F.extract(J,J).charpoly().all_coeffs()==G.extract(J,J).charpoly().all_coeffs()
 print('product',k,'checked all single deletions and within/cross probes')

```
