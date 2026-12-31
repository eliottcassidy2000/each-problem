# S623: exact gain-three obstruction (not a beam failure)

Source: [S623 impairment atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/unit_distance_impairment_atlas_s623.py) and [its output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/unit_distance_impairment_atlas_s623.out). The reported 25 edges at size 12 with a gain ceiling of three is not merely a beam-search loss.

**Theorem.** On the exact named rank-four Moser shell used in S623, a connected growth order from one point, in which every addition after the third point has at most three prior neighbors, has at most \(3n-11\) edges for every \(n\ge9\). This bound is attained at each of sizes 9,10,11,12 (16,19,22,25 edges). In particular no beam width, ranking policy or translation canonicalization can reach the full-shell 27-edge witness at size 12 under that ceiling. This does not bound unrestricted planar unit-distance graphs or growth orders with larger gain.

## Exact finite obstruction

Let U be the source's 18 signed unit vectors: coordinates in [-4,4]^4 satisfying ad=bc and the displayed integer quadratic form equal to 6. Translate every finite cluster so its lexicographically first point is 0. At size j keep every reachable cluster with at least 3j-10 edges. For j>=4 discard additions of gain >3. Any putative nine-point cluster with >=17 edges must meet this prefix inequality: every future addition can contribute at most three, including the second and third points. Thus no eligible prefix is ever pruned. Every connected addition is the sum of a prior point and one shell vector; its gain is the number of prior points with that sum. Identical translated clusters have identical edge counts and future legal moves, so merging them is exact.

The complete histogram (edges:translation classes) is:

| size | counts |
|---|---|
|2|1:9|
|3|2:135, 3:6|
|4|3:2463, 4:279, 5:9|
|5|5:9432, 6:819, 7:18|
|6|8:2754, 9:78|
|7|11:528, 12:3|
|8|14:180|
|9|empty|

The literal tuple replay counts 1,173,540 candidate visits, and a separate packed-coordinate implementation agrees on every histogram. The 180 surviving eight-point prefixes have no admissible three-gain child. Hence the nine-point prefix has <=16 edges, and each subsequent addition costs at most three. This gives the claimed all-size upper bound.

Explicit ordered witness: `[[0,0,0,0],[1,1,-1,-1],[1,1,0,-1],[1,1,0,0],[1,1,-1,0],[1,0,0,0],[1,0,0,-1],[1,0,-1,0],[1,0,-1,-1],[0,1,0,0],[0,1,0,-1],[0,1,-1,-1]]`. Its gains are `[0,1,1,1,3,2,2,3,3,3,3,3]`. In particular its ninth through twelfth prefixes attain the upper bound. A direct exact replay follows.

```python
from itertools import product
from collections import Counter
U = tuple((a,b,c,d) for a,b,c,d in product(range(-4,5),repeat=4)
          if a*d == b*c and 6*a*a+6*a*b+10*a*c+5*a*d+6*b*b+5*b*c+10*b*d+6*c*c+6*c*d+6*d*d == 6)
assert len(U)==18
def add(x,y): return tuple(a+b for a,b in zip(x,y))
def sub(x,y): return tuple(a-b for a,b in zip(x,y))
def can(points):
    b=min(points)
    return tuple(sorted(sub(x,b) for x in points))
states={((0,0,0,0),):0}
for n in range(2,10):
    nexts={}
    for P,e in states.items():
        S=set(P)
        F=Counter(add(x,u) for x in P for u in U if add(x,u) not in S)
        for y,g in F.items():
            if n>3 and g>3: continue
            if e+g<3*n-10: continue
            nexts[can(P+(y,))]=e+g
    states=nexts
    print(n, sorted(Counter(states.values()).items()))
assert not states
P=[tuple(x) for x in [[0,0,0,0],[1,1,-1,-1],[1,1,0,-1],[1,1,0,0],[1,1,-1,0],[1,0,0,0],[1,0,0,-1],[1,0,-1,0],[1,0,-1,-1],[0,1,0,0],[0,1,0,-1],[0,1,-1,-1]]]
g=[sum(sub(P[i],P[j]) in U for j in range(i)) for i in range(len(P))]
assert g==[0,1,1,1,3,2,2,3,3,3,3,3]
assert all(sum(g[:n])==3*n-11 for n in range(9,13))
```

Related: [deletion-contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out), [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): the growing prefix inequality removes only states with no possible legal completion, not states ranked low by an empirical score. Littlewood's [complete circle parent swap classification](https://github.com/eliottcassidy2000/each-problem/commit/3a758bceb69f6668df6c60567256cc1a08f0266b) similarly makes an exact finite no-improvement certificate from the named admissible moves; it is a different restriction.
