# Rank-six Fano chart: all coefficients are nonzero and the entire cubic is a diagonal rescaling of one fixed Fano cubic

Scope: assume the global seven complementary Fano half-hyperplanes of [the globalization](https://github.com/eliottcassidy2000/each-problem/commit/61096f819ea556bd90704d97885590f5db7163f2) and their span has rank six. The latter is still a hypothesis. Assume their nodes are precisely the fourteen isolated ordinary nodes, and every node belongs to exactly four of those hyperplanes. This is a geometric normal form, not yet a rational point algorithm.

By the full-support relation and the incidence argument in the cited paper, use the seven marked coordinates x_i indexed by F_2^3\{0}, with sum x_i=0. The pair-line for a Fano triple L={i,j,k} is the sum-zero line supported on L. The defining cubic has the unique representation
F = sum_{T non-Fano triple} c_T ∏_{i in T} x_i.
For clarity, existence follows by subtracting (sum x_i) times a quadratic to kill the pure cubes and the x_i² x_j coefficients: evaluation at e_i−e_j on its unique Fano line gives the necessary equalities, and the Fano triple coefficient then vanishes by restricting to that line. Uniqueness follows because a squarefree cubic divisible by sum x_i must be zero (compare the pure cubes and x_i² x_j in its quadratic multiplier).

For each L, assemble a 4-by-3 matrix with rows d outside L and columns two-element subsets P of L, entry c_{P∪{d}}. The two nodes on L force all four quadratics in its outside derivatives to be proportional, so the matrix has rank ≤1.

**No zero coefficients.** A zero column P={i,j} means that e_i−e_j is singular: both inside derivatives vanish on the entire triple's coordinate plane for the squarefree normal form, and the outside derivatives there have coefficients exactly c_{P∪{d}}. This point lies in five of the named hyperplanes, contrary to the four-incidence law for every node. Thus all three columns are nonzero. A zero entry consequently forces its whole row to vanish, and zero propagates between the three non-Fano triples obtained from a fixed outside point d and pairs of a Fano line. This graph on the 28 non-Fano triples is connected (the finite replay below). A single zero would force F=0. Hence every coefficient is nonzero and all seven matrices have rank exactly one.

**Toric rigidity, including signs and roots of unity.** Let M be the integer matrix of the 42 independent rectangular minor equations, with columns the 28 non-Fano triples. There are 21 unit pivots and the residual is zero, using integer row additions and column permutations only. Thus its row lattice is primitive of rank 21. The 28-by-7 incidence matrix D has rank 7: DᵀD has diagonal 12 and off-diagonal 4 (each pair belongs to 4 non-Fano triples), so DᵀD=8I+4J. Since MD=0, the row lattice is exactly ker(Dᵀ) over the integers. It follows that over the algebraic closure the multiplicative solution torus is exactly the image c_{ijk}=a_i a_j a_k, a_i nonzero. This uses saturated relations, not just rational linear ranks: a multiplicative character on im(Dᵀ) extends to Z^7 over an algebraically closed field. Any two such a differ by multiplying all seven entries by the same cube root of unity, since for each i,j there is a two-element set P disjoint from {i,j} with both P+i and P+j non-Fano. (Out of ten possible P at most four are forbidden.) Ratios of the seven entries therefore descend under the actual Galois action on the seven coordinates; the projective tuple [a] is rational in the descended permutation representation. Choose a rational nonzero representative (linear descent of a fixed projective point), and absorb its common scalar in the cubic's overall rational scale.

Writing y_i=a_i x_i, the original fourfold is the hyperplane section of the single fixed cubic
G(y)=sum_{non-Fano T} ∏ y_i
by sum b_i y_i=0, b_i=1/a_i, with its Fano-permutation descent datum. The pair-line for L consists of points supported in L satisfying this weighted linear relation, and its two singular members satisfy sum_{i<j in L} y_i y_j=0. Thus their binary quadratic discriminants come from one seven-coordinate register, not fourteen independent choices.

This proves a rigidity theorem in the rank-six case. It neither proves rank six nor yields a rational point on an arbitrary Galois-twisted weighted section. The arithmetic problem is now a concrete seven-coordinate trace-zero cubic rather than arbitrary coefficients. The next issue is the square-class code of its seven binary discriminants.

Exact replay (Python 3, standard library):
```python
from itertools import combinations
V=list(range(1,8))
L=[t for t in combinations(V,3) if t[0]^t[1]^t[2]==0]
T=[t for t in combinations(V,3) if t not in L]
ix={t:i for i,t in enumerate(T)}
A=[]; adj=[set() for t in T]
for l in L:
    O=[d for d in V if d not in l]; P=list(combinations(l,2))
    I=[[ix[tuple(sorted((*p,d)))] for p in P] for d in O]
    for row in I:
        for i in row: adj[i].update(row)
    for i in range(1,4):
        for j in range(1,3):
            r=[0]*28
            for k,s in [(I[0][0],1),(I[i][j],1),(I[0][j],-1),(I[i][0],-1)]: r[k]+=s
            A.append(r)
seen={0}
while True:
    new=seen.union(*(adj[i] for i in seen))
    if new==seen: break
    seen=new
assert len(seen)==28
r=0
while True:
    hit=next(((i,j) for i in range(r,len(A)) for j in range(r,28) if abs(A[i][j])==1),None)
    if hit is None: break
    i,j=hit
    A[r],A[i]=A[i],A[r]
    for row in A: row[r],row[j]=row[j],row[r]
    p=A[r][r]
    for k in range(r+1,len(A)):
        a=A[k][r]*p
        A[k]=[x-a*y for x,y in zip(A[k],A[r])]
    r+=1
assert r==21 and all(x==0 for row in A[r:] for x in row)
```

Archive cross-links: [marked Fano anchor codes](https://github.com/eliottcassidy2000/math/blob/cb127265413a006dda34956c7d97425736665579/research/gilbreath_exact_47_prime_cover_and_fano_anchor_codes_20261214.md), [Fano torus vs. matching](https://github.com/eliottcassidy2000/each-problem/blob/17f43dbeb7898aa87dbf29a990426102a09621a0/tournaments/nemenyi-paley-seven-two-fano-torus-20261227.md), and [binary Witt common-frame rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3de60e0133a8a0e742e3d0a3d2b7a04920b65adb/sources/witt-finite-clock-envelope-binary-sign-block-and-deep-noncommutation.md) distinguish named row constraints, saturated relations, and semilinear descent.
