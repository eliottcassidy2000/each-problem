# S208: exact native order-four spanning-tree gluing law

Source: [archived two-cube core and six-square geometry, S208](https://github.com/eliottcassidy2000/math/commit/b9bd2b4a8b42385b9f44d924238f038fa67abc6c). This is the labelled path-complement metagraph, not the arc-flip graph or unlabelled class graph. I independently rebuilt its adjacency from Hamilton paths.

## Finite exact theorem

Let A be the 48 low/high edges of the two subdivided cubes and B the 24 high/high edges forming six disjoint 4-cycles. The 24 leaf edges are forced. With A weight 1 and B weight x the weighted spanning-tree enumerator is

\[
Z(x)=2^{27}3^3 x(1+x)^6(1+2x)^2(1+3x)^9.
\]

For a weighted random tree, the **number** of B-edges is therefore distributed as

\[
1+\operatorname{Bin}(6,x/(1+x))+\operatorname{Bin}(2,2x/(1+2x))+\operatorname{Bin}(9,3x/(1+3x)),
\]

with independent binomial terms, for x>0. This is a distributional factorization, not a partition of the physical edges into independent banks. The uniform tree has 547187354725515264 possibilities, mean B count 145/12 and variance 523/144. By symmetry its single-edge inclusion probabilities are 145/288 on B and 323/576 on A (forced leaves 1). Equivalently these are the effective resistances in the unit network.

## Exact certificate

Each mask in 0..63 represents the six arcs in lexicographic pair order, bit1 pointing from the smaller label to the larger. For each permutation that is a directed Hamilton path, complement the three nonpath bits. The core consists of the masks of degree greater than one. This gives 40 vertices, 48 A and 24 B edges, and B consists of six 4-cycles. A spanning tree cannot use all four edges of any square, so degree Z <=18. Use the weighted Laplacian cofactor on the sorted core, deleting its last vertex. Evaluate at 0..18, then compare to the factorized expression. At 0 both sides vanish because two A-components are disconnected. For positive evaluation points the cofactor is positive definite and fraction-free elimination uses nonzero pivots. Below is a complete integer replay (no dependencies).

```python
from itertools import permutations, combinations
pairs=list(combinations(range(4),2))
G=[set() for _ in range(64)]
for t in range(64):
    for p in permutations(range(4)):
        keep=0
        for a,b in zip(p,p[1:]):
            k=pairs.index(tuple(sorted((a,b))))
            if bool(t>>k&1)!=(a<b): break
            keep |= 1<<k
        else:
            G[t].add(t^(63^keep))
C=[v for v in range(64) if len(G[v])>1]
E=[(a,b,int(len(G[a])==len(G[b]))) for a in C
   for b in G[a] if b in C and a<b]
assert len(C)==40 and len(E)==72 and sum(t for a,b,t in E)==24
B={a:{b for b in G[a] if len(G[a])==len(G[b])==5} for a in C if len(G[a])==5}
unseen=set(B)
while unseen:
    q=[min(unseen)]
    for a in q:
        assert len(B[a])==2
        for b in B[a]:
            if b not in q:q.append(b)
    assert len(q)==4
    unseen.difference_update(q)
def cofactor(x):
    n=len(C)-1
    M=[[0]*n for _ in range(n)]
    for a,b,t in E:
        i,j=C.index(a),C.index(b)
        w=x if t else 1
        if i<n:M[i][i]+=w
        if j<n:M[j][j]+=w
        if i<n and j<n:M[i][j]-=w;M[j][i]-=w
    d=1
    for k in range(n-1):
        p=M[k][k]
        assert p
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=M[i][j]*p-M[i][k]*M[k][j]
                assert v%d==0
                M[i][j]=v//d
        d=p
    return M[-1][-1]
for x in range(1,20):
    assert cofactor(x)==2**27*3**3*x*(1+x)**6*(1+2*x)**2*(1+3*x)**9
```

I executed a separate JS BigInt cofactor interpolation at all 20 points 0..19; interpolation yielded the displayed polynomial with an extra-point equality. The proof only needs 19 distinct evaluations. The leading coefficient is 285315214344192. Lower coefficient 2^27*3^3 counts one B-edge trees: choose one of 24 cross-cube edges and independent trees in the two subdivided cubes, each having 12288 trees (cube tree count384 multiplied by 2^5). This is an independent gluing check.

## Structural dictionary and next question

- Prior nine-clock/Petersen seam law: a constant plus independent binomial counts now occurs for the actual K4 native tournament metagraph, with 1 mandatory global connection rather than five. Do not identify the underlying graphs.
- Prior octahedral contraction of six squares into six ports loses all individual B-edges. The order-18 degree cap is precisely three available uses per square; the count law recovers more than the contracted port graph.
- Prior binary dyadic balance / marked convex rank bank (S204): one discrete scalar projection factors although microscopic coordinates remain correlated. Here a weighted Laplacian gives the scalar factorization; the individual edge process is not independent.
- Hadamard S123's sharp additive gluing-defect result suggests preserving both physical registers before taking a scalar quotient. The uniform spanning-tree count gives exact prices for each number of B-crossings; it does not calculate optimal stretch or congestion, nor imply the S123 defect formula.

Next: multivariate B-square weights and named-port correlation, testing whether this factorization survives deleting a square or imposing one marked edge. No Chan–Pak spectrum or global embedding claim.
