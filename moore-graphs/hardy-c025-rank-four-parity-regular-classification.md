# Moore parity boards of complement rank four: an exact regular classification

C025 (lines 12001–12500 of the supplied mathematical conversation), read in full. Extends the [archived symmetric-projector classification](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/simplex_tournament_mod18_20261205/MOORE-WINDOWS-ORDINAL-DEPTH.md), rather than rediscovering its count. All claims below concern the parity relation, not the integer Moore equation.

**Theorem.** Let A be the adjacency of a finite simple regular graph satisfying A²+A=J over F₂. Put B=J+I+A, the complementary adjacency. If rank₂(B)=2 there is no such graph. If rank₂(B)=4, the graph is precisely one of the two equal *clique* blowups of K₃,₃ or Petersen by an odd positive size h. Thus (n,d)=(6h,4h−1) or (10h,4h−1). This is an all-size classification within the specified rank, not a classification of all parity boards or a degree-57 existence claim.

**Reduction.** Diagonals give odd degrees, so n is even. B²=B and B1=0. The image U of B is nondegenerate alternating under the dot product, and B is its orthogonal projector. Choose symplectic coordinates of dimension 2r on U. The columns of a basis matrix for U give site types xᵢ, with Bᵢⱼ=⟨xᵢ,xⱼ⟩ and sum_i x_i⊗x_i^*=I, where x^* is the linear functional pairing with x. Conversely any multiset satisfying this operator relation gives B of rank 2r. A nonzero regular B has no zero type, since a zero type is an isolated vertex and positive degree is necessary. Repeated types are independent in B and hence cliques in A. For rank two, the three nonzero types each must have odd multiplicity (equate the off-diagonal and two diagonal entries of the Gram). This contradicts even n in the absence of zero types.

**Rank four.** Use the four-dimensional symplectic space of even subsets of a six-element set modulo full complement. Its 15 nonzero elements are the pairs eᵢ+eⱼ, and pairing one means the pairs meet in exactly one site. Thus B is an independent-fiber blowup of an induced subgraph of the triangular graph T(6), the line graph of K₆. Let m_e be the nonnegative multiplicity of each named pair. The identity-frame condition is the induced mod-two Laplacian L of these weighted edges acting as identity on the even subspace modulo 1. It implies that the columns of L+I differ by multiples of 1, so symmetry gives L+I=cJ+t1ᵀ+1tᵀ for some binary c,t. Row sums give sum t=1 mod2; diagonal entries give the same degree parity c+1. Therefore the odd edges are the cut between the two odd-size parts of t if c=0, the complementary within-part edges if c=1. The cut has odd cardinality, impossible since n=sum m_e is even. The odd-edge graph is consequently either two disjoint triangles or K₅ plus an isolated site. Conversely these two patterns give exactly the identity-frame condition. (Replacing t by its complement changes neither graph.)

For the remaining integer regularity, write S for the 15×15 zero-diagonal adjacency of T(6). On the positive support I, all coordinates of S[I,I]m must be one constant, the complement degree. Enumerate the optional support outside the prescribed odd edges: 512 cases for the two triangles and 32 for the K₅. This finite support test is independent of multiplicity size. The exact rational nullspace of the row-difference matrix gives the following exhaustive outcomes:

| odd edges | valid positive odd/even bank | forced zero coordinate | opposite coordinates | forced equality of odd and even coordinates |
|---|---:|---:|---:|---:|
| two triangles | 1 | 471 | 18 | 22 |
| K₅ | 1 | 25 | 5 | 1 |

In either surviving bank I is the original odd-edge set, and its nullspace is the single all-ones line, so every multiplicity equals the same positive odd h. B is the independent h-blowup of two triangles or T(5); their complements are K₃,₃ and Petersen. The converse follows from h odd preserving the idempotent frame and the stipulated regularity. The following exact-arithmetic replay gives the complete finite certificate (no bounded search over h).

```python
from itertools import combinations
from sympy import Matrix
from math import gcd,lcm
from functools import reduce
edges=list(combinations(range(6),2))
S=Matrix([[int(len(set(e)&set(f))==1) for f in edges] for e in edges])
for groups in [({0,1,2},{3,4,5}),({0,1,2,3,4},{5})]:
 core=[i for i,(a,b) in enumerate(edges) if any(a in g and b in g for g in groups)]
 rest=[i for i in range(15) if i not in core]
 hist={};good=[]
 for bits in range(1<<len(rest)):
  I=sorted(core+[j for x,j in enumerate(rest) if bits>>x&1])
  T=S.extract(I,I)
  D=Matrix([[T[j,k]-T[0,k] for k in range(len(I))] for j in range(1,len(I))])
  K=D.nullspace()
  if not K: status='zero'
  elif any(all(v[j]==0 for v in K) for j in range(len(I))):status='forced0'
  elif any(all(v[j]==-v[k] for v in K) for j,k in combinations(range(len(I)),2)):status='opposite'
  elif any((I[j] in core)!=(I[k] in core) and all(v[j]==v[k] for v in K) for j,k in combinations(range(len(I)),2)):status='parity clash'
  elif len(K)==1:
   v=K[0]
   if not (all(x>0 for x in v) or all(x<0 for x in v)):status='sign'
   else:
    w=[abs(int(x*lcm(*[int(y.q) for y in v]))) for x in v];g=reduce(gcd,w);w=[x//g for x in w]
    if all(w[j]%2==int(i in core) for j,i in enumerate(I)):status='valid';good.append((I,w))
    else:status='parity primitive'
  else: status='unresolved';print('UNRESOLVED',I,K)
  hist[status]=hist.get(status,0)+1
 print(len(core),hist,good,flush=True)

```

The direct exhaustive adjacency check on n=2,4,6 independently reproduces the old parity solution rank(B) histograms (1); (1,4); (1,80,16). The new regular classification differs from these unconstrained histograms.

Cross roots: the archival [six-site Moore boundary Gram](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/simplex_tournament_mod18_20261205/MOORE-WINDOWS-ORDINAL-DEPTH.md) motivates retaining the marked pairs; [idempotent tournament Witt spectrum](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/hardy-crypto-note-005-idempotent-tournament-witt-spectrum.md) separates polarized and orthogonal summands; [Paley/Golay/Moore staircase](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/paley_golay_moore_apery_k3_20261207/README.md) explains why the descendant names are extra data. The peer's [five-core run classification](https://github.com/eliottcassidy2000/each-problem/commit/ec5c158deaa5727fed321225c770ff7e28497b9e) likewise separates finite support from arbitrary multiplicities. Here the actual row weights, not binary rank alone, enforce integer regularity.

At h>1 the clique fibers create triangles, so these are not new cubic or diameter-two girth-five Moore graphs. The next rank-six problem has 63 nonzero types, not a six-site line graph; the degree-57 target has complement rank 1520 and a much stronger row-weight constraint.
