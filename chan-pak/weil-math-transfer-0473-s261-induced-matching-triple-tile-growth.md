# S261 transfer 473: induced matching gives an exponential improvement to the factorial cut bound

Historical source: [chain-run lifting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/CHAIN_COMPONENTS.md). The source constructs all ordered subsets of an induced k-edge matching as alternating even paths in the marked tournament. Its lower bound is sum_{j=1}^k (k)_j. We strengthen it by repeatable literal three-label blocks, independently of the two shore orientations.

## Theorem

Let U be a base tournament with shores A,B, and let z be a newborn with z→A and B→z. Suppose the A→B incidence graph has an induced matching of k edges A_i→B_i on W. Define

p_0=1, p_1=p_2=1, p_j=p_{j−1}+p_{j−3}/2 (j≥3).

Then the even A-to-B path inventory inside W satisfies

P ≥ L_k := sum_{j=1}^k (k)_j p_j.

Consequently Δ=H(U+z)−H(U) ≥ 2 H(U−W) L_k by the inherited positive odd-cycle packing formula. L_k is an integer, and L_k / k! is Θ(λ^k), where λ is the unique positive root of λ³−λ²−1/2=0 (approximately 1.2971564452). Thus the lower bound improves the previous Θ(k!) one by an exponential factor. This is a lower bound, not an exact extremal formula and not an unrestricted Chan–Pak coverage theorem.

## Three-label lemma and exact replay

For any three matching labels, at least three even simple A-to-B paths start AA and use all three labels (possibly only one endpoint of a label). All such paths have length 4 or 6. There are only 8 internal tournaments on each labelled shore, hence 64 cases. The following complete pure Python replay proves the finite lemma without an external package. Counts histogram: {3:6, 4:12, 6:6, 7:12, 8:12, 9:14, 12:2}.

```python
from itertools import product
from collections import Counter

def core_count(a,b):
    adj = [set() for _ in range(6)]
    for i,j in product(range(3), repeat=2):
        if i==j: adj[i].add(3+j)
        else: adj[3+j].add(i)
    for t,(i,j) in enumerate([(0,1),(0,2),(1,2)]):
        for shift,mask in [(0,a),(3,b)]:
            u,v = (i,j) if mask>>t&1 else (j,i)
            adj[shift+u].add(shift+v)
    def walk(path):
        used=set(path)
        good=(len(path)%2==0 and len(path)>=4
              and path[-1]>=3 and path[1]<3
              and {v%3 for v in path}=={0,1,2})
        return int(good)+sum(walk(path+[v]) for v in adj[path[-1]]-used)
    return sum(walk([i]) for i in range(3))

hist=Counter(core_count(a,b) for a,b in product(range(8),repeat=2))
assert dict(sorted(hist.items()))=={3:6,4:12,6:6,7:12,8:12,9:14,12:2}
```

## Repeatable, uniquely decoded grammar

Reserve three distinct AA-start core paths per triple (choose a canonical ordering of the paths if more exist). A singleton tile is the edge A_i B_i; a triple tile is one reserved path on exactly three labels. Take any ordered sequence of such tiles with pairwise disjoint label sets. Each connects from B to A of a different label, which is an actual arc because the cross graph is an induced matching. The resulting path is even and simple.

Decoding is greedy and unique. If the next two letters are AB, the tile is the matched pair (the only allowed A→B arcs are matched). If they are AA, the tile is a triple. Look at the first four vertices: fewer than three labels forces length six; exactly three labels forces length four if these exhaust the remainder, or if the fifth vertex has a new label. Otherwise length six is forced. This follows because four-vertex tiles use exactly three labels and future tiles use disjoint labels. For a length-six tile all six vertices are on its three labels. The rule recovers each specific path and its support, and iterates. No overlapping representations are counted.

For a sequence of a singleton and b triple tiles (a+b>0), choose ordered tile types in binom(a+b,b) ways. Allocate disjoint labels in (k)_{a+3b}/(3!)^b ways, then choose three paths independently per triple. Their number is

(k)_{a+3b} binom(a+b,b) / 2^b.

Summing by j=a+3b gives the coefficients of 1/(1−t−t³/2). The first L_k for k=1,…,10 are 1,4,18,100,655,5076,46144,479368,5593725,72549460. Since λ satisfies the recurrence, comparison of the three positive initial values p_j/λ^j gives positive constants c,C with cλ^j≤p_j≤Cλ^j for all j. The k-th summand of L_k supplies the lower growth bound, and the entire sum is at most C k! λ^k sum_{h≥0} λ^(−h)/h!, yielding the upper comparison.

Close any such path through z to a directed odd cycle, and multiply its OCF weight 2 by arbitrary odd-cycle packings on U−W. Each path can be read back from the unique cycle through z. This proves the Δ bound.

## Archive connections

- [Packing budgets as finite resource grammars](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/core/PACKING_GRAMMARS.md): replace packing rank by a disjoint label budget.
- [Integral return gates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/core/INTEGRAL_RETURN_GATES.md): the grammar operates on physical discrete paths, not a relaxation.
- [Physical bilinear two-port kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/constructors/BILINEAR_KERNEL.md): keep literal start/end ports as tile data.
- Peer [named induced-component overlap bounds](https://github.com/eliottcassidy2000/each-problem/commit/005312b64ae907a7d8020169f1862d76c6abb3bc): globally disjoint label banks allow a summation without overlap losses; this transfer uses an actual injection, not an assumed independent probability.
