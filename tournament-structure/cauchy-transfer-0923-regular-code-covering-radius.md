# Transfer 923: the actual regular tournament code has exact covering radius

Historical source [S18c, tournaments as codes](https://github.com/eliottcassidy2000/math/commit/99227c6250f3a5356bbbe836021fd49f5ae6845e) calls regular tournaments the zero-syndrome perfect code. Their true arc-edit geometry is rather different: integer score constraints give a capacitated flow fiber, not a binary linear code.

## Theorem
For odd n=2m+1>=3, let C be the set of labeled regular tournaments in the arc-bit cube of dimension binom(n,2). Its minimum Hamming distance is 3 and its covering radius is exactly
```
rho = m(m+1)/2 = (n²−1)/8.
```
A tournament is at this radius iff it has an ordered partition into at most three consecutive blocks B_0,B_1,B_2, all between-block arcs directed from higher block to lower, with |B_1|=m or m+1 and |B_0|+|B_2| the complementary size. One outer block may be empty. Equivalently its ordered SCC list has a contiguous union of components of size m or m+1. Internal block orientations are completely free. In particular only n=3 gives a perfect one-error-correcting code. At every odd n>=5 the regular code is not affine over F_2.

## Exact dual certificate for distance
For a given tournament T, d_i its outdegree and e_i=d_i−m, reversing a set of arcs F regularizes T iff out_F(i)−in_F(i)=e_i for every vertex. Minimize |F| with each arc capacity 1 and unit cost. This is an integral min-cost flow problem, since the incidence matrix is totally unimodular. A feasible integral flow always exists (a round-robin regular tournament exists); the optimum is exactly the edit distance. Its dual can be written
```
dist(T,C)=max_{pi in Z^n} [sum_i pi_i e_i
          −sum_{i->j} max(0,pi_i−pi_j−1)].
```
Integer optimal potentials follow from the integral minimum-cost-flow dual, or shortest residual-path potentials at an optimal integral flow (no negative residual cycle). Adding a constant leaves the objective unchanged.

Since 2 e_i is outdegree minus indegree, each oriented pair i->j contributes g(pi_i−pi_j), g(z)=z/2−max(0,z−1). For integer z the best choice of orientation contributes 1/2 if |z|=1, zero if |z|=0 or 2, and is strictly negative if |z|>=3. Thus the dual value is at most half the number of pairs whose potentials differ by one, at most half the product of the even/odd level populations. At odd n this is at most m(m+1)/2.

For equality the parity populations must be m,m+1; all cross-parity pairs must differ by one; no pair can differ by at least three; all distinct levels must point from larger to smaller to achieve their maximal contributions. After translating depths, there are at most three consecutive levels, and the middle level (the singleton parity among three) has size m or m+1. The two-level case is included with an empty exterior block. Conversely these consecutive levels give a dual certificate attaining the stated bound. In particular every transitive tournament attains it. This proves the radius and the exact extremizer classification without assuming Hamilton-count optimality.

## Why the binary coding analogy needs a mark
Two distinct tournaments with the same **named** scores have their reversed arcs balanced at every vertex, hence contain a directed cycle and differ in at least three arcs. Every regular tournament has a directed triangle, whose reversal preserves all scores, so distance 3 is sharp everywhere in C. A ball of radius one is therefore decodable, but the covering radius exceeds one at n>=5. At n=3 exactly two regular orientations give the two antipodal centers, hence perfect.

For n>=5 the number of directed triangles in a regular tournament is n(n²−1)/24, so their mean incidence per arc is (n+1)/4>1. Two directed triangles therefore share an arc. Reversing either alone gives regular boards. Their XOR relative to the original board reverses the symmetric difference (shared arc cancels), which is not balanced as a directed edge set: the two individual zero divergences subtract twice the nonzero divergence of the common arc. Thus the fiber is not affine over F_2. Its parity projection is the cycle-space code, but its integer score fiber is genuinely stricter. The odd-cycle packing polynomial is an exact partition function, not a classical linear-code weight enumerator or automatically a Tutte specialization.

## Replay
The theorem predicts the entire covering-radius extremal set, not all distance shells. An exhaustive control at n=3,5, independently scanning each board against every regular orientation, gives histograms (distance:value):
- n=3: 0:2, 1:6.
- n=5: 0:24, 1:240, 2:520, 3:240.

For each labeled board also enumerated all level assignments in {0,1,2}^n, testing the balanced middle level and all between-block orientations. All 1032 masks agree with the dual equality condition. Reproduction:
```python
from itertools import combinations, product
from collections import Counter
for n in (3,5):
    E=list(combinations(range(n),2)); m=(n-1)//2; N=1<<len(E)
    out=[]; R=[]
    for mask in range(N):
        A=[set() for _ in range(n)]
        for q,(i,j) in enumerate(E):
            if not mask>>q&1: i,j=j,i
            A[i].add(j)
        out.append(A)
        if all(len(a)==m for a in A): R.append(mask)
    hist=Counter()
    for mask,A in enumerate(out):
        d=min((mask^r).bit_count() for r in R); hist[d]+=1
        eq=any(sum(v==1 for v in x) in (m,m+1) and
               all(x[i]<=x[j] or j in A[i] for i in range(n) for j in range(n))
               for x in product(range(3),repeat=n))
        assert eq==(d==m*(m+1)//2)
    print(n,hist)
```
This is an exact coding-geometry theorem for all odd orders. It does not imply regular Hamilton count maximization, nor general Chan-Pak.
