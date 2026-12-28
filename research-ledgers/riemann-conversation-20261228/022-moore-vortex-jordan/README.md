# Rooted Moore vortex: modular Jordan splitting and the noninvolutive four-seam rank

Conversation passage 63, lines 34426–35176, byte range [824543,840530), SHA256 8c88b14802e26dfc948443238d32ce71a4fae47bfd9dabfb466fedfbf8b8fb9d. Entire passage examined. Pure mathematical focus: the Petersen modular shear is a literal operator on a marked two-dimensional space. How much of that nilpotent transport is forced at degree 57, and where must it come from the non-scalar permutation data? No existence or nonexistence of the degree-57 Moore graph is asserted.

## 1. Exact split for every rooted Moore graph

Let a diameter-two Moore graph have degree d=q^2+q+1, order d^2+1, adjacency A, nontrivial eigenvalues q and -q-1. Root at o, label its neighbors i, and let B_i be the d-1 vertices at distance two through i. By the unique common-neighbor property B_i is independent, and B_i to B_j is a perfect matching P_ij for i!=j. This is the actual [archived permutation cover](https://github.com/eliottcassidy2000/math/commit/fff0c62271a8615b906eccbffd6b219712d6bcb7).

Over any field where d-1 is invertible, split the vertex-coordinate space as Q direct sum Z:

- Q has all vectors constant separately on each B_i, with arbitrary coordinates on the root and its neighbors. Dimension 2d+1.
- Z is zero on root and neighbors and has zero sum on every B_i. Dimension d(d-2).

The two spaces are orthogonal and A-invariant, since each matching preserves sums and the cross-star incidence only reads branch sums. In coordinates (u,a,b) (root, neighbor values, branch values), A on Q is exactly
```
A_Q(u,a,b) = (sum(a), u*1+(d-1)b, a+(J_d-I)b).
```
On Z the operator B is the block permutation matrix, zero diagonal and off-diagonal P_ij restricted to the branch sum-zero spaces. On Z the global all-ones matrix vanishes, so B^2+B=(d-1)I.

Over characteristic zero Q contains degree eigenvalue d once, and q,-q-1 each d times: over the branch sum-zero subspace each 2-by-2 block has those roots, and the remaining 3-by-3 quotient has one of each (by direct determinant). For degree57 the multiplicities on all nonconstant coordinates are 1729 and 1520; on Z they are 1672 and 1463.

## 2. Degree 57: forced Jordan blocks independent of unknown matchings

Work conditionally at d=57, q=7. Both 3 and 5 are coprime to d-1=56. Put R_p=rank(B-qI mod p). The nilpotent square of this residual operator vanishes because (x-q)(x+q+1) reduces to (x-q)^2. Moreover R_p<=1463: reduce the integer matrix B-qI on the integral branch sum-zero lattice, where its rational rank equals the -8 eigenspace dimension. (The sum-zero lattice has a free difference basis; reduction at these primes gives precisely Z.)

**Characteristic 3.** Here d=0, q=1, and d^2+1=1. The full constant line splits from the vertex sum-zero space W. On W the identity (A-I)^2=0 holds. On Q the equations for the eigenvalue 1 are
```
sum(a)-u=0, u*1-a-b=0, a+(J_d+I)b=0.
```
Equivalently b is arbitrary, a=-b-sum(b)*1, u=-sum(b). Thus ker(A_Q-I) has dimension d. The constant line contributes eigenvalue 0 for A and is not in this kernel. The remaining 2d dimensions of Q are exactly d size-two Jordan blocks at eigenvalue 1. Consequently on W there are 57+R_3 size-two blocks and 3249-2(57+R_3) size-one blocks.

**Characteristic 5.** Here d=2=q mod 5 and d is a unit. Decompose the two d-vectors in Q into their constant lines and their sum-zero parts. On the sum-zero pairs, A is [[0,d-1],[1,-1]], giving d-1=56 size-two Jordan blocks at eigenvalue 2. On the remaining 3-dimensional part the operator N=A-2I has N^2=J, N^3=0; J has rank 1 there (e.g. the root vector maps to the nonzero all-one vector). Therefore this part is one size-three block. On the full space: exactly one size-three block, 56+R_5 size-two blocks and 3250-3-2(56+R_5) size-one blocks.

Thus the order-three shear and a genuine length-three nilpotent block at the other bad prime are different forced marked pieces. The unmarked spectrum alone does not determine the residual R_3,R_5.

## 3. A four-branch physical rank certificate

Write L=d-1 (the sheet count). Pick four distinct branch labels i,j,k,l. The restriction of B-qI to the two row branches i,j and two column branches k,l is a 2-by-2 matrix of permutation maps on sum-zero L-vectors. Eliminate its upper-left permutation. After invertible permutation multiplications the residual is I-H, where H is the return permutation of the named four-cycle of branches. H is fixed-point-free, since a fixed sheet would make a 4-cycle in the Moore graph.

If H has c(H) cycles, ker(I-H) on all L-vectors has dimension c(H) in every characteristic. Since p does not divide L and H fixes the constant line, restriction to sum-zero vectors leaves the rank unchanged. Hence the exact rank of the four-branch submatrix is
```
(L-1)+(L-c(H)) = 2L-1-c(H).
```
In particular at L=56 every such submatrix has rank at least 83. If H is not an involution then c(H)<=27, giving rank >=84. This is a physical certificate, not a count of hypothetical cycles.

### Many four-seams must be noninvolutive

Fix opposite branch labels i,j and consider the d-2=L-1 two-edge transports T_k from i to j through distinct k not in {i,j}. For k!=l, T_l^{-1}T_k is a derangement by girth five. Build a graph on these L-1 named transports by joining two exactly when their quotient is an involution.

**Clique bound:** every clique has size <=2^v2(L). To see it, choose a transport T_0 in the clique and normalize all by T_0^{-1}. All normalized permutations are involutions (including identity), and pairwise products are involutions; therefore they commute. They generate an elementary abelian 2-group acting on the L sheets. At each sheet, the images under the normalized clique members are distinct (pairwise quotients are derangements). Thus every group orbit has cardinality a power of two at least the clique size. The smallest orbit size divides the total L, since all orbit sizes are powers of two. This proves the bound.

At L=56, v2(L)=3 and the quotient-involution graph on 55 transports has clique number <=8. By Turan's theorem the complement has at least 162 edges (7 parts of size 7 and one of size 6). Therefore for **every** opposite branch pair at least 162 named four-cycle returns have rank >=84. Counting each undirected four-cycle twice, once per opposite pair, gives at least 129276 such four-cycles at degree57. No assumption of commuting holonomy for the full graph was made.

It follows at both p=3 and p=5 that 84<=R_p<=1463. Thus at least 141 size-two blocks are forced on W at 3, and at least 140 size-two blocks plus the one size-three block at 5 (full rank A-2I at least 142). This improves the lower bound from the root quotient alone and exhibits a uniform floor carrying actual mixed four-seam information. The upper end is not proved attainable. These are necessary conditions for a hypothetical graph, not a new existence obstruction.

At L=6 the same clique argument gives clique number <=2 on five transports: at least four noninvolutive returns per opposite pair, even though the archived base-triangle returns are all fixed-point-free involutions. The latter statement concerns a different loop length, so there is no contradiction. The exact independent replay below gives for Petersen at p=3 full rank(A-I)=5, partition Q rank4/Z rank1 (four size-two blocks on W). For Hoffman–Singleton at p=5 it gives full rank(A-2I)=21, Q rank8/Z rank13 (19 size-two blocks with one size-three block). All 60 choices of root checked; this does not assert those ranks for any other graph.

## 4. Three archive lenses and peer

- [Mass-50 residual permutation-cut rounding](https://github.com/eliottcassidy2000/abstract-structures/commit/e9c1547d073a0c736ac02f01dba31db254c51c5b): its integral grid supplied information beyond a real Gram matrix. Here a determinant/rank retains named permutation cycle data, beyond rational eigenvalues.
- [1653 conditional contact pairs vs Rule30 elapsed budget](https://github.com/eliottcassidy2000/numerology/commit/0322c00963bf529621c1653d555bf81ab4b830c5): both rank certificates and that contact count are local combinatorial signatures; a weight-58 word has 1653 named pairs, but no implication from 1653 to the present 129276 seam floor is claimed.
- [Prescribed Moore root-pair vacancy switches](https://github.com/eliottcassidy2000/translations/commit/877910389c186d8ec9a8889e1a3e2bf5fca0bf63): cycles and named tokens matter for routing, not just sign. Here rank reads the number of holonomy cycles on the same physical sheet set.
- [Peer Moore binary projection and exact weight d+1 branch geometry](https://app.slack.com/archives/C0CR5PHT4LR/p1798470791189809): their binary minimum-codeword obligation asks for compatible local cycle covers. The present odd-characteristic projection extracts actual four-return permutation ranks, a separate constraint on the graph, without claiming the word must exist.

Next: can the sharp-transitive Latin row impose a stronger lower bound on the maximum cycle count deficit, or couple these four-seam ranks across all row pairs into a better residual Jordan rank bound? No general Moore, Chan–Pak or Fermat conjecture is resolved.

## Replay

```python
from itertools import combinations
def rank(A,p):
    A=[[x%p for x in r] for r in A]
    u=0
    for j in range(len(A[0])):
        k=next((k for k in range(u,len(A)) if A[k][j]),None)
        if k is None: continue
        A[u],A[k]=A[k],A[u]
        inv=pow(A[u][j],-1,p); A[u]=[(inv*x)%p for x in A[u]]
        for k in range(u+1,len(A)):
            if A[k][j]:
                x=A[k][j]; A[k]=[(a-x*b)%p for a,b in zip(A[k],A[u])]
        u+=1
        if u==len(A):break
    return u
def petersen():
    X=list(combinations(range(5),2))
    return [[int(not(set(a)&set(b))) for b in X] for a in X]
def hs():
    X=[(t,i,j) for t in (0,1) for i in range(5) for j in range(5)]
    def adj(x,y):
        t,i,j=x;u,k,l=y
        if t==u:return i==k and (j-l)%5 in ({1,4} if t==0 else {2,3})
        if t==1:return adj(y,x)
        return (j+i*k-l)%5==0
    return [[int(adj(a,b)) for b in X] for a in X]
def verify(A,d,p,lam,expected):
    n=len(A)
    assert n==d*d+1
    assert all(sum(row)==d for row in A)
    for i in range(n):
        for j in range(n):
            assert sum(A[i][k]*A[k][j] for k in range(n))+A[i][j]==(d-1)*(i==j)+1
    N=[[A[i][j]-lam*(i==j) for j in range(n)] for i in range(n)]
    ranks=[]
    for v in range(n):
        neigh=[i for i in range(n) if A[v][i]]
        blocks=[[j for j in range(n) if j!=v and A[i][j]] for i in neigh]
        assert len(set(sum(blocks,[])))==d*(d-1)
        # quotient map on constant-on-branches vectors; zero-sum branch basis differences
        F=[v]+neigh
        Q=[[N[i][j] for j in F]+[sum(N[i][j] for j in b) for b in blocks] for i in F+[b[0] for b in blocks]]
        Z=[j for b in blocks for j in b[:-1]]
        E=[[N[i][j]-N[i][b[-1]] for b in blocks for j in b[:-1]] for i in Z]
        q,e=rank(Q,p),rank(E,p)
        assert q+e==rank(N,p)
        ranks.append((q,e))
    assert len(set(ranks))==1
    print('degree,p,total,quotient,residual',d,p,rank(N,p),*ranks[0])
    assert ranks[0][0]==expected
verify(petersen(),3,3,1,4)
verify(hs(),7,5,2,8)
```

Output: degree3,p3,total5,Q4,Z1; degree7,p5,total21,Q8,Z13.
