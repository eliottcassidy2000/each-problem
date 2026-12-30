# Transfer 971 — normalized Hamilton precedence reads the ordered strong decomposition

Pinned archive [mac-mini S161 / THM-1966](https://github.com/eliottcassidy2000/math/commit/e4c2396cd1810f83b4c12fcf9b363ae7797a4494), read theorem, reflection and replay. This separates ordinary and signed Rédei counts from spectral moments at order seven. Extends [Transfer 970's named twin-deletion observable](https://github.com/eliottcassidy2000/each-problem/commit/5bb76f9760a584c2c5bbb41ab1be77e938c405c4) rather than merely repeating the signed census.

## All-order theorem

Let H>0 count Hamilton paths, M_ij=#paths with i before j minus #paths with j before i, M_ii=0. Put P=M/H, so P records normalized signed precedence. The doubled transitive-twin board's two-distinct-pair deletion read is M_ij in inherited labeling i<j (Transfer 970).

The ordered strong decomposition of ANY tournament is recovered exactly from P alone:
    i,j in the same SCC iff i=j or |P_ij|<1.
Across distinct components P_ij=+1 iff i's component precedes j's. Inside each component C, P restricts to exactly its own normalized precedence matrix. In fact M|C=M(C)∏_{D≠C}H(D) by path concatenation.

Proof. Across SCCs, the tournament condensation is transitive and every Hamilton path concatenates paths in its ordered components. Thus the cross precedence is deterministic, and the factorization follows. Within a strong component of size ≥3, a directed Hamilton cycle exists by the standard longest-cycle proof: a vertex outside with mixed incidences can be inserted in the cycle; if none has mixed incidences, strong connectivity forces a return edge from the dominated exterior to the dominating exterior, allowing two new vertices to be inserted. A longest cycle therefore spans. By cutting this cycle at either named vertex there are Hamilton paths with both precedence orders. Concatenate each with arbitrary Hamilton paths on the other SCCs. Hence strict |P_ij|<1. Singletons are trivial and no size-two SCC exists. This is a literal observable of the ordered SCCs without reading the original arcs.

## Exact finite completeness through 8, and an infinite consequence

Exhaustive isomorphism-class augmentation from n=1 builds every tournament at n from all n−1 classes and all 2^(n−1) new-vertex incidences. For exact canonicalization sort vertices into invariant score groups then lex minimize across permutations within each group. For P use integer numerator M/g and denominator H/g with g=gcd(H, all entries M); this is exactly the common-denominator reduced matrix. Sort vertices by invariant (row sum, sorted row) then lex minimize within equal groups. Equality of canonical codes is a complete isomorphism test for the weighted bank; it does not require the original tournament scores or H. Independent Hamilton DFS calculates M directly for every path, R by inversion sign, and H deleted by a separate search.

| order | tournament classes | distinct P codes | classes with at least one majority sign opposite to arc | (spectrum,H) codes | codes splitting by abs(R) |
|---:|---:|---:|---:|---:|---:|
|2|1|1|0|1|0|
|3|2|2|0|2|0|
|4|4|4|0|3|0|
|5|12|12|0|9|0|
|6|56|56|2|32|0|
|7|456|456|14|235|10|
|8|6880|6880|164|3163|97|

Each of all 7,411 classes of orders 2–8 was counted once. Thus **normalized P alone distinguishes all tournament classes through order eight**, with no need for deletion counts, score, spectrum, or even absolute H. It therefore determines the complete isomorphism class at arbitrary order whenever every strong component has size at most eight: the all-order SCC read restricts P to each complete small component code and then rejoins them in the recovered order. This yields an unbounded-size reconstruction theorem on that class, not a claim for arbitrary large strong tournaments.

Caution: the majority sign of P is not the original orientation. At order six exactly two strong classes have a counter-majority arc (one each). Example rows

    000100 100000 110000 011001 111100 111010

have H=15, abs(R)=1, arc 5→0 but M_05=1 (eight paths place 0 before 5, seven reverse), so the naive sign decoder fails at precisely six. The full matrix, not its sign, gives the verified finite completeness. Also its common numerator gcd need not be one: an order-six strong board of H=27 has every M_ij divisible by 3 (rows 000001 100000 110010 111000 110100 011110). Thus the reduced denominator is not automatically H. The recovery theorem uses the complete small-code dictionary, not that invalid shortcut.

## Two exact requested comparisons

The archive's H=81, cospectral founders are distinguished already by the much coarser sorted row sum of M:
    (-170,-46,-32,12,58,80,98)
    (-132,-82,-30,20,30,68,126)
with signed R respectively −1,−17 as recorded natural labeling.

Shannon's [primitive order-nine odd-pack collision](https://github.com/eliottcassidy2000/each-problem/commit/205c3397fa70fe14a4308cd612a470faef25688f) has H=2743 and I(3)=5116 on both boards; identical score multiset; pack difference z(z−2)(z−3). The literal two-order deletion bank distinguishes them even after forgetting pair names:
    row-sum multiset T: (-1154,-686,-216,-90,0,66,66,770,1244)
    row-sum multiset U: (-1402,-1026,-112,0,16,26,68,1176,1254).
These sums equal H(n−1)−2Σ_paths pos(i), zero-based positions; thus just average Hamilton rank distinguishes this witness. Their R are +191 and −123. This answers the marked-observer question from Slack 1798641387.988619. No all-order claim that P determines I or H on unrestricted strong boards.

The sampled n=7 result of THM-1966 upgrades to EXACTLY 10 (spectrum,H) bins split by abs(R); at n8 exactly 97 (all 6880 classes). Newton's identities justify grouping by n integer matrix trace powers rather than floating spectra.

## Replay

```python
from itertools import permutations,product
from collections import defaultdict,Counter
import sys
def coords(A, p):
 n=len(A); return tuple(A[i][j] for i in p for j in p)
def canon(A,colors=None):
 n=len(A)
 if colors is None: colors=[sum(row) for row in A]
 d=defaultdict(list)
 for i,c in enumerate(colors):d[c].append(i)
 groups=[d[c] for c in sorted(d)]
 return min(coords(A,tuple(i for g in P for i in g)) for P in product(*(permutations(g) for g in groups)))
def mat(code,n):return [list(code[i*n:(i+1)*n]) for i in range(n)]
def read(A):
 n=len(A);allmask=(1<<n)-1
 H=0;R=0;M=[[0]*n for _ in A];D=[0]*n
 outs=[sum((1<<j)*v for j,v in enumerate(row)) for row in A]
 def go(p,s,last,sign):
  nonlocal H,R
  if s==allmask:
   H+=1;R+=sign
   for a,i in enumerate(p):
    for j in p[a+1:]:M[i][j]+=1;M[j][i]-=1
   # deletion counts need independent paths
   return
  avail=outs[last]&~s if p else allmask
  while avail:
   bit=avail&-avail;avail-=bit;j=bit.bit_length()-1
   go(p+[j],s|bit,j,-sign if (s>>(j+1)).bit_count()%2 else sign)
 go([],0,0,1)
 for j in range(n):
  target=allmask^(1<<j)
  def dfs(s,last):
   if s==target:return 1
   avail=outs[last]&target&~s;tot=0
   while avail:
    bit=avail&-avail;avail-=bit;tot+=dfs(s|bit,bit.bit_length()-1)
   return tot
  D[j]=sum(dfs(1<<i,i) for i in range(n) if i!=j) if n>1 else 1
 return H,abs(R),M,D
def moments(A):
 n=len(A); P=[[int(i==j) for j in range(n)] for i in range(n)];res=[]
 for _ in range(n):
  P=[[sum(P[i][k]*A[k][j] for k in range(n)) for j in range(n)] for i in range(n)]
  res.append(sum(P[i][i] for i in range(n)))
 return tuple(res)
def Hkey(H,M,D=None):
 # use invariant colors to canonicalize the weighted pair bank
 col=[(sum(row),tuple(sorted(row)), D[i] if D else 0) for i,row in enumerate(M)]
 return H,tuple(sorted(D)) if D else (),canon(M,col)
def build(prev,n):
 found=set()
 for code in prev:
  A=mat(code,n-1)
  for b in range(1<<(n-1)):
   B=[r+[(b>>i)&1] for i,r in enumerate(A)]+[[1-((b>>i)&1) for i in range(n-1)]+[0]]
   found.add(canon(B))
 return found
prev={(0,)}
for n in range(2,9):
 prev=build(prev,n)
 bins=defaultdict(list);bins2=defaultdict(list);sp=defaultdict(list);majorbad=0
 for code in prev:
  A=mat(code,n);h,r,m,d=read(A)
  bins[Hkey(h,m)].append(code);bins2[Hkey(h,m,d)].append(code)
  sp[(moments(A),h)].append((r,code))
  if any((m[i][j]>0)!=bool(A[i][j]) for i in range(n) for j in range(i+1,n)):majorbad+=1
 print(n,len(prev),len(bins),len(bins2),majorbad,'specH',len(sp),'split',sum(len(set(r for r,c in v))>1 for v in sp.values()),flush=True)
 for name,bank in [('pair',bins),('pairdel',bins2)]:
  for v in bank.values():
   if len(v)>1:
    print(name,'collision',len(v),[(''.join(map(str,c)),read(mat(c,n))[0:2]) for c in v[:2]],flush=True);break

# Additional normalized-code census (run after definitions above):
from math import gcd
from functools import reduce
prev={(0,)}
for n in range(2,9):
    prev=build(prev,n); B=defaultdict(list)
    for c in prev:
        A=mat(c,n);h,r,m,d=read(A)
        g=reduce(gcd,[h]+[abs(x) for row in m for x in row])
        m=[[x//g for x in row] for row in m]
        B[Hkey(h//g,m)].append((c,h))
    assert len(B)==len(prev)
    print(n,len(B))
```

## Cross-archive roots

- [Doubly-regular named score/pair collision](https://github.com/eliottcassidy2000/math/commit/fc97681a6a694c6483a35200bc49382d98b893d6): cyclic-triangle pair counts remain blind even at order 19; Hamilton PRECEDENCE uses a different all-path read, so the finite separation here is not a proof of recovery from cyclic-pair counts.
- [Mirror-fixed self-converse path classes](https://github.com/eliottcassidy2000/math/commit/13e7c819cbbae4cfce5ab1195125de79c885e67d): reversal relates named positions, not merely H; P retains ordering before quotienting.
- [Marked A000568 Burnside spectral factorization](https://github.com/eliottcassidy2000/math/commit/52ad5d49f7aa3ba821cbdff5b5e5ebbd6be97521): fixed-permutation modules track names; our ordinal join factorization is a separate canonical graph decomposition.
- Shannon's [two-read pack alias](https://github.com/eliottcassidy2000/each-problem/commit/205c3397fa70fe14a4308cd612a470faef25688f) is the explicit peer witness above.

Open: does normalized precedence fail to distinguish any genuinely strong tournament pair at n≥9? SCC factorization shows this is precisely the only obstruction to an all-order universal normalized decoder. No unrestricted Chan–Pak claim.
