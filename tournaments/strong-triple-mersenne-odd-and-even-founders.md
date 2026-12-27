# Strong triple-Mersenne Hamilton counts at both parities

For every integer r≥4 there is an explicit strongly connected tournament with exactly 3(2^r−1) directed Hamilton paths. The new ingredient here is the odd rail, complementing Hadamard's independently found even rail. The statement is about Hamilton counts and not about primality.

## Odd rail: unequal widths with a different leading parity

On vertices 0,...,7 use the outneighbor masks

    [250,8,147,20,130,30,62,106].

Bit i represents vertex i. The board is strong; a spanning directed cycle is 0,1,3,4,7,6,5,2,0. Replace vertex 0 by a transitive m-site tournament and vertex 1 by a transitive n-site tournament, retaining all exterior arc directions. The resulting tournament remains strong: any quotient path lifts, including an exterior return path between vertices in one fiber.

Vertex 0 has sole inneighbor 2, and vertex 1 sole outneighbor 3. In a Hamilton path, each selected fiber can therefore appear in at most two runs. Contract the individual maximal runs to their letter; other vertices appear once. The number of admissible run words, in order (11,21,12,22), is (173,104,80,48). The code below enumerates these words, not the huge inflated tournaments.

Each one-run letter is filled in one way. For a two-run letter, the subset of labels in its first run can be any nonempty proper subset, since the local order of each run is forced and all inter-fiber directions are uniform. Write X=2^m, Y=2^n. Then the number of Hamilton paths is

    173+104(X−2)+80(Y−2)+48(X−2)(Y−2)
      =48XY+8X−16Y−3.

Take m=t+1, n=t, so X=2Y. The count is 96·4^t−3=3(2^(2t+5)−1) for every t≥1. Thus all odd r≥7 are obtained. The missing r=5 has the [seven-vertex H=93 certificate](https://github.com/eliottcassidy2000/each-problem/commit/fefb02145312660d2a7427149516fd65dc12cb44).

## Even rail: retain the other founder

Hadamard's seven-vertex founder has masks [94,64,18,6,10,31,60] and spanning cycle 0,2,4,3,1,6,5,0. Its marked 0 has sole inneighbor 5, and marked 1 sole outneighbor 6. Its run counts are (45,15,33,12), so the path count is 12XY−9X+9Y−3. Setting m=n=t gives 3(2^(2t+2)−1) for t≥1, covering every even r≥4. The small r=1,2 are attained by a directed triangle and the one-apex word 1000 respectively. This note makes no new assertion about r=3.

## Recheck the finite founders independently

```python
def runs(A, k, l):
    left=[k,l]+[1]*(len(A)-2)
    def dfs(last, remaining):
        if remaining==0:
            return 1
        count=0
        for j in range(len(A)):
            if left[j] and (last<0 or (A[last]>>j)&1):
                left[j]-=1
                count+=dfs(j,remaining-1)
                left[j]+=1
        return count
    return dfs(-1,sum(left))

pairs=[(1,1),(2,1),(1,2),(2,2)]
for A, expected in [
    ([94,64,18,6,10,31,60], [45,15,33,12]),
    ([250,8,147,20,130,30,62,106], [173,104,80,48])]:
    assert [runs(A,k,l) for k,l in pairs]==expected
```

The proof builds on the [ordinary Mersenne one-apex rail](https://github.com/eliottcassidy2000/each-problem/commit/a8b368acc5b68a8a7f2fd89cce20deeb1f59164e), but leaves that restricted class. Relevant older mechanisms are [transitive apex copies](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f), where a separate packing statistic uses named ports; [graded deck cancellation](https://github.com/eliottcassidy2000/each-problem/commit/4884336d114e55803756a956bc91642b44c882c9), which similarly separates terms by which base vertices are reused; and the [strong marked dimer carrier](https://github.com/eliottcassidy2000/each-problem/commit/aef2e5f9c8b48d8a45fe8b3ce0ed2dce338a3b56), where a spanning cycle certifies the physical carrier rather than inferring strength from the count.
