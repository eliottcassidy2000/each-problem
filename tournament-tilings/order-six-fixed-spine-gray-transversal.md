# An exact Gray transversal of the 56 order-six tournament classes

Fix the named forward spine 0→1→2→3→4→5. Number the ten nonspine pairs lexicographically and let 1 mean the smaller vertex beats the larger. The [static-face census](https://github.com/eliottcassidy2000/each-problem/commit/13473f9a3c6a521587b0edbd97abbd9eec9d1c8c) shows every six-free-tile face covers at most 47 classes, but the seven-face with free mask 733 and fixed-one mask 290 covers all 56.

There is a **closed**, length-56 physical single-flip walk within that seven-face with no repeated tournament class. The following are the masks in cyclic order:
```
1010, 994, 866, 354, 358, 359, 367, 879, 1007, 1023, 959, 951, 1015, 999, 871, 887, 895, 831, 815, 303, 295, 807, 823, 311, 375, 383, 511, 495, 487, 503, 439, 423, 422, 438, 434, 306, 307, 819, 803, 811, 827, 891, 1019, 1011, 995, 483, 491, 1003, 1002, 874, 878, 1006, 494, 510, 1022, 1014
```

For a full six-bit address clock, insert four detours along edges of this cycle. Each detour toggles one other free bit, then the original edge bit, then the other bit back, giving the following length-64 cyclic single-flip walk with distinct physical masks, visiting all 56 classes:
```
1010, 946, 930, 994, 998, 870, 866, 867, 355, 354, 362, 366, 358, 359, 367, 879, 1007, 1023, 959, 951, 1015, 999, 871, 887, 895, 831, 815, 303, 295, 807, 823, 311, 375, 383, 511, 495, 487, 503, 439, 423, 422, 438, 434, 306, 307, 819, 803, 811, 827, 891, 1019, 1011, 995, 483, 491, 1003, 1002, 874, 878, 1006, 494, 510, 1022, 1014
```

Read the positions in reflected six-bit Gray order, i -> i XOR floor(i/2). Consecutive address states, including wraparound, then correspond to one named physical tile flip. This is a cyclic encoding, not a graph map on every edge of the six-cube. Since every walk using only six physical flip coordinates stays in a static six-face, seven physical coordinates are minimal. Fifty-six distinct class visits are likewise minimal for a transversal cycle.

## Standalone exact replay (Python 3)

```python
from itertools import permutations
P = [1010, 994, 866, 354, 358, 359, 367, 879, 1007, 1023, 959, 951, 1015, 999, 871, 887, 895, 831, 815, 303, 295, 807, 823, 311, 375, 383, 511, 495, 487, 503, 439, 423, 422, 438, 434, 306, 307, 819, 803, 811, 827, 891, 1019, 1011, 995, 483, 491, 1003, 1002, 874, 878, 1006, 494, 510, 1022, 1014]
Q = [1010, 946, 930, 994, 998, 870, 866, 867, 355, 354, 362, 366, 358, 359, 367, 879, 1007, 1023, 959, 951, 1015, 999, 871, 887, 895, 831, 815, 303, 295, 807, 823, 311, 375, 383, 511, 495, 487, 503, 439, 423, 422, 438, 434, 306, 307, 819, 803, 811, 827, 891, 1019, 1011, 995, 483, 491, 1003, 1002, 874, 878, 1006, 494, 510, 1022, 1014]
edges = [(i,j) for i in range(6) for j in range(i+1,6)]
tiles = [(i,j) for i,j in edges if j>i+1]
perms = list(permutations(range(6)))
def canon(mask):
    A = [[0]*6 for _ in range(6)]
    for i,j in edges:
        A[i][j] = 1 if j==i+1 else (mask >> tiles.index((i,j))) & 1
        A[j][i] = 1-A[i][j]
    return min(sum(A[p[i]][p[j]] << k for k,(i,j) in enumerate(edges))
               for p in perms)
def test(route,N):
    assert len(route)==len(set(route))==N
    assert all(m & ~733 == 290 for m in route)
    steps = [a^b for a,b in zip(route,route[1:]+route[:1])]
    assert all(z>0 and z.bit_count()==1 for z in steps)
    assert set(steps)=={1<<i for i in range(10) if 733>>i&1}
    return {canon(m) for m in route}
c = test(P,56)
assert len(c)==56 and test(Q,64)==c
# Each tournament has a directed Hamilton path, so the complete
# 10-tile chart covers every tournament isomorphism class at order 6.
labels=[canon(m) for m in range(1024)]
assert set(labels)==c
best=0
for active in range(1024):
    if active.bit_count()!=6: continue
    bins={}
    for m,label in enumerate(labels):
        bins.setdefault(m&~active,set()).add(label)
    best=max(best,max(map(len,bins.values())))
assert best==47
```

These are labeled, exact finite witnesses for physical cyclic adjacency and an unmarked class transversal; no higher-order coverage or equivariant embedding is claimed.
