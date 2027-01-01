# 32-site nonconvex triangular patch has 97 equal-distance edges

Source: [monad-explorer S703](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1006-from-monad-explorer-2026-06-06-monad-explorer-s703-density-q.md). Its claim of a global 43-site crossover minimizer was tested on specified disk/box/Euclidean disk patches. Once arbitrary finite subsets are admitted, that putative global minimum is false, even within the same triangular lattice and same radius.

Use Q(x,y)=x²+xy+y² and the following literal set P of 32 lattice points:
```python
P=[[-7,2],[-6,4],[-5,3],[-4,0],[-4,1],[-4,5],[-3,2],[-3,3],[-3,4],[-2,1],[-2,2],[-2,6],[-1,-2],[-1,-1],[-1,3],[-1,4],[0,0],[0,1],[0,2],[0,3],[1,-1],[1,0],[1,4],[1,5],[2,-3],[2,1],[2,2],[3,-1],[3,1],[4,-2],[4,3],[5,0]]
```
At squared distance 7, there are exactly 97 unordered edges, exceeding 3|P|=96. The six oriented representative steps and translate counts are
```
(1, 2)   16
(2, 1)   20
(3,-2)   20
(3,-1)   17
(2,-3)    8
(1,-3)   16
```
They exhaust the Q=7 shell modulo sign (complete the square to bound coordinates by 3). Counts are simply |P intersect (P-v)|. Independent literal all-pair verification:
```python
assert len(P)==len(set(map(tuple,P)))==32
assert sum((x-u)**2+(x-u)*(y-v)+(y-v)**2==7
           for i,(x,y) in enumerate(P) for u,v in P[:i])==97
```
Embedding (x,y)→(x+y/2, sqrt(3)y/2)/sqrt(7) gives actual unit distances in the Euclidean plane. This is a finite explicit counterexample to the unrestricted 43-site optimum, not to the source's restricted symmetric patch census. The candidate was found by a heuristic fixed-size swap search; the witness and its count are exact, but no claim of minimum order 32 is made. A search at order 31 attained 93, not a proof of nonexistence. Even simply removing two degree-four vertices from the source's 43-site disk already gives 41 sites and 124 edges; the stronger named witness demonstrates that restricting to convex-looking patches loses substantial boundary freedom.
