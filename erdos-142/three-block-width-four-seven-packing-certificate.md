# Erdős 142: a seven-packing certificate on the three-block seam

For every n>=4,
    r_3(3n+4) <= 3r_3(n)+1.
This improves what follows by splitting into one n-block plus the [width-four two-block chart](https://github.com/eliottcassidy2000/each-problem/commit/d097ef69828441c5318d2e3422ebc3d6967874a5), by one. It also improves the [many-block column average](https://github.com/eliottcassidy2000/each-problem/commit/780b7e74cea898b45c96257b3f1872d044ca6055) at q=3,s=4, which allows gain two.

Index the full interval from 0 to 3n+3. Mark sites (i,j) representing i*n+j for 0<=i<=3 and 0<=j<=3. Below each packing consists of three n-term progressions, each specified by (row,offset,step). Its omissions are precisely the four marked sites in the left column.

```
[[2,0],[3,1],[3,2],[3,3]]   [[2,1,1],[0,0,2],[0,1,2]]
[[2,0],[2,1],[2,2],[2,3]]   [[2,4,1],[0,0,2],[0,1,2]]
[[1,0],[2,1],[2,2],[2,3]]   [[0,0,1],[1,1,1],[2,4,1]]
[[1,0],[1,2],[3,1],[3,3]]   [[0,0,1],[1,1,2],[1,4,2]]
[[0,0],[1,1],[1,2],[1,3]]   [[0,1,1],[1,4,2],[1,5,2]]
[[0,0],[1,1],[1,3],[3,2]]   [[0,1,1],[1,2,2],[1,5,2]]
[[0,0],[0,1],[0,3],[2,2]]   [[2,4,1],[0,2,2],[0,5,2]]
```

The listed progressions are disjoint for every n>=4 and their union covers the complement of the four listed points. For the all-step-one pack, inspect its three consecutive blocks. For every mixed pack, inspect the step-one block and the two opposite-parity chains (beginning in the same marked row); each chain skips only its own end offsets. This check does not require n even.

If an AP-free set gained two over three blocks, it would occupy at least two omitted points of every listed pack. Separately, any triple of marked sites for which the row coordinates and the offset coordinates both form APs in the same order is a physical AP. (These are sufficient tests, not assumed to be all physical marked APs.) The following exact finite calculation shows the two conditions are incompatible.

```python
from itertools import combinations
cuts=[[[2,0],[3,1],[3,2],[3,3]],[[2,0],[2,1],[2,2],[2,3]],[[1,0],[2,1],[2,2],[2,3]],[[1,0],[1,2],[3,1],[3,3]],[[0,0],[1,1],[1,2],[1,3]],[[0,0],[1,1],[1,3],[3,2]],[[0,0],[0,1],[0,3],[2,2]]]
z=[(i,j) for i in range(4) for j in range(4)]
idx={u:i for i,u in enumerate(z)}
aps=set()
for u,v in combinations(z,2):
    w=(2*v[0]-u[0],2*v[1]-u[1])
    if w in idx:
        aps.add((1<<idx[u])|(1<<idx[v])|(1<<idx[w]))
cuts=[sum(1<<idx[tuple(u)] for u in cut) for cut in cuts]
candidates=[m for m in range(1<<16) if all(m&a!=a for a in aps)]
assert len(candidates)==10732
assert not any(all((m&c).bit_count()>=2 for c in cuts) for m in candidates)
```

The pack constraints remain satisfiable for gain one, so the chart is not an equality or record theorem. Neither signed mean nor a fixed-length equivalent follows.
