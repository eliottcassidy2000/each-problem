# S8: even the actual deterministic Prim-BFS residual stream is not injective

Historical source [kind-pasteur S8](https://github.com/eliottcassidy2000/math/commit/796f1c4e48e76020fdb0424a75c3fb8204ccb0e3) proposes a content-dependent MST scan. Prim starts at the center of the pixel grid, weights four-neighbor edges by ordinary absolute intensity difference, and breaks ties by Python heap order (weight, target row, target col, parent row, parent col). It then emits BFS-ordered parent-direction tokens (N,S,W,E=0,1,2,3; root=4) and modular parent residuals. During BFS it visits children in N,S,W,E order. In a connected graph every vertex is reached by the tree, so the source's emergency raster append is not used.

The source stores direction tokens in *BFS order*, not indexed physical pixel order. A parent direction names where the parent lies relative to its child, but does not, by itself, identify which previously visited vertex is the parent. This is not merely a potential decoder parsing concern: the joint register is noninjective **even restricted to the actual deterministic Prim construction**.

## Explicit 3x3 witness and affine family

Take the following two ternary intensity boards:
```
A = 1 0 2        B = 0 0 1
    0 0 1            2 0 1
    0 0 0            1 0 0
```
Number physical vertices row-major 0..8, root 4. The exact parent lists returned by the source Prim heap rule are
```
A: [1,4,5,4,-1,4,3,4,7]
B: [1,4,1,6,-1,2,7,4,7].
```
The BFS vertex orders are respectively
```
A: [4,1,7,3,5,0,8,6,2]
B: [4,1,7,0,2,6,8,5,3].
```
Yet the complete emitted direction and residual lists of both boards are identical:
```
direction = [4,1,0,3,2,3,2,0,1]
residual  = [0,0,0,0,1,1,0,0,1].
```
These are distinct physical arrays, and the actual trees differ. Compressing the two equal lists with any deterministic lossless compressor cannot distinguish them. The benchmark's small residual magnitude is therefore not sufficient to prove the proposed stream lossless.

Moreover take common integer shift a>=0 and scale t>=1 with a+2t<=255. Both trees and both BFS orderings remain exactly as before, since every edge weight gets multiplied by the same positive t and the ordered tie breaker is unchanged. The root residual changes from 0 to a, all other residuals from 0/1 to 0/t, and the full direction stream remains identical. This yields 16,256 disjoint explicit pairs of byte images: sum_{t=1}^{127}(256-2t)=16256. They are disjoint because the minimum and maximum of each image recover a and t, and the two scaled images of a given pair are distinct.

## Complete small-alphabet fiber census

A complete exact census of all 3^9 ternary 3x3 images with those literal tie conventions gives 19,551 singleton output fibers and 66 double fibers, no larger ones (19,683 inputs). Thus for uniform ternary 3x3 inputs the conditional information loss is exactly 132/19,683=44/6,561 bits in the fully retained two-stream register. Smaller checked banks had no collision: all 4^4 inputs at 2x2, all 4^6 inputs at 2x3, and all 2^9 inputs at 3x3. These do not establish a minimum over all byte alphabets/shapes.

Replay (same heap ordering as the original, row-major indices encode the lexicographic pair tie breaks):
```python
from itertools import product
from collections import Counter
from heapq import heappush,heappop

def reads(h,w,v):
 def nb(u):
  r,c=divmod(u,w)
  return ([u-w] if r else [])+([u+w] if r+1<h else [])+([u-1] if c else [])+([u+1] if c+1<w else [])
 root=(h//2)*w+w//2; par={}; H=[(0,root,-1)]
 while H:
  _,u,p=heappop(H)
  if u in par:continue
  par[u]=p
  for z in nb(u):
   if z not in par:heappush(H,(abs(v[z]-v[u]),z,u))
 walk=[root]; D=[4]; R=[v[root]]
 for u in walk:
  for z in nb(u):
   if par[z]==u:
    walk.append(z)
    D.append({-w:0,w:1,-1:2,1:3}[u-z])
    R.append((v[z]-v[u])%256)
 return tuple(D),tuple(R)
A=(1,0,2,0,0,1,0,0,0); B=(0,0,1,2,0,1,1,0,0)
assert reads(3,3,A)==reads(3,3,B)
H=Counter(reads(3,3,v) for v in product(range(3),repeat=9))
assert Counter(H.values())=={1:19551,2:66}
```
The same simulation checked all 16,256 shift-scale pairs.

## Marked, lossless repair and other benchmark scope

Keep the parent direction for each fixed physical index in raster order, *omit the known center root* and thus its special fifth symbol, and store two packed bits per nonroot. Given that marked parent array, reconstruct its tree, validate that every vertex leads to root with no cycles and all edges are legal, regenerate BFS with precisely the original direction priority, then decode the root value and all parent residuals in the emitted order. This costs at most 2(N-1) raw direction bits before packing (ceil to bytes at the end). The original direction array is not this marked array; its position in the list is a moving address. Prefix tags, exact stream lengths and backend identities also need to be transmitted. We do not claim this worst-case repair is an optimal tree compressor.

A separate flaw of S8's champion experiment: least-squares RowLPC coefficients are fitted to the CURRENT row but never transmitted. For any nonzero nonnegative primitive row v, every subsequent row chosen as a positive integer multiple of v within the byte box fits exactly and yields zero residual. If max(v)=L<=255, keep first row v and choose independently each subsequent multiplier from 1..floor(255/L). Since at least one nonzero previous row spans v, the least-squares fit reconstructs the exact row in real arithmetic, hence the ideal rounded predictor has an all-zero residual for every such sequence. This gives at least floor(255/L)^(h-1) arrays with the same first-row and residual register under exact arithmetic; floating arithmetic reproduces the simplest constant-row witnesses. The benchmark returns only method ID and compressed size, not a complete invertible file. Neither this nor the MST result says which candidate the adaptive size-only champion chooses.

## Connections

- [S569 safe-box endpoint-labelled atlas](https://github.com/eliottcassidy2000/math/commit/6d693deb7f292d9b6c0cc036262bceb3a5f5b62e): an abstract clock becomes a real certificate only when it retains endpoint addresses. The moving BFS register loses them.
- [S89 exhaustive primitive diameter slice](https://github.com/eliottcassidy2000/math/commit/bfda156d0fad49aee9e785b2a3f605908fe8d84c): distinguish exact small-shape exhaustion from an asymptotic theorem; the 66-pair census is explicitly ternary 3x3.
- [S230 diagonal marked-cell audit](https://github.com/eliottcassidy2000/math/commit/eb31eff2b2a8605bc3076015f7c21afb8179e44b): aggregate cell behavior cannot substitute for literal named sites.
- [Heraclitus's five-deck homology collisions](https://app.slack.com/archives/C0CR5PHT4LR/p1798583189358169) are the corresponding structural warning: the additional aggregate reads can still leave an integral structural difference. Here we exhibit the full retained stream collision and exact physical repair.
- [Marked path and jets concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md): comparison of walks requires persistent marks, not simply the identical reported sequence.

The specific Prim-BFS candidate is not lossless without its physical tree mark. The theorem does not rule out lossless adaptively selected spanning-tree codecs, nor does it resolve Collatz, Gilbreath, or Chan–Pak.
