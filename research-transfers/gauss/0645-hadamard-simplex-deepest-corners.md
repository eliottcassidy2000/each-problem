# Gauss transfer 645 — exact deepest corners of an inscribed Hadamard simplex

Source [Opus S71j](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) connects weighted Pascal, projective spaces and inscribed simplex/cuboid nesting. Counting unused corners does not count disjoint pieces of the complement. There is instead an exact metric theorem for every Hadamard order, not only Sylvester orders.

## Theorem
Let H be a normalized Hadamard matrix of order N≥4 with first column all +1. Delete its first column and let r_i be the N resulting simplex vertices in [-1,1]^(N-1). S=conv{r_i}.
1. On cube vertices the covering radius to the nearest simplex vertex, in Hamming distance, is N/2−1. Exactly N corners attain this: the antipodes -r_i.
2. On the *entire continuous cube*, max_x dist(x,S)=(N−2)/sqrt(N−1). Exactly the same N antipodes attain it. Their closest points are the centroids of the opposite facets. In a unit cube divide this Euclidean radius by two.
3. Thus at dimension 3 the four unused corners are all deepest, but at 7 only 8 of 120 unused corners are deepest; at 15 only 16 of 32752.

## Proof
The rows satisfy sum r_i=0, r_i·r_j=Nδ_ij−1, and sum r_i r_i^T=N I. For a cube vertex v put s_i=r_i·v. The s_i are odd, sum to zero, and have sum of squares N(N−1). Hence max s_i≥1 and the smallest Hamming distance is at most (N−2)/2. If max s_i=1, t_i=(1−s_i)/2 are nonnegative integers of sum N/2 and squared sum N²/4. Equality between squared sum and square of sum forces precisely one nonzero t_i. Therefore s_i=1−N on that index and 1 on all others. The row tight frame is injective, so v=-r_i. Conversely these vectors give exactly those inner products.

For arbitrary x in the cube its barycentric coordinates in the full simplex affine space are λ_i=(1+r_i·x)/N. They satisfy sum λ_i=1, sum(λ_i−1/N)²=||x||²/N≤(N−1)/N, λ_i≥(2−N)/N. Barycentric differences map to Euclidean distances multiplied by sqrt(N) by the row Gram formula. Put u=(1/N,...,1/N) and θ=1/(N−1). Then y=u+θ(λ−u) has all coordinates nonnegative, so represents a point of S. Consequently
dist(x,S) ≤ sqrt(N)(1−θ)||λ−u|| ≤ (N−2)/sqrt(N−1).
Equality forces ||x||²=N−1 (a cube vertex). If every λ_i>(2−N)/N, θ can be increased slightly while y remains in S, making the bound strict. Thus some r_i·x=1−N, forcing x=-r_i. There the barycentric target is exactly y_i=0 and y_j=1/(N−1) otherwise, which is the nearest point: permuting other coordinates fixes λ and preserves the simplex, and strict convexity forces all other coordinates equal; optimal i-coordinate is zero. This proves sharpness and uniqueness.

Exact Hamming replay for Sylvester N=4,8,16:
```python
for N in (4,8,16):
    rows=[[1-2*((i & j).bit_count()%2) for j in range(1,N)] for i in range(N)]
    counts={}
    for b in range(1<<(N-1)):
        v=[1 if b>>j&1 else -1 for j in range(N-1)]
        s=max(sum(x*y for x,y in zip(row,v)) for row in rows)
        d=(N-1-s)//2
        counts[d]=counts.get(d,0)+1
    assert max(counts)==N//2-1 and counts[max(counts)]==N
```
32,904 cube vertices; continuous projection checked numerically on the same corners, with the continuous statement established by proof.

## Archive connections
- [Opus S544](https://github.com/eliottcassidy2000/math/commit/f638a017445d4bea92bd1260bf00d10f65f67cf2): p-adic vineyard hierarchy records exceptional strata rather than just cardinality.
- [Klein S33](https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4): the Sylvester/Heegner hexagonal margin identities separate an elegant chosen configuration from a true extremum; here the extremum is proved by the barycentric projection.
- [Klein S375](https://github.com/eliottcassidy2000/math/commit/3bee7223b9a5b229f8588b155848f10b03ee791a): toral-to-radial charge lock motivates the squared-moment equality which isolates antipodes.
- Parmenides' [sixteen marked-board profiles](https://github.com/eliottcassidy2000/each-problem/commit/15057ac387259f88f6444b7cab66f13ddc5ad323) separate a finite bank from the density of its physical extensions. Similarly the exponentially large unused vertex bank has only N deepest entries. No Hadamard existence conjecture or Pollock theorem follows.
