# S295: the pinned tournament walk is not a class Markov chain

Source: [March 24 S295](https://github.com/eliottcassidy2000/math/commit/cdcc21c0b91e0fce3081fe6fe8845a5dde1486c5). Distinguish the actual random flip process, its one-step stationary compression, and the physical unpinned random tournament walk. The archived claim that H is exactly the Fiedler eigenvector and obeys exact OU dynamics fails even for the compression. Detailed balance of that compression is correct.

Let Q be the uniform random walk on the M=binom(n−1,2) free bits of the Hamilton-pinned chart, with fixed arcs i→i+1. Let C(x) be ordinary tournament class and H(x) its Hamilton path count. At stationarity the class law is π(c)=|C^{-1}(c)|/2^M, and the one-step compression R(c,d) counts directed chart edges from c to d divided by M|C^{-1}(c)|. Therefore R is reversible. It represents resampling a uniform chart representative of the current class before each flip; this is not the same as projecting successive actual chart states.

## 1. Nonlumpability for every n≥4

At n=4 take bit order 02,03,13, with a 1 reversing the increasing arc. Masks 2 and 3 have the same class (the isomorphism sends 0,1,2,3 to 1,2,3,0) and H=5. Mask 2 has one neighbor equal to the transitive mask 0, while mask 3 has no transitive neighbor. Thus neither the class nor even H partition is strongly lumpable. For n>4 take the ordered join with a transitive suffix of n−4 vertices. The two boards remain isomorphic, keep H=5, and preserve the differing one-step probability of reaching the transitive board, now 1/M versus 0: a flip outside the four-site block cannot make its induced nontransitive tournament transitive. This is a witness against the asserted class Markov law for arbitrary starting chart states, not a claim about every hidden-state initialization.

## 2. Strict gap of the reversible compression

Use the ordinary Poincaré gap (not absolute gap). Walsh characters on Q have Laplacian eigenvalues 2j/M. For a stationary class function f, the Dirichlet form and variance are identical to those of its pullback to Q. Hence gap(R)≥2/M. Equality would require a nonconstant affine function of the free signs invariant under class.

Every free bit admits some neutral flip. For endpoint distance at least 3, give the endpoints identical contacts to each outside vertex, satisfying the fixed path edges: the prescribed neighbors of the two endpoints are disjoint, so no constraint conflicts. Transposing the twin endpoints then realizes exactly the marked flip. For distance 2 embed the four-vertex chart above in a consecutive block (ordered joins before and after); 02 is neutral at mask 2→3, and 13 is neutral at 2→6, the latter by reversal and relabeling or direct check. Thus the corresponding coefficient of any invariant affine function must vanish. This eliminates every coordinate. By finite-dimensional compactness, gap(R)>2/M for every n≥4. This strictness does not give a uniform relative gap improvement.

## 3. H is not an eigenfunction of R at any n≥4

At the transitive board, reversing the arc of span d≥2 leaves the increasing path and creates exactly 2^(d−1) Hamilton paths using the reversed arc: independently assign the intermediate vertices to the increasing segment before its tail or after its head. Everything outside the interval is forced. The one-step upward drift of H at the unique transitive chart state is
D=(1/M)Σ_{d=2}^{n−1}(n−d)2^(d−1)=(2^n−2n)/M.
If H−h were a nonzero Laplacian eigenfunction of R, where h=EπH, its eigenvalue would necessarily be D/(h−1).

The uniform chart law on isomorphism classes is exactly the H-size-biased uniform labeled tournament law: pairs (tournament, directed Hamilton path) are counted by chart bits and vertex permutations. Thus h=E_uniform H²/E_uniform H≥E_uniform H=n!/2^(n−1). For n≥7 this exceeds 2^(n−1)−n+1, by the n=7 comparison and factorial growth (the latter threshold grows by less than factor 2 plus n−1, or directly n!/2^(n−1)>2^(n−1) for n≥7). Therefore the putative eigenvalue is strictly below 2/M, impossible. For n=6 exact chart mean is 29, exceeding the threshold 27, so the same contradiction applies.

For n=4,5 the exact Dirichlet quotient already differs from the putative transitive eigenvalue. Here is the complete data: N=2^M, S=ΣH, U=ΣH², W=Σ_xΣ_i(H(x)−H(x^i))².

| n | N | S | U | W | Rayleigh | transitive candidate |
|---|---:|---:|---:|---:|---:|---:|
|4|8|32|144|80|5/6|8/9|
|5|64|632|7064|5120|1280/2469|88/213|
|6|1024|29696|968256|749824|not needed|13/70|

The Rayleigh value is WN/[2M(UN−S²)]. The third row uses the chart gap 1/5. For n=3 the chart has one bit and H is an eigenfunction, a genuine small exception. For n≥4 there is no exact scalar linear regression under R, so no exact scalar OU interpretation follows from its reversibility or a near-Rayleigh ratio. This is stronger than the previously transferred unpinned physical gap result ([S243](https://github.com/eliottcassidy2000/each-problem/commit/4f2ed19c0be2119b2da8663ec073132856f0ce39)), which starts with a different measure and all physical arcs. Also compare [pinned chart CLT](https://github.com/eliottcassidy2000/each-problem/commit/616b3b60063b701faec506fcaaeef6e830f69609) and [fiber profile distinction](https://github.com/eliottcassidy2000/each-problem/commit/6bb9169f728740a957a8d153bd116794ab514757): a Gaussian marginal is not a Markov property.

## Exact finite replay (Python)

```python
from itertools import permutations
for n in (4,5,6):
    E=[(i,j) for i in range(n) for j in range(i+2,n)]
    M=len(E); N=1<<M; P=list(permutations(range(n))); h=[]
    for x in range(N):
        A=[[False]*n for _ in range(n)]
        for i in range(n-1): A[i][i+1]=True
        for k,(i,j) in enumerate(E):
            if x>>k&1: i,j=j,i
            A[i][j]=True
        h.append(sum(all(A[a][b] for a,b in zip(p,p[1:])) for p in P))
    print(n,N,sum(h),sum(v*v for v in h),
          sum((v-h[x^(1<<k)])**2 for x,v in enumerate(h) for k in range(M)))
```

The same data were independently enumerated using JavaScript over all labeled permutations. The result concerns the nonlazy pinned chart and its stationary compression, not the quotient graph with uniform simple-neighbor transitions. No mixing-time asymptotic, full Hamilton extremal theorem, Chan–Pak or Collatz proof is asserted.

Independent review: a second derivation and subset-DP replay confirmed all three all-order claims, finite means and Rayleigh values.
