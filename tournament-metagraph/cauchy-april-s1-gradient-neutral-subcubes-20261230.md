# April 1 S1 audit: exponentially large score-fixed gradient and level cubes
Transfer 1415. Source [systematic audit](https://github.com/eliottcassidy2000/math/commit/68f86611c799e5b6ec2e7492ccd3013c8b1f342e), MISTAKE-035/036/037. An undirected edge can always be oriented from lower to higher H; that tautology is not causal monotonicity. The audit's numerical “up/down” ordering is by a class index, not the physical direction of a chart flip. Here we fix the latter explicitly.

## Two five-site founders
Fix the Hamilton path 0→1→2→3→4, with remaining arcs initially forward. Bit order 02,03,04,13,14,24. A one means reversing that arc.
- D=mask 12, E=mask 13 differ only in 02. Both strong, same sorted outdegrees (1,2,2,2,3), H(D)=15,H(E)=13. Thus adding one backward tile can decrease H even in order five, while preserving the entire sorted score list.
- F=mask 4, G=mask 5 likewise differ in 02, both strong, same sorted scores (1,1,2,3,3), H=9 on both. They are not isomorphic: F's unique score-two vertex beats both score-one vertices, whereas G's unique score-two vertex beats exactly one. In fact their converse-merged classes are distinct, by direct canonicalization.

## Theorem (induced cubes)
For k≥1 and 0≤r<5 take ordered joins of k blocks, each independently D or E, then a transitive r-site block. Between blocks all edges point forward. Any Hamilton path visits the blocks in order, so H multiplies. All 2^k tournaments have the same sorted scores: the outdegrees in each block are shifted by the total number of later vertices, independent of its choice. Each block is a strongly connected component of size five, and the ordered SCC list is an isomorphism invariant. Thus the full 2^k choices are distinct isomorphism classes, forming a cube under the k marked 02 flips. For weight j, H=15^(k−j)13^j. From all D to all E each of the k flips adds one backward tile and strictly decreases H; ratio (13/15)^k. No globally monotone forward-to-backward flip arrow exists even on score classes.

The cube is induced in the ordinary one-edge isomorphism metagraph. An internal flip affects at most one block and cannot change the SCC types of others. A cross-block flip joins both endpoint components (and all intervening ones if present) into a larger SCC: a backward intercomponent arc together with the original forward cross arcs and paths within the components gives mutual reachability. For consecutive singleton padding vertices, reversal may merely reorder the padding but cannot alter any marked block. In the cross case where both endpoints are singleton padding, the marked blocks are unaffected. Therefore nonadjacent sign patterns cannot become isomorphic after one edge flip. The same argument for F/G gives a score-fixed induced cube of size 2^floor(n/5) with constant H=9^floor(n/5), for every n≥5. In particular an equal-H level component can have exponential size, even if the global fraction of level edges is small.

The concatenated fixed Hamilton paths realize all these edges as actual tile flips. The physical orientation is chart-dependent and should not be confused with orientation by H itself. No assertion about extremal H, unrestricted asymptotic level fraction, or diameter follows.

## Replay and small-order counts
For n=3,4,5, enumerate all masks in the fixed-path cube, then count directed 0→1 tile flips by the sign of H(new)−H(old). Counts (down,flat,up):
(0,0,1), (0,5,7), (44,34,114).
Through n=7 the same dynamic program gives n6 (1507,792,2821), n7 (92004,15190,138566). These are named chart edge counts, not counts of simple unlabeled metagraph edges. At n=4 all flat edges remain within the five-chart class. The first H-decreasing chart edge already appears at mask 6→7 (11→9) at n=5. The stronger same-score witness is 12→13. Direct check (Python):
```python
from itertools import permutations
n=5
E=[(i,j) for i in range(n) for j in range(i+2,n)]
def data(mask):
    A=[[int(i<j) for j in range(n)] for i in range(n)]
    for k,(i,j) in enumerate(E):
        if mask>>k&1: A[i][j],A[j][i]=0,1
    H=sum(all(A[p[i]][p[i+1]] for i in range(n-1)) for p in permutations(range(n)))
    return H,sorted(map(sum,A))
assert data(12)==(15,[1,2,2,2,3])
assert data(13)==(13,[1,2,2,2,3])
assert data(4)==data(5)==(9,[1,1,2,3,3])
```
The chronological correction records the original historical claims rather than editing their meaning. Related archive lenses: the H-convexity failure, width extrapolation failure, and theorem-number collision register in the April 1 audit. The earlier peer [Hamilton-neutral triangle reversal](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) is a different type of local H-neutral reversal: here it is one actual tile and the entire sorted scores stay constant. The ordered-join mechanism, and the induced-cube claim, are exact; the graphs constructed here need not be highly connected. The new physical descent refutes a specific monotonicity interpretation, not Chan–Pak or Collatz.
