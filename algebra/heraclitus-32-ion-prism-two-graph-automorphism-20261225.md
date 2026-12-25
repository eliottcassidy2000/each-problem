# The anomalous 32-ion signed channels are a prism two-graph, with exact symmetry group

2026-12-25. Direct extension of [Cauchy's 31-channel signed spectrum census](https://github.com/eliottcassidy2000/each-problem/commit/3098ec1193debba3fc8d9883b6372eed3bbbfdf3) using the exact [two-term rectangle convention](https://github.com/eliottcassidy2000/each-problem/commit/d308f0839a42579b81ba997869ed2bf0f4230949). This refines the anomalous channels 17..23 from a spectral collision to a literal signed-graph class and gives its full active-lift automorphism group.

## 1. Pair matrix compression

For each delta=17..23 the active unsigned support graph is the cocktail-party graph with seven antipodal pairs of nonadjacent supports. Order the two supports in each pair by their smaller basis index. Write R=[[1,−1],[−1,1]]. Our independent rectangle replay finds that EVERY offdiagonal 2×2 block of the signed adjacency B is ±R, and each diagonal block is zero. Hence
    B=Q⊗R,
where Q is a symmetric signing of K7. This is a literal tensor factor, not merely eigenvalue matching. Its rank is 7 and its spectrum is twice the spectrum of Q together with seven zeros.

In every one of the seven channels the triangle sign function of Q singles out a UNIQUE vertex: it belongs to nine negative triangles, whereas each of the other six belongs to seven. Switch that distinguished vertex to all-positive incident edges. The negative-edge graph on the other six vertices is exactly the triangular prism (two disjoint triangles joined by an independent matching). Consequently all seven signings are switching-isomorphic.

The seven antipodal pairs, written by their smaller basis labels, are as follows; the starred pair is the distinguished vertex. In each line the first three and last three nonstar pairs are the two triangular faces of the prism, and the remaining negative edges join them by a perfect matching.
|delta|pairs|
|---:|---|
|17|23,45,67,*89*,10/11,12/13,14/15|
|18|13,46,57,*8/10*,9/11,12/14,13/15|
|19|12,47,56,*8/11*,9/10,12/15,13/14|
|20|15,26,37,*8/12*,9/13,10/14,11/15|
|21|14,27,36,*8/13*,9/12,10/15,11/14|
|22|17,24,35,*8/14*,9/15,10/12,11/13|
|23|16,25,34,*8/15*,9/14,10/13,11/12|

Here e.g. 23 denotes the pair of support labels 2 and 3, not integer twenty-three.

The prism adjacency P has spectrum 3,1,0,0,−2,−2 (Cartesian product C3 □ K2). Thus in the gauge at the root, Q has lower block J−I−2P, upper row all ones. On the span of the root and the constant six-vector the matrix [[0,6],[1,−1]] has eigenvalues 2 and −3. On the orthogonal complement the eigenvalues are −1−2λ, λ∈{1,0,0,−2,−2}. So Q's spectrum is −3²,−1²,2,3², deriving the integral anomalous channel spectrum structurally.

## 2. Switching symmetry and literal signed-axis graph

The group of permutations preserving the triangle signs of Q fixes its distinguished vertex (nine negative triangles vs seven), and in the root gauge is exactly Aut(triangular prism), of order 12, namely S3×C2. Indeed the only two triangles of the prism are preserved or exchanged; once mapping one triangular face is chosen, its matching forces the other. Conversely every such permutation preserves all signs in this gauge. The signing's switching symmetry group is precisely this triangle-sign group: for a complete graph, normalize all signs at the root, and triangle signs uniquely determine every remaining edge sign.

The full 28-site active signed-axis graph is the independent twofold blow-up of the 14-site ordinary signed double cover of Q. To see it, label a base antipodal pair's two supports by a bit b. Label each signed axis by sign ε. The R block says the edge sign depends on (−1)^b ε; for each effective sheet sign there are two vertices, with identical neighbor sets. Between groups the edges are exactly complete joins of the corresponding effective sheet classes dictated by Q. This explains why the lift can have triangles despite opposite entries in each 2×2 block: effective sign is the conserved register.

In this 14-site quotient the unique zero-common-neighbor partner of a vertex is its opposite sheet at the same Q label. For different Q labels, both triangle signs occur among their five possible third labels: for an edge incident to the root this follows from prism degree 3; for other edges, use the root and a prism vertex adjacent to exactly one endpoint (the triangular prism has neither adjacent true twins nor nonadjacent false twins when excluding the endpoints). Thus both sheet comparisons have ≥1 common neighbor. Hence the opposite-sheet pairing is intrinsically recoverable and there are no false twins within the 14-site quotient (distinct different labels share at most five neighbors; opposite sheets share none). Its automorphisms preserve that partition. Each triangle-preserving base permutation lifts in exactly two ways differing by the global sheet exchange (connected complete base). In the distinguished-root gauge, choose the lift fixing one specified root sheet; this is a subgroup, giving a direct product C2×Aut(prism), order 24. In the full blow-up the fibers of size two are exactly the false-twin classes, so its automorphism group is

    (C2)^14 ⋊ (C2 × S3 × C2),     order 24·2^14 = 393216.

For the delta=24 channel the base signing is all-negative up to gauge; its active lift is also the independent twofold blow-up of the bipartite double cover of K7, namely K7,7 minus a matching. The latter has automorphism group 2·7!: each automorphism either preserves the two connected bipartition shores and simultaneously permutes their named matching pairs, or interchanges shores. Distinct vertices there are not false twins. Thus the full active graph automorphism group has order 2·7!·2^14; the ratio to the anomalous active graph is exactly 420. This is a structural symmetry contrast between identical unsigned support geometries, not an identification with an arithmetic occurrence of 420. The original isolated signed axes are excluded in both orders as stated.

## Replay of the structural finite check
```python
from itertools import combinations
def sg(D,i,j):
    if D==1:return 1
    h=D//2;c=lambda x: 1 if x==0 else -1
    if i<h and j<h:return sg(h,i,j)
    if i<h:return sg(h,j-h,i)
    if j<h:return c(j)*sg(h,i-h,j)
    return -c(j-h)*sg(h,j-h,i-h)
for delta in range(17,24):
    X=[(i,i^delta) for i in range(1,32) if i<i^delta]
    def b(u,v):
        i,j=u;k,l=v
        if i==k:return 0
        if sg(32,i,k)*sg(32,j,l)*sg(32,i,l)*sg(32,j,k)!=1:return 0
        return -sg(32,i,k)*sg(32,j,l)
    X=[u for u in X if any(b(u,v) for v in X)]
    pairs=[(u,v) for u,v in combinations(X,2) if b(u,v)==0]
    assert len(pairs)==7 and len({u for z in pairs for u in z})==14
    Q=[[b(u,w) for w,z in pairs] for u,v in pairs]
    for i,(u,v) in enumerate(pairs):
      for j,(w,z) in enumerate(pairs):
        if i!=j:assert b(v,z)==Q[i][j]==-b(u,z)==-b(v,w)
    tri=lambda i,j,k:Q[i][j]*Q[j][k]*Q[k][i]
    neg=[sum(tri(v,i,j)==-1 for i,j in combinations([u for u in range(7) if u!=v],2)) for v in range(7)]
    assert sorted(neg)==[7]*6+[9]
    rt=neg.index(9); V=[i for i in range(7) if i!=rt]
    E={frozenset((i,j)) for i,j in combinations(V,2) if tri(rt,i,j)==-1}
    assert all(sum(i in e for e in E)==3 for i in V)
    faces=[set(t) for t in combinations(V,3) if all(frozenset(e) in E for e in combinations(t,2))]
    assert len(faces)==2 and faces[0].isdisjoint(faces[1])
```

Historical connections: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) retains two charts instead of one scalar; [paired coordinate torsion cut](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) distinguishes a sign carrier from a residue count; [Petersen pairing clock](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) motivates named pair contacts. This is a finite calculation for the specified Cayley–Dickson convention, not a proof of generalized zero-divisor or division-algebra classification.
