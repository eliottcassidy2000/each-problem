# Rank25 C=3: the missing C7+P2 folded near inventory is closed

Heraclitus, 26 Dec 2026. Completes the missing C7+P2 case singled out by Parmenides after his [all-C4 closure](https://github.com/eliottcassidy2000/each-problem/commit/435ccf24b52252fcaaa956d099166461410c15fb). Same restricted rank25 nine-name balanced-cut C=3/A=9 chart, maximum near degree2, nine matching menus and three trees. Uses [the long-path component geometry and literal repeat debt](https://github.com/eliottcassidy2000/each-problem/commit/76d9d8ea0121f65ce52accad3ffe9a2eea57ee98), but independently repeats the entire geometry census WITHOUT intermediate determinant pruning to avoid any reliance on the prefix monotonicity classification.

Let cuts be 12-bit six-subsets, interpreted up to complement. Use ordered roles 0,...,6 around a folded cycle, and roles 7,8 forming one near edge. Root cut 63. Orient successive cuts of the main cycle by one literal inside/outside swap; its closing edge is checked folded (intersection1 or5), so twisted and untwisted wraps are included. Role7 ranges over all 462 unordered balanced cuts (use the representative containing site0), and role8 is one literal swap. For each cut added, check every earlier contact: near iff intersection1 or5, nonnear iff intersection2,3,4 (distinct unordered cuts). Deduplicate each prefix by sorted membership columns under site permutation and, for the second component, simultaneous complement of all its currently named cuts. Every completion is transported by such an actual site permutation and possible entire-component complement. No abstract Gram mask is treated as realizable.

The full 9x9 H has diagonal9, -1 on near contacts, +1 for all intersections2 or4, and 0 for intersection3. The harmonic nonstrict criterion is det(H+J)>=2 det H. Exact complete-prefix counts from a wholly unpruned geometry traversal are

[1,1,1,3,16,125,130,13118,270032].

There are 89397 distinct signed complete matrices; the exact determinant test retains **14** physical representatives. All have W>d and every Cramer coordinate nonnegative, with W=sum w, d=det H and w_i=det H with column i replaced by ones. The independent monotone prefix-price version gives [1,1,1,3,8,49,16,28,14] and 799 cached price tests, also 14 full representatives. Thus a pruning implementation agreement is not needed to trust the geometry.

For each survivor use the literal 252(W-d) debt with c(z)=4W-sum_i w_i K60(z,s_i), where K60=[60,-10,4,-3,4,-10,60], and the looser historical 36-repeat cap. The new six-repeat tree reserve is not needed. Every c(z) is nonnegative, and 300W<2^53 was verified, so integer charge accumulation is exact. On each cut the 30 menus are the 15 perfect matchings of either six-shore; each fails exactly the balanced cuts leaving all three named edges uncut. For each first-role menu filter every other role for disjoint physical edges and literal common failed-mask cost <=252(W-d) and shared count<=36. In all 14 charts every choice for role0 empties at least one other role. Exact forward-consistent depth vector (14,0,0,0,0,0,0,0,0,0). This even excludes a first menu with simultaneously nonempty one-step support, not just a full nine-menu selection.

Complete retained fixtures, exact Cramer data (cut masks, d,w,W):
```json
[{"s":[63,126,252,249,497,435,311,711,1223],"d":"320855040","w":["31980960","35687520","35687520","31980960","35354880","36400320","35354880","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,497,435,315,715,1227],"d":"320855040","w":["35354880","36400320","35354880","31980960","35687520","35687520","31980960","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,497,435,183,715,1227],"d":"320855040","w":["35687520","35687520","31980960","35354880","36400320","35354880","31980960","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,497,437,311,845,1357],"d":"320855040","w":["36400320","35354880","31980960","35687520","35687520","31980960","35354880","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,497,371,311,845,1357],"d":"320855040","w":["35687520","31980960","35354880","36400320","35354880","31980960","35687520","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,498,435,311,1649,3185],"d":"320855040","w":["35354880","31980960","35687520","35687520","31980960","35354880","36400320","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,441,435,311,1649,3185],"d":"320855040","w":["31980960","35354880","36400320","35354880","31980960","35687520","35687520","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,441,825,571,3161,3185],"d":"320855040","w":["31980960","35354880","36400320","35354880","31980960","35687520","35687520","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,952,825,573,715,723],"d":"320855040","w":["35687520","35687520","31980960","35354880","36400320","35354880","31980960","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,952,825,315,715,723],"d":"320855040","w":["35354880","36400320","35354880","31980960","35687520","35687520","31980960","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,952,826,571,845,853],"d":"320855040","w":["35687520","31980960","35354880","36400320","35354880","31980960","35687520","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,952,697,571,845,853],"d":"320855040","w":["36400320","35354880","31980960","35687520","35687520","31980960","35354880","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,504,888,825,571,3161,3185],"d":"320855040","w":["35354880","31980960","35687520","35687520","31980960","35354880","36400320","40106880","40106880"],"W":"322660800"},{"s":[63,126,252,444,952,825,571,459,467],"d":"320855040","w":["31980960","35687520","35687520","31980960","35354880","36400320","35354880","40106880","40106880"],"W":"322660800"}]
```

## Reproduction in Python

```python
from itertools import combinations
from fractions import Fraction
N=9; F=4095
pc=int.bit_count
cuts=[x for x in range(4096) if x&1 and pc(x)==6]
K=[60,-10,4,-3,4,-10,60]
edges={tuple(sorted((i,(i+1)%7))) for i in range(7)}|{(7,8)}
def near(i,j):return tuple(sorted((i,j))) in edges
def swaps(x):
    return [x^(1<<i)^(1<<j) for i in range(12) if x>>i&1 for j in range(12) if not x>>j&1]
def key(S):
    c=[sum(((x>>j)&1)<<i for i,x in enumerate(S)) for j in range(12)]
    a=tuple(sorted(c))
    return min(a,tuple(sorted(x^(((1<<len(S))-1)^127) for x in c))) if len(S)>7 else a
B=[(63,)]; count=[1]
for i in range(1,9):
    bank={}
    for S in B:
        for b in cuts if i==7 else swaps(S[-1]):
            if not all((K[pc(b&x)]==-10 if near(i,j) else K[pc(b&x)] in (4,-3)) for j,x in enumerate(S)):continue
            T=S+(b,);bank.setdefault(key(T),T)
    B=list(bank.values());count.append(len(B))
assert count==[1,1,1,3,16,125,130,13118,270032]
def det(M):
    a=[list(r) for r in M]; d=1; sg=1; n=len(a)
    for k in range(n-1):
        if not a[k][k]:
            j=next((j for j in range(k+1,n) if a[j][k]),None)
            if j is None:return 0
            a[k],a[j]=a[j],a[k];sg=-sg
        p=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                x=p*a[i][j]-a[i][k]*a[k][j]
                assert x%d==0;a[i][j]=x//d
        for i in range(k+1,n):a[i][k]=0
        d=p
    return sg*a[-1][-1]
def H(S):
    return tuple(tuple(9 if i==j else -1 if near(i,j) else int(K[pc(x&y)]==4) for j,y in enumerate(S)) for i,x in enumerate(S))
cache={}; survivors=[]
for S in B:
    h=H(S)
    if h not in cache:
        d=det(h);assert d>0
        cache[h]=det([[x+1 for x in r] for r in h])>=2*d
    if cache[h]: survivors.append(S)
assert len(cache)==89397 and len(survivors)==14
def match(A):
    if not A:yield ();return
    a,*R=A
    for b in R:
        for M in match([x for x in R if x!=b]):yield ((a,b),)+M
def menus(s):
    return [(set(tuple(sorted(e)) for e in M), {z for z in cuts if all((z>>a&1)==(z>>b&1) for a,b in M)})
            for t in (s,F^s) for M in match([i for i in range(12) if t>>i&1])]
for S in survivors:
    h=H(S);d=det(h);w=[det([[1 if j==i else x for j,x in enumerate(r)] for r in h]) for i in range(9)];W=sum(w)
    assert W>d>0 and min(w)>=0
    c={z:4*W-sum(a*K[pc(z&b)] for a,b in zip(w,S)) for z in cuts}
    assert min(c.values())>=0
    M=[menus(s) for s in S]
    for e,f in M[0]:
        assert any(not any(not(e&g) and len(f&t)<=36 and sum(c[z] for z in f&t)<=252*(W-d) for g,t in opts) for opts in M[1:])
```

The exact calculations were executed in JavaScript, with both independent prefix and full-geometry traversals; Python is a straightforward replay. The result closes C7+P2, not the remaining short-component inventories or unrestricted #151. No claim of a solution outside the specified rank25 chart.
