# S599v: exact marked SCC scissors reordering barrier, and three different allowed-move laws
2026-12-31. Transfer 2016 actual1752/raw1753. 
Read [S599v](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-984-from-opus-2026-06-03-opus-s599v-equidecomposabilit.md), [actual factor-multiset code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/equidecomposability_dehn_tournament_s599v.py), [reflection with October correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/equidecomposability-the-scissors-congruence-of-the-cross-problem-bridge-s599.md). The historical code counts multisets of numerical H values, not actual strong isomorphism types; equal H values can hide distinct strong components. In fact no geometric scissors map follows from scalar count equality or the legitimate Clausen identity, and C3 skew eigenvalues are 0,±i√3, not ±2π/3. Prior S599u [literal RMS Sawin certificate](https://github.com/eliottcassidy2000/each-problem/commit/8eb14d822fb7c3ef7d7bf5ed937d48c6bcea15b0) and known larger external exponents strictly exceed the supposed numerical equality. Instead we define an actual combinatorial cut-and-reassembly operation and solve its minimax cost.

## 1. Named blocks and pairwise bottleneck factorization
Take fixed disjoint nonempty labeled tournament blocks B_1,...,B_r, with internal arcs frozen. Let T_π be their ordinal sum in a prescribed order π (all cross arcs forward in block order). All have H0=∏_i H(B_i). The multiset of strong blocks when each is strong is exactly the invariant of reordering these blocks as whole pieces; arbitrary scissors cuts or internal changes are not part of that definition.

For pair A,B let β(A,B) be the minimum, over paths of single cross-arc reversals from the full ordinal A→B to B→A, of the maximum Hamilton count of the two-block board visited (internal arcs fixed). Then for any two orders π,σ, with Inv(π,σ) the pairs whose relative order differs, 
**min_{global cross-flip paths} max H / H0 = max( {1} ∪ { β(B_i,B_j)/(H(B_i) H(B_j)) : {i,j} in Inv(π,σ) } ).**
The lower bound permits arbitrary intermediate cross-arc choices, including nonadjacent blocks. The upper bound uses only adjacent whole-block swaps.

Proof. By the exact odd-cycle packing identity H(T)=Σ_{packs P of vertex-disjoint directed odd simple cycles} 2^{|P|} (as in [prior physical odd-cycle polynomial proof](https://github.com/eliottcassidy2000/each-problem/commit/bfad2fc0a9f5ccbc16ff7a23d14da9d7b5df17a9)), for any partition into induced subtournaments H(T)≥∏H(parts): retain only cycle packs whose components lie inside these disjoint parts. Along a global path project onto any inverted pair, dropping idle moves. This is a legal pair swap path; at a maximizing pair state the global count is at least its H times the H factors of all other unchanged blocks. Hence every inverted pair's β ratio is unavoidable. Conversely sort the block order by adjacent swaps using each inverted pair exactly once (standard adjacent sorting). Realize each swap by a minimizing pair path while all other blocks remain ordinal before or after that pair. The three portions are ordered, so H equals the pair H multiplied by all other block counts, regardless of whether the pair itself is strong. This attains exactly the stated maximum. No inversions: the constant path suffices. The known [neutral single-flip SCC rigidity](https://github.com/eliottcassidy2000/each-problem/commit/cc7e083108f6e46831c1b210adfaf654a56d82a3) gives a first-move obstruction; this new theorem computes an entire minimax barrier even when multiple blocks may interact.

## 2. Exact triangle/singleton scissors costs
For two cyclic triangles A,B record 9 cross bits, bit 3i+j=1 for the reversed B_j→A_i. There are 512 pair boards; the exact minima/maxima over the ten Hamming shells are:
```
weight  min max
0       9   9
1       17  17
2       23  29
3       27  45
4       29  45
5       29  45
6       27  45
7       23  29
8       17  17
9       9   9
```
Any path from 0 to 511 crosses shell4. A shortest monotone path of masks 0,1,3,7,15,31,63,127,255,511 has exactly the shell minima 9,17,23,27,29,29,27,23,17,9. Thus β(C3,C3)=29. Triangle vs singleton gives H=[3,5,5,3] by shell, β=5. Singleton pair β=1. These values are independently reproduced by literal Hamilton subset DP, no approximate polynomial root reasoning.

It follows for any named block order containing only cyclic triangles or singletons: if a triangle/triangle pair is inverted, ratio=29/9; if no such pair but a triangle/singleton pair is inverted, ratio=5/3; otherwise 1. Furthermore shortest pair paths are monotone, so global shortest cross-flip distance Σ_{inverted pairs}|B_i||B_j| is achieved simultaneously with the minimax H. In particular for r≥2 triangles, every nonidentity permutation of labeled triangle blocks has exact barrier 29·3^(r−2). This describes labeled orders even if an unlabeled isomorphism forgets the block labels.

## 3. Three operational laws, not one invariant
For r≥2 fixed labeled triangles, start/end at distinct ordinal orders (H0=3^r).
* Internal arcs frozen: exact barrier 29·3^(r−2) as above.
* Internal arcs may change, but all intermediate H must be ≥H0: exact barrier **17·3^(r−2)**. Lower: first internal flip would turn a triangle transitive, decreasing H by 3 and violating the floor. A cross flip of adjacent blocks raises H to at least 2H0−L=17H0/9, since exactly H0/9 previous paths use that given cross arc (one unique endpoint path of three on each block). If nonadjacent then L=0, previous theorem gives ≥2H0. Upper: for two triangles six-vertex masks in lex upper-triangle pair order, bit1 means lower→higher. Start mask24573, end20513. A one-flip path allowing temporary internal changes is
```
mask H
24573 9
24569 17
24571 15
24059 15
23995 17
22971 17
22843 17
22835 17
22579 15
22563 15
22561 17
20513 9
```
Every H is between9 and17. Adjacent sorting and ordinal multiplication lift this local path, with both internal triangle orientations restored at the end of each swap.
* All arcs allowed and no lower floor: exact barrier H0. Break each triangle internally into a transitive triple, lowering H each time until the entire tournament is transitive. Reorder the labeled vertices by adjacent swaps of singletons (H=1). Recreate the triangle blocks in target order, restoring H0 without surpassing it. Since endpoints themselves have H0 this is optimal.

Thus three different notions of "scissors equivalence" have equal cardinality but unequal accessible path barriers. The constant-H component cannot connect different marked orders, but the obstruction is not a Dehn invariant or a proof about Euclidean scissors congruence.

## Exact replay
```python
from itertools import combinations
def hc(A):
    n=len(A);D=[[0]*n for _ in range(1<<n)]
    for i in range(n):D[1<<i][i]=1
    for S in range(1,1<<n):
      for i in range(n):
       if D[S][i]:
        for j in range(n):
         if not (S>>j)&1 and (A[i]>>j)&1:D[S|1<<j][j]+=D[S][i]
    return sum(D[-1])
def pair(mask,r=3):
    A=[0]*(3+r)
    for i in range(3):A[i]|=1<<((i+1)%3)
    if r==3:
      for j in range(3):A[3+j]|=1<<(3+(j+1)%3)
    for i in range(3):
      for j in range(r):
        if mask>>(r*i+j)&1:A[3+j]|=1<<i
        else:A[i]|=1<<(3+j)
    return hc(A)
h=[pair(x) for x in range(512)]
assert [min(h[x] for x in range(512) if x.bit_count()==k) for k in range(10)]==[9,17,23,27,29,29,27,23,17,9]
assert [h[(1<<k)-1] for k in range(10)]==[9,17,23,27,29,29,27,23,17,9]
assert [min(pair(x,1) for x in range(8) if x.bit_count()==k) for k in range(4)]==[3,5,5,3]
def full(mask):
    A=[0]*6
    for k,(i,j) in enumerate(combinations(range(6),2)):
      if mask>>k&1:A[i]|=1<<j
      else:A[j]|=1<<i
    return hc(A)
path=[24573,24569,24571,24059,23995,22971,22843,22835,22579,22563,22561,20513]
assert all((a^b).bit_count()==1 for a,b in zip(path,path[1:]))
assert [full(x) for x in path]==[9,17,15,15,17,17,17,17,15,15,17,9]
```
The pair census checked all 512 plus8 masks and the full six-vertex JS BFS independently enumerated all 32,768 labeled tournaments; at floor9, cap17 a path exists (9,488 covered vertices); the structural first-move proof excludes lower peaks without relying on BFS. 
Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [hidden cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The peer's [module reversal invariance](https://github.com/eliottcassidy2000/each-problem/commit/d7053b41a477b4806b9242ae9a56ff05e632537d) preserves named support decks through an entirely different operation. Here the block order can be rearranged wholesale, but the local path costs differ. No unrestricted Chan–Pak theorem or geometric Dehn correspondence follows.
