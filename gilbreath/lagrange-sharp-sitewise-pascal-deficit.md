# Exact stability constant at every site of an absolute-difference cone

For k≥1 let a_0,…,a_k ∈ [0,M], M>0. Apply adjacent absolute differences k times and write the apex as M−d. Put B(n)=binom(n−1,⌊(n−1)/2⌋) for n≥1. Then

    min(a_j, M−a_j) ≤ B(max(j,k−j)) d,      0≤j≤k.

**Each constant is sharp**, even on integer words with d=1 when M can vary. Thus the [Pascal tail obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1d3f40878154009d1c519818630707065cf910ae) is worst possible at the edge. The exponent in the middle is only half as large. The estimate applies at every row in a larger difference diagram with any valid cap M.

## Proof: follow the larger child, but charge its sibling only once

Write e(x)=dist(x,Mℤ). If p=|x−y|, then e(y)≤e(x)+e(p) by the triangle inequality modulo M. Descend from the apex, always following the larger child (break ties arbitrarily), labeling the choices L,R. At step i let the new spine deficit be d_i and the smaller sibling value h_i. Then

    d_0=d,    d_{i−1}=d_i+h_i,    d_i,h_i≥0.

All bounds below are for distances, not for unsigned values. On the right of the spine, list the distances from nearest to farthest. After ℓ L's and r R's its length is ℓ. If the old list is bounded by v, the next list is bounded by

* L: prefix sums of (h_i,v_1,…,v_ℓ);
* R: prefix sums of (d_i,v_1,…,v_ℓ), dropping the first result.

Indeed, for L the first neighbor is the smaller sibling; for R the spine itself starts the sum. The old row supplies the intervening differences in order. The left list is the mirror rule.

Consider the rightmost position after n steps. If there were no L's it is the spine, with distance ≤d. Otherwise in **reverse** order (from the far edge inward), the old part undergoes one suffix sum, with a zero appended on L. The injection h_i on L or d_i on R adds a constant on the entire new list of length ℓ_i, the number of L's so far. A unit injected at step i contributes at the end to the outermost position exactly

    binom(n−i+ℓ_i−1, ℓ_i−1) = binom(n−r_i−1, ℓ_i−1)

in this majorant, by repeated summation; a zero-length list contributes zero. Here r_i=i−ℓ_i. Later padding at the inner end does not affect the contribution.

By linearity split the original d into nonnegative packets h_1,…,h_n,d_n. One unit of such a packet contributes at every R strictly **before** it is spent, and also at the spending step if that is L. The unspent packet contributes at all R's.

At state (ℓ,r), ℓ+r<n, the remaining outermost contribution of a live unit is at most

    P(ℓ,r)=max_{ℓ≤b≤n−r−1} binom(n−r−1,b).

Use zero for an empty range and at terminal states. Prove backwards. Spending on L gives binom(n−r−1,ℓ), and continuing on L only narrows the maximum. Spending on R gives zero. For a continuing R with ℓ=0 there is no injection and the maximum cannot increase. With ℓ≥1 put N=n−r−1. The bound needed is

    binom(N−1,ℓ−1) + max_{b≥ℓ} binom(N−1,b) ≤ max_{b≥ℓ} binom(N,b).

For ℓ=N this is 1≤1; otherwise take a maximizing b on the left closest to ℓ. Unimodality gives binom(N−1,b−1)≥binom(N−1,ℓ−1), then Pascal's rule applies. This proves the endpoint bound P(0,0)=B(n).

For a site j **right of the final spine**, discard the k−j outermost entries of the right list at every stage (empty if too short). Until the (k−j+1)-st L nothing remains. From that step onward these truncated lists obey the very same prefix recursions, since the removed entries are the farthest ones. They start empty, use at most j steps, and their starting deficit is at most d. The final outermost retained site is j, so its bound is B(j)d. Left of the spine use reflection and B(k−j)d. On the spine use d. This proves the result.

## Sharpness and the bucket test

For j≥k−j choose s=⌊(j−1)/2⌋, a_0=M=2^(k+1), a_i=binom(i−1,s) for i≥1. The tail takes ordinary forward differences by Pascal's rule, so its left edge contributes exactly one unit at stage s and nothing at the other stages. The apex is M−1, and a_j=B(j) is below M/2. Reflect for the other half. The extremizer may depend on j.

For independent row marks A_j⊂[0,M], any completion with apex ≥M−D requires each A_j to meet the two end intervals of radius B(max(j,k−j))D. More sharply, try a possible spine leaf i, requiring a_i≥M−D, using B(k−j) to its left and B(j) to its right. A prefix and a suffix scan test all i in linear time given constant-time interval queries. Failure excludes the near-cap apex without recovering the letters. Passing is **not** sufficient: a constant word at M passes at D=0 but its apex is zero. Unlike exact extreme survival this is a rejection test, not a binary evolution rule. No assertion on prime gaps beyond application to windows with the specified marks.

## Replay

The independent distance-list check tests all 212,992 path and spending choices through depth 13. The physical check tests 1,384,204 full rows; the equality construction is checked at every site through depth 64.

```python
from itertools import product,accumulate
from math import comb

def B(j):return comb(j-1,(j-1)//2) if j else 1
n=0
for k in range(1,14):
 for p in product('LR',repeat=k):
  for v in range(k+1):
   e=[];f=[]
   for i,c in enumerate(p):
    if c=='R':e,f=f,e
    e=list(accumulate([int(v==i)]+e))
    f=list(accumulate(f,initial=int(i<v)))[1:]
    if c=='R':e,f=f,e
   w=f[::-1]+[int(v==k)]+e
   assert all(x<=B(j if j>len(f) else k-j) for j,x in enumerate(w))
   n+=1
print('rays',n)
n=0
for M,k0 in [(2,9),(3,7),(4,6),(5,6),(6,5),(7,5),(8,4),(11,4)]:
 for k in range(1,k0+1):
  for w in product(range(M+1),repeat=k+1):
   a=w
   for _ in range(k):a=[abs(x-y) for x,y in zip(a,a[1:])]
   d=M-a[0]
   assert all(min(x,M-x)<=B(max(j,k-j))*d for j,x in enumerate(w))
   n+=1
print('rows',n)
for k in range(1,65):
 M=2**(k+1)
 for j in range(k+1):
  i=max(j,k-j)
  s=(i-1)//2
  a=[M]+[comb(z,s) for z in range(k)]
  if j<i:a=a[::-1]
  assert a[j]==B(i)
  for _ in range(k):a=[abs(x-y) for x,y in zip(a,a[1:])]
  assert a==[M-1]
print('sharp')
```
