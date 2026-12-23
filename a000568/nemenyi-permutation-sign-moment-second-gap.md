# Second exact gap for permutation edge-sign moments

**PROVED all-size bound with a finite exact base.** Explicit S42, pass 10, reconciled index 5039. Source: [S42 sign moments, sharp 1/3 and P3/C4 equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session42_shared_lattices_square_colors_20261023/sign-moments/THEOREM.md).

Let c(F) be the expected product of comparison signs of the edges of a fixed nonempty simple graph under a uniformly random vertex order, with arbitrary fixed reference orientations. The inherited maximum |c(F)|=1/3 occurs exactly for P3 or C4 with isolated vertices. **For every other F, |c(F)|≤1/5, with equality precisely K1,4, K2,3 or K2,4 after deleting isolated vertices.**

Proof: remove isolates. Odd edge count gives zero by order reversal; disconnected graphs with two nontrivial components have magnitude≤1/9 by independence. Stars satisfy the inherited integral formula 1/(d+1) for even d and zero for odd d. The exact finite base up to n=6 below establishes the claimed bound and equality classification.

Suppose F is connected, not a star, n≥7, and has even edge count. The first-position recurrence is

c(F)=n⁻¹ Σ_v ε_v c(F−v).

Every deletion is nonempty. If some deletion F−v has extremal 1/3 moment, it consists of one P3 or C4 and isolated vertices. Because F is connected those isolated vertices are leaves adjacent to v. There are at least two such leaves. Deleting each leaf gives an odd number of edges and hence zero moment. Moreover no other deletion can have extremal moment: deleting a leaf leaves a connected graph on ≥6 vertices; deleting a vertex of a C4 leaves its remaining P3 plus v and ≥2 leaves; deleting a P3 endpoint leaves its remaining edge plus v and ≥3 leaves, and deleting its center leaves at least the star at v with ≥3 leaves. None is P3/C4 plus isolates. Thus the recurrence gives at most (1/3+(n−3)/5)/n<1/5 using induction for the other terms.

If no deletion is extremal, induction gives at most 1/5. To attain equality all deletion moments must themselves have magnitude 1/5, hence all d_F(v) are even (odd degree would give an odd-edge deletion and moment zero). Connectedness now yields minimum degree≥2, so F−v has no isolated vertices. Induction forces every F−v to be K1,4, K2,3 or K2,4; for n≥7 only K2,4 at n=7 fits the vertex count, but its all-even degrees contradict having a neighbor of v whose degree dropped from even to odd. Hence strict inequality in every connected base-exceeding case.

## Exact finite base, reproducible via integer Walsh transform
For n≤6, list all n! vertex orders. Increment the histogram entry indexed by the inversion mask in lexicographic pair order. Apply the unnormalized binary Walsh–Hadamard transform (each butterfly replaces (a,b) with (a+b,a−b)). The resulting signed integer at graph mask E is n! c(F). Compare each nonzero graph mask after removal of isolated vertices to the complete bipartite classes using degree lists and bipartiteness. At n=3,4 only magnitude 1/3 and 0 occur. At n=5 the maximum and second magnitude counts are 45 and 15; the 15 are exactly 5 labeled K1,4 +10 labeled K2,3. At n=6 counts are 105 and 105; second =90 from the n5 classes padded one isolate +15 labeled K2,4. These account for every extremal and runner-up mask. All 2^15 n=6 masks and all lower orders were transformed exactly; n7 independent transform also confirms 420 second-level masks.

A minimal replay (Python):
```python
from itertools import combinations, permutations
from math import factorial
for n in range(2,7):
    pairs=list(combinations(range(n),2)); M=1<<len(pairs); a=[0]*M
    for p in permutations(range(n)):
        r=[0]*n
        for i,v in enumerate(p): r[v]=i
        a[sum((r[i]>r[j])<<k for k,(i,j) in enumerate(pairs))]+=1
    h=1
    while h<M:
        for j in range(0,M,2*h):
            for k in range(j,j+h):
                x,y=a[k],a[k+h]; a[k],a[k+h]=x+y,x-y
        h*=2
    for e in range(1,M):
        s=abs(a[e]); assert 3*s<=factorial(n)
        if 3*s!=factorial(n):
            assert 5*s<=factorial(n)
            if 5*s==factorial(n):
                deg=[0]*n
                for k,(i,j) in enumerate(pairs):
                    if e>>k&1: deg[i]+=1;deg[j]+=1
                d=sorted(v for v in deg if v)
                assert d in ([1,1,1,1,4],[2,2,2,3,3],[2,2,2,2,4,4])
```
The degree cases with these counts identify the named complete bipartite classes: each is directly verified by counting its labeled orbit and computing its integral conditional comparison moment (star as above; for K2,d use E[(1−2|U−V|)^d] up to sign, with density 2(1−t) for the distance). Thus no additional equality graph remains.

## Consequence
The old coupling eigenvalue |c(F)|² has next possible nontrivial value 1/25 after 1/9 whenever these sectors occur. This sharp spectral separation connects the archive's exact coupling gap8/9, signed permutation first-site recurrence and quartic Gaussian angular observer. It does not identify the coupling as the native metagraph walk. Next classify the 2/15 third level or quantify its cutoff under fixed forbidden subgraphs.
