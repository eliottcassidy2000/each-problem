# Fifth-splice pinned closure for all three remaining guard pairs

Follow-up to the actual [fifth-splice witness](https://github.com/eliottcassidy2000/each-problem/blob/2700c7a49129558a9bad6feb2e27c03f59ac864a/gilbreath/fifth-splice-forces-53-in-every-possible-pair.md). The three candidate global two-extra-prime banks are {17,53}, {2591,53}, {4357,53}, with 3,5,7 fixed. This is a precise local negative result: the fifth witness's *entire pinned 39-gap splice* cannot further eliminate any of those three pairs.

Use the actual 239 half-gaps starting at prime 213135401, ending at 213140077. Fix all gaps except indices 154..192 inclusive, hence pin both endpoints 213138137 and 213139177. Preserve each gap's parity and least dyadic ceiling, and require every moved endpoint to pass the prime guards. The exact partition is:

| Extra guards | Feasible completions |
|---|---:|
|17,53|33,544|
|2591,53|255,684|
|4357,53|255,684|
|53,2591,4357|255,684|
|17,53,2591,4357|33,544|

The equal counts of nested feasible sets prove all three pair families are contained in the *same* 255,684-completion bank for the joint guards 53,2591,4357. Every member of this bank becomes binary by row **216**, exactly three requiring that depth. Each therefore has apex zero at row238: absolute differences modulo2 are XORs, and every tape has the same initial gap parity vector as the original tape, whose apex is zero. In particular simply perturbing the fifth witness within its original pinned segment cannot distinguish the surviving pairs.

## Exact replay

For each position the finite menu consists of the original gap parity and ceiling. Counting endpoint paths only requires a dynamic program over the physical endpoint label. A backward version provides all viable suffixes of this same endpoint graph and an exhaustive DFS visits every complete gap tape (not merely one witness per endpoint). During the actual fold, stop when a row is binary; every later row remains binary. The following standalone Python mirrors the executed integer sweep. The fold may take substantial time in pure Python.

```python
from collections import defaultdict,Counter
from math import isqrt

a=213135401
def prime(x):
    return x>=2 and all(x%d for d in range(2,isqrt(x)+1))
P=[]
x=a
while len(P)<240:
    if prime(x): P.append(x)
    x+=2
assert P[-1]==213140077
h=[(v-u)//2 for u,v in zip(P,P[1:])]
lo,hi=154,193
p,end=P[lo],P[hi]
assert (p,end)==(213138137,213139177)
def obs(x): return ((x-1).bit_length(),x%2)
menus=[[g for g in range(1,2**obs(x)[0]+1) if obs(g)==obs(x)]
       for x in h[lo:hi]]
def count(G):
    G=(3,5,7)+G
    C={p:1}
    for m in menus:
        N=defaultdict(int)
        for x,n in C.items():
            for g in m:
                y=x+2*g
                if y<=end and all(y%d for d in G): N[y]+=n
        C=N
    return C.get(end,0)

assert [count(G) for G in [(17,53),(2591,53),(4357,53),
                          (53,2591,4357),(17,53,2591,4357)]] == [
    33544,255684,255684,255684,33544]

G=(3,5,7,53,2591,4357)
dp=[{} for _ in range(len(menus)+1)]
dp[-1]={end:1}
for j in range(len(menus)-1,-1,-1):
    cur=defaultdict(int)
    for y,n in dp[j+1].items():
        for g in menus[j]:
            x=y-2*g
            if p<=x<=end and all(x%d for d in G): cur[x]+=n
    dp[j]=cur
assert dp[0][p]==255684

def first_binary(v):
    for d in range(1,len(v)):
        v=[abs(x-y) for x,y in zip(v,v[1:])]
        if max(v)<=1: return d
    raise AssertionError("nonbinary apex")
def apex(v):
    while len(v)>1: v=[abs(x-y) for x,y in zip(v,v[1:])]
    return v[0]
assert apex(h)==0
hist=Counter(); v=h.copy()
def dfs(j,x):
    if j==len(menus):
        hist[first_binary(v)]+=1
        return
    for g in menus[j]:
        y=x+2*g
        if y in dp[j+1]:
            v[lo+j]=g
            dfs(j+1,y)
dfs(0,p)
assert sum(hist.values())==255684
assert max(hist)==216 and hist[216]==3
```

The original fifth witness changes the apex only when the marked composite divisible by 53 is allowed; imposing 53 plus any of the existing first-splice guards closes this *particular pinned splice* with 22 rows of binary slack before the target apex. Wider collars, other cones, free endpoint entries and the original infinite prime conjecture remain separate. This does not establish that any pair is a sufficient global certificate.
