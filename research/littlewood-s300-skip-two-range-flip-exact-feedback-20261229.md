# S300: exact repair cost of the skip-two range flip

Source: [March 24 S300](https://github.com/eliottcassidy2000/math/commit/eac4aa0a36b4df25780d2c60239642de01ee38f4), proposing range, star, and triangle tile subsets.

Let R_n be the increasing transitive tournament with precisely the n−2 arcs of span 2 reversed. It keeps the pinned Hamilton spine. For every n≥3 its minimum feedback-arc count is exactly **f(R_n)=n−2−floor(n/4)**. Therefore its pinned-origin to class Hamming minimum and ordinary/converse-merged wiggly distance both equal this number. This is a special range theorem, not an all-order claim identifying arbitrary chart and class distances.

## Lower bound: pack charged four-windows

Use labels 0,…,n−1. In any ordering let A be the set of inverted adjacent natural pairs, B the inverted span-two pairs, C the inverted pairs of span≥3 (inversion means larger label precedes smaller). The number of backwards arcs of R_n in the ordering is n−2+|A|+|C|−|B|. Thus the possible saving below the natural order is |B|−|A|−|C|.

Every span-two inversion i+2 before i has at least one inverted neighboring adjacent pair, because otherwise i precedes i+1 precedes i+2. Assign it to one of those adjacent inversions, arbitrarily if both are available. Each adjacent inversion receives at most two assignments. Call j a double center if the inversion j+1 before j receives both assignments, from the pairs (j−1,j+1) and (j,j+2). Thus j∈[1,n−3], and its named window is [j−1,j+2]. Counting assigned pairs gives |B|−|A| ≤ number of double centers.

List the double centers in increasing order. If two consecutive centers are j and j+d with 1≤d≤3, charge the gap to a distinct long inversion:

* d=1: the second center ensures j+3 precedes j+1, and the first ensures j+1 precedes j, hence j+3 precedes j.

* d=2 or 3: the second center ensures j+4 precedes j+2, and the first ensures j+2 precedes j, hence j+4 precedes j.

These long inversions are distinct for distinct close gaps, because their lower endpoints j differ. Hence the number of close gaps cannot exceed |C|. Delete the left double center of every close gap. The remaining centers are spaced at least four apart, so their four-windows are physically disjoint. There are at most floor(n/4) windows. Consequently |B|−|A|−|C| ≤ floor(n/4), which gives the lower bound.

## Upper bound: independent four-site savings

Divide the natural order into consecutive blocks of four and a final remainder of size 0,1,2,3. Change the order within each complete block from [0,1,2,3] to [2,0,3,1], translating labels. Its inversion set consists of the two span-two inversions (0,2),(1,3) and one adjacent inversion (1,2). Each complete block saves exactly one unit, and there are no cross-block inversions. Leave the remainder unchanged. This attains the lower bound.

Any minimum feedback order in a tournament is a directed Hamilton path (an inverted adjacent pair can be swapped to save one). Hence an optimal order is a pinned chart representative with distance f(R_n) from the increasing origin. Conversely any sequence of class flips from the transitive class must take at least f(R_n) steps because one physical arc change changes the feedback minimum by at most 1. This also applies after converse merging. This is the same marked-distance mechanism as the [antipode repair law](https://github.com/eliottcassidy2000/each-problem/commit/61539b048bdf7ed2fb7353dd0cf4257708129f98) but a different density of local repairs (savings one per four sites rather than one per two).

## Exact check and correction of the skip heuristic

A subset DP minimizing ordering inversions confirms n=3…15 costs: 1,1,2,3,4,4,5,6,7,7,8,9,10. The full increasing chart has M=binom(n−1,2) free arcs. The mean physical skip of a uniformly chosen free tile is Σ_{d=2}^{n−1} d(n−d)/M = (n+3)/3 rather than n−2. This is not a prediction for mean H-change. The [sharp single-tile height distortion](https://github.com/eliottcassidy2000/each-problem/commit/b284f627807c073311034cccfc3d1e7963c12e77) demonstrates that height smoothness is a separate question.

Exact DP replay:

```python
for n in range(3,16):
    N=1<<n; cost=[10**8]*N; cost[0]=0
    def arc(i,j):
        return j-i!=2 if i<j else i-j==2
    for s in range(1,N):
        for j in range(n):
            if s>>j&1:
                t=s^(1<<j)
                cost[s]=min(cost[s],cost[t]+sum(arc(j,i) for i in range(n) if t>>i&1))
    assert cost[-1]==n-2-n//4,(n,cost[-1])
```

Independent proof review confirmed the counting assignment, long-inversion charge, spacing argument and explicit attainment. The result is a specific all-order distance theorem. It does not claim the number of all optimal rankings, general range-d formula, or arbitrary saturation beyond order seven.