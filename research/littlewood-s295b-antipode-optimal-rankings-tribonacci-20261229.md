# S295b: the antipodal tiling has a sharp marked repair law

Source: [S295b user correction of tile vs tournament complement](https://github.com/eliottcassidy2000/math/commit/51d1321d4f8682cbd3a3ce0583b4717750237e91). In the pinned chart the blue/black operation reverses every **free** arc, preserving the Hamilton spine. Its action on the transitive origin produces A_n on 0,…,n−1, with i→j for i<j exactly when j=i+1. All longer arcs point downward. This is not the converse of the transitive origin.

## Theorem

For n≥4, A_n is rigid and self-converse. Its Hamilton path count is the number of compositions of n with no adjacent parts equal to 1, with generating function
`Σ H(A_n) z^n = (1−z²)/(1−z−z²−z³)`
(including the empty composition). Its feedback arc minimum is k=floor((n−1)/2). There is exactly one labeled minimizing order for even n and exactly n for odd n. Consequently its ordinary or converse-merged class has wiggly distance k from the transitive class, and exactly k! (even n) or n·k! (odd n) shortest bit-flip sequences from the transitive pinned chart to any representative of that class.

In particular the unique blue/black neighbor of the transitive chart is not a one-flip class neighbor for n≥5. The distance grows linearly even though the physical antipodal jump is quadratic. The theorem distinguishes a single specified physical endpoint from an arbitrary blue/black edge or typical class pair.

## Hamilton paths are tribonacci compositions

Any ascending step must be +1. The maximal ascending runs therefore comprise disjoint consecutive intervals partitioning the label set. A transition between runs descends, so the intervals occur from highest to lowest. For two neighboring intervals with lengths a,b, the downward transition is of size a+b−1; it is legal iff a+b≥3. This gives the composition bijection. If B=z²/(1−z) marks a nonsingleton part, each gap between such parts and the two ends may include at most one singleton. The generating series is (1+z)/(1−B(1+z)), as claimed. Starts H(1)…H(7)=1,1,3,5,9,17,31.

## Minimum feedback arc set and all minimizing orders

Every consecutive triple (i,i+1,i+2) is cyclic. The triples starting at i=0,2,4,… are edge-disjoint and give a lower bound k. For the upper bound, start with the descending order, and swap the two labels within each pair of a maximum matching of the n-vertex undirected path. Such a swap makes that adjacent arc forward and changes no nonadjacent comparisons. Exactly n−1−floor(n/2)=k backward arcs remain.

To classify equality, write B for the backward arcs under a minimizing order.

* If n=2k+2, use the two edge-disjoint triple packings starting at even and odd i. Each contains k triples. Every B arc must hit exactly one triple in each packing. Their edge-set intersection contains only adjacent arcs. Thus all longer comparisons remain descending. The adjacent ascending comparisons form a matching (two consecutive ascending steps would violate the longer descending comparison), with size floor(n/2). The unique perfect matching gives the unique minimizing order.
* If n=2k+1, there are 2k−1 consecutive directed triples to hit. One adjacent bad arc can hit at most two triples, a distance-two bad arc exactly one, and any longer bad arc zero. The total budget k therefore permits at most one nonadjacent bad arc, necessarily of distance two.
  * If none, the same matching argument gives a maximum matching of the odd path. It has k+1 possibilities (leave unmatched one of the k+1 alternating vertices). The order is descending paired blocks and singleton.
  * If one, the coverage capacities sum exactly to 2k−1. Thus the distance-two bad arc covers its triple and the other k−1 bad arcs each cover two triples, disjointly. On the line of triple indices these are one singleton and disjoint adjacent pairs. The singleton must have an even index, giving k possibilities i=0,2,…,2k−2. This specifies B completely. The unique realizing order is descending blocks, with the three labels i,i+1,i+2 in ascending order and all remaining labels paired in ascending adjacent blocks. Indeed this order has exactly one descending distance-two arc backward and precisely the specified inter-block adjacent boundaries backward. Thus the count is k+(k+1)=n.

No other order realizes a fixed B: the forward/backward choice for every unordered pair specifies the linear order. Each minimizing order is necessarily a directed Hamilton path in the original tournament, because swapping an adjacent inverted pair would reduce the objective by one.

## Chart geodesics

For n≥4 the outdegree sequence of A_n in natural label order is 1,1,2,3,…,n−3,n−2,n−2. Each non-singleton score class has size 2, and its internal arc prohibits exchanging those two vertices. Hence A_n has no nontrivial automorphism. The label reflection i↦n−1−i is an anti-isomorphism. Each minimizing order therefore gives a distinct pinned chart representative (no automorphism coincidences), distance k from the all-increasing origin. Each has exactly k! shortest cube paths from the origin, ordering the needed flips arbitrarily. A chain of k flips in a class graph cannot beat the feedback arc lower bound: feedback minimum is invariant under ordinary/converse isomorphism and changes by at most one under an arc reversal. The chart paths attain it, proving both distance claims. The k! formula counts physical bit sequences with the origin chart fixed, not unweighted paths between unmarked quotient vertices. This is a special exact minimum-shell sharpening of [S282 marked ascending geodesics](https://github.com/eliottcassidy2000/each-problem/commit/939739c93e5927d0e7c3e3cfe5587b9d927d4c84) and the [S295 compression distinction](https://github.com/eliottcassidy2000/each-problem/commit/61b7d3fbcb40cefeb0f5c7da0a0ccacac121402f).

## Independent dynamic-program verification

Enumerate the minimum cost of ordering each vertex subset by appending a last vertex, keeping the number of orders attaining the minimum. JavaScript replay through n=17 returned (n,cost,count) = (3,1,3), (4,1,1), (5,2,5), …, (16,7,1), (17,8,17).

```python
def verify(n):
    N=1<<n
    c=[10**9]*N; d=[0]*N
    c[0]=0; d[0]=1
    def arc(x,y): return y==x+1 if x<y else y!=x-1
    for s in range(1,N):
        for x in range(n):
            if not (s>>x&1): continue
            t=s^(1<<x)
            q=c[t]+sum(arc(x,y) for y in range(n) if t>>y&1)
            if q<c[s]: c[s]=q; d[s]=d[t]
            elif q==c[s]: d[s]+=d[t]
    assert c[-1]==(n-1)//2
    assert d[-1]==(n if n%2 else 1)
for n in range(3,18): verify(n)
```

This is a combinatorial theorem about the literal tiling antipode, not a claimed extremum over all tournaments or a full Chan–Pak proof.

Independent proof review confirmed the composition bijection, minimum rankings, rigidity and geodesic count; it also confirmed the small order-three automorphism exception.
