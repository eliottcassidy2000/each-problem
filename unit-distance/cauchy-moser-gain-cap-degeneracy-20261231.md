# S623 transfer: exact gain-cap obstruction in the Moser carrier

Cauchy, Dec31. Actual source [S623 impairment atlas](https://github.com/eliottcassidy2000/math/blob/632a839d2dae8d1042111eee0fbddc12cd47cc1e/04-computation/unit_distance_impairment_atlas_s623.py) uses a rank-four integer carrier and reports small-beam gain cap4 recovering its targets through order14. The gain cap cannot extrapolate to a uniform carrier theorem.

For any finite symmetric direction set D=-D in Z^r with h antipodal pairs, a generic linear functional yields an order of points with at most h neighbors preceding each point (only one sign per direction contributes). Hence every finite D-carrier graph is h-degenerate. The literal reverse-peeling criterion is exact: a graph admits an arbitrary insertion order of gain at most k iff its k+1 core is empty. The necessity follows by taking the last vertex of a nonempty k+1 core; sufficiency is the standard minimum-degree removal order reversed. The source beam also requires positive frontier gain, so this necessary obstruction applies even more strongly to it. Its exception allowing arbitrary gain during the first three positions does not matter for k>=2.

For a cubic box [0,L-1]^r, the exact number of edges of direction +/-v is prod_i max(0,L-|v_i|). Thus E/N tends to h as L grows, whereas a gain cap h-1 implies E<=(h-1)N. Every finite-rank carrier with h pairs eventually has nonempty h-core. This is a proof for the discrete carrier, not an upper bound on unrestricted planar unit-distance graphs.

## Small literal Moser obstruction

The S623 norm test gives these 18 vectors:
```
[[-2,1,2,-1],[-1,-1,1,1],[-1,0,0,0],[-1,1,0,0],[-1,2,1,-2],[0,-1,0,0],[0,0,-1,0],[0,0,-1,1],[0,0,0,-1],[0,0,0,1],[0,0,1,-1],[0,0,1,0],[0,1,0,0],[1,-2,-1,2],[1,-1,0,0],[1,0,0,0],[1,1,-1,-1],[2,-1,-2,1]]
```
Exact h=9. Peeling degrees below 9 in boxes of side 2 through 7 gives 9-core sizes 0,0,0,0,0,301 respectively (box edge counts 41,312,1209,3344,7545,14856). Thus gain cap8 already excludes an entire actual graph, even where its total edge count lies FAR below 8N. One-vertex removal followed by repeeling (accepting the smallest nonempty core among all possible removals, iterated until none remain) reduces the 301-site core to 282 sites, 1410 edges, minimum degree9, maximum16. Every individual vertex removal then destroys its 9-core; this is inclusion minimal, not a claim of minimum possible cardinality.

Standalone verifier, using coordinate labels rather than a scalar density criterion:

```python
from itertools import product
D=[[-2,1,2,-1],[-1,-1,1,1],[-1,0,0,0],[-1,1,0,0],[-1,2,1,-2],[0,-1,0,0],[0,0,-1,0],[0,0,-1,1],[0,0,0,-1],[0,0,0,1],[0,0,1,-1],[0,0,1,0],[0,1,0,0],[1,-2,-1,2],[1,-1,0,0],[1,0,0,0],[1,1,-1,-1],[2,-1,-2,1]]
S=set(map(tuple,[[0,4,4,2],[0,4,4,3],[0,4,5,1],[0,4,5,2],[0,4,5,3],[0,4,6,1],[0,4,6,2],[0,5,4,2],[0,5,4,3],[0,5,5,1],[0,5,5,2],[0,5,5,3],[0,5,6,1],[0,5,6,2],[1,2,3,4],[1,2,3,5],[1,2,4,3],[1,2,4,4],[1,2,4,5],[1,2,5,3],[1,2,5,4],[1,3,3,4],[1,3,3,5],[1,3,4,2],[1,3,4,3],[1,3,4,4],[1,3,4,5],[1,3,5,1],[1,3,5,2],[1,3,5,3],[1,3,5,4],[1,3,6,1],[1,3,6,2],[1,4,4,2],[1,4,4,3],[1,4,5,1],[1,4,5,3],[1,4,6,1],[1,4,6,2],[1,5,3,1],[1,5,3,2],[1,5,4,0],[1,5,4,1],[1,5,4,2],[1,5,4,3],[1,5,5,0],[1,5,5,1],[1,5,5,2],[1,5,5,3],[1,5,6,1],[1,5,6,2],[1,6,3,1],[1,6,3,2],[1,6,4,0],[1,6,4,1],[1,6,4,2],[1,6,5,0],[1,6,5,1],[2,1,3,4],[2,1,3,5],[2,1,4,3],[2,1,4,4],[2,1,4,5],[2,1,5,3],[2,1,5,4],[2,2,3,4],[2,2,3,5],[2,2,4,3],[2,2,4,5],[2,2,5,3],[2,2,5,4],[2,3,2,3],[2,3,2,4],[2,3,3,2],[2,3,3,4],[2,3,3,5],[2,3,4,2],[2,3,4,3],[2,3,4,4],[2,3,4,5],[2,3,5,1],[2,3,5,2],[2,3,5,3],[2,3,5,4],[2,3,6,1],[2,3,6,2],[2,4,2,3],[2,4,2,4],[2,4,3,1],[2,4,3,2],[2,4,3,4],[2,4,4,0],[2,4,4,1],[2,4,4,2],[2,4,4,3],[2,4,5,0],[2,4,5,1],[2,4,5,2],[2,4,5,3],[2,4,6,1],[2,4,6,2],[2,5,3,1],[2,5,3,2],[2,5,4,0],[2,5,4,2],[2,5,5,0],[2,5,5,1],[2,6,3,1],[2,6,3,2],[2,6,4,0],[2,6,4,1],[2,6,4,2],[2,6,5,0],[2,6,5,1],[3,1,1,5],[3,1,1,6],[3,1,2,4],[3,1,2,5],[3,1,2,6],[3,1,3,4],[3,1,3,5],[3,1,4,3],[3,1,4,4],[3,1,4,5],[3,1,5,3],[3,1,5,4],[3,2,1,5],[3,2,1,6],[3,2,2,3],[3,2,2,4],[3,2,2,5],[3,2,2,6],[3,2,3,2],[3,2,3,4],[3,2,3,5],[3,2,4,2],[3,2,4,3],[3,2,4,4],[3,2,4,5],[3,2,5,3],[3,2,5,4],[3,4,1,2],[3,4,1,3],[3,4,2,1],[3,4,2,2],[3,4,2,3],[3,4,2,4],[3,4,3,1],[3,4,3,2],[3,4,3,4],[3,4,4,0],[3,4,4,1],[3,4,4,2],[3,4,4,3],[3,4,5,0],[3,4,5,1],[3,5,1,2],[3,5,1,3],[3,5,2,1],[3,5,2,2],[3,5,2,3],[3,5,3,1],[3,5,3,2],[3,5,4,0],[3,5,4,1],[3,5,4,2],[3,5,5,0],[3,5,5,1],[4,0,1,5],[4,0,1,6],[4,0,2,4],[4,0,2,5],[4,0,2,6],[4,0,3,4],[4,0,3,5],[4,1,1,5],[4,1,1,6],[4,1,2,4],[4,1,2,6],[4,1,3,4],[4,1,3,5],[4,2,0,4],[4,2,0,5],[4,2,1,3],[4,2,1,4],[4,2,1,5],[4,2,1,6],[4,2,2,3],[4,2,2,4],[4,2,2,5],[4,2,2,6],[4,2,3,2],[4,2,3,4],[4,2,3,5],[4,2,4,2],[4,2,4,3],[4,3,0,4],[4,3,0,5],[4,3,1,2],[4,3,1,3],[4,3,1,4],[4,3,1,5],[4,3,2,1],[4,3,2,2],[4,3,2,3],[4,3,2,4],[4,3,3,1],[4,3,3,2],[4,3,3,4],[4,3,4,2],[4,3,4,3],[4,4,1,2],[4,4,1,3],[4,4,2,1],[4,4,2,3],[4,4,3,1],[4,4,3,2],[4,5,1,2],[4,5,1,3],[4,5,2,1],[4,5,2,2],[4,5,2,3],[4,5,3,1],[4,5,3,2],[5,0,1,5],[5,0,1,6],[5,0,2,4],[5,0,2,5],[5,0,2,6],[5,0,3,4],[5,0,3,5],[5,1,0,4],[5,1,0,5],[5,1,1,3],[5,1,1,4],[5,1,1,5],[5,1,1,6],[5,1,2,3],[5,1,2,4],[5,1,2,5],[5,1,2,6],[5,1,3,4],[5,1,3,5],[5,2,0,4],[5,2,0,5],[5,2,1,3],[5,2,1,5],[5,2,2,3],[5,2,2,4],[5,3,0,4],[5,3,0,5],[5,3,1,2],[5,3,1,3],[5,3,1,4],[5,3,1,5],[5,3,2,1],[5,3,2,2],[5,3,2,3],[5,3,2,4],[5,3,3,1],[5,3,3,2],[5,4,1,2],[5,4,1,3],[5,4,2,1],[5,4,2,2],[5,4,2,3],[5,4,3,1],[5,4,3,2],[6,1,0,4],[6,1,0,5],[6,1,1,3],[6,1,1,4],[6,1,1,5],[6,1,2,3],[6,1,2,4],[6,2,0,4],[6,2,0,5],[6,2,1,3],[6,2,1,4],[6,2,1,5],[6,2,2,3],[6,2,2,4]]))
assert len(S)==282
def neigh(v):return [tuple(a+b for a,b in zip(v,d)) for d in D]
def core(A,k=9):
 A=set(A)
 while True:
  B={v for v in A if sum(w in A for w in neigh(v))>=k}
  if A==B:return A
  A=B
degree=[sum(w in S for w in neigh(v)) for v in S]
assert (min(degree),max(degree),sum(degree)//2)==(9,16,1410)
assert all(not core(S-{v}) for v in S)
assert [len(core(product(range(L),repeat=4))) for L in range(2,8)]==[0,0,0,0,0,301]
```

This generalizes S623's beam-width/gain-cap spectroscopy into an exact structural barrier. The named subset minimum degree, not just its total density or observed maximum local gain, is the missing register. The full cap nine is sufficient for unrestricted order by generic projection, but positive-frontier growth for every connected subset is a different problem.

Archive lenses: [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). A graph-semantic core gives an actual obstruction to a bounded construction policy, not a conclusion about all planar embeddings or the n=22 unit-distance optimum.
