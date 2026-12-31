# Gilbreath: zero additional source-value bits on the 8,192 half-gap panel

**Finite robustness theorem.** Keep the exact side information of the [transient erasure panel](https://github.com/eliottcassidy2000/each-problem/commit/be81e5e4ce28714dfa607824761b217e552623a5): 8,192 half-gaps x starting at 3→5, least rounded dyadic upper buckets clipped at 36, and one parity per site. The raw within-bucket index cost is 5,309 bits. Do not supply any site list, any within-bucket index, or any later prime position. Instead impose the necessary prime condition that 3+2Σ_{j≤i}x_j is never divisible by 3. Then **every** compatible positive integer tape has binary leading column, and row 72 is entirely binary. Row 71 cannot replace 72. If in addition the partial positions after 5 avoid multiples of 5, row 64 is entirely binary, and 63 cannot replace 64. This uses zero extra source-value queries and no erasure advice. It still requires the original bucket/parity side information.

The numbers of compatible tapes are respectively strictly between 2^1746 and 2^1747 and between 2^479 and 2^480. These need not be prime sequences; the compiler uses no primality or consecutivity check beyond the stated restrictions. The actual prime tape belongs to both languages. It follows that the first 8,193 positive-depth leading entries on the corresponding original prime panel are all 1: the original first-difference row is (1,2x₀,…), and |1−2h|=1 for h∈{0,1}. This is not an estimate at unbounded prime depth.

## Two exact finite-state passes

Write P₀=3 and P_{i+1}=P_i+2x_i, M=3 or 15. The first pass stores every reachable residue P_i mod M and every legal edge labelled by an allowed value at i. For M=15 the first edge is exempt, since x₀=1 fixes P₁=5. The other endpoints must be units. Sweep backwards, deleting only edges with no completion to a terminal residue. Because future legality depends only on the residue and index, every retained path prefix has a full extension. No future difference or wall predicate is used for this pruning.

For the second pass, after a prefix store its residue and the last entry in each existing absolute-difference row of orders 0 through R−1. Appending an allowed h makes a new column r, with r₀=h, r_{j+1}=|r_j−old_j|. The last produced cell is exactly the leading cell for i<R and exactly a row-R cell thereafter. Check it and discard only the row-R value. Identical new states merge, **adding** the counts. Induction on prefix length proves exactness; no linear superposition of interacting patches is assumed. If all checks pass then all subsequent rows are binary, since differences of binary entries are binary.

| M | R | Peak states | Sum of state counts after letters | Terminal states | Distinct right ends failing row 64 | First right end attaining last nonbinary row |
|---|---|---|---|---|---|---|
| 3 | 72 | 16,764 | 519,263 | 24 | 12 | 1075 at row 71 |
| 15 | 64 | 331 | 23,875 | 4 | 0 | 6002 at row 63 |

Ends are zero based. A nonbinary cell here is an actual witness in the relaxed language because every retained residue path extends. An entirely binary row would stay binary forever, proving sharpness of the two reset orders for their respective languages. Mod 3 alone does not force the specific row-64 certificate, despite forcing the requested leading predicate.

This changes the feasible set relative to the [additive-superposition benchmark](https://github.com/eliottcassidy2000/each-problem/commit/03277501ffe870e56c12e83b8f3ebfcb2eefd9cd): it exploits dependence forced by actual primes, not robustness under arbitrary independent bucket choices. No supplied primality oracle is used by audit. The sieve in source() only generates the published test fixture, after which audit sees V alone. The state count can grow rapidly on other panels.

## Exact replay (Python 3)

```python
N=8192
def source():
 b=bytearray(100000);p=[]
 for i in range(2,len(b)):
  if not b[i]:
   p.append(i)
   if len(p)==N+2:break
   for j in range(i*i,len(b),i):b[j]=1
 x=[(u-v)//2 for u,v in zip(p[2:],p[1:])]
 assert len(x)==N and max(x)==36
 return x
def options(z):
 c=min(36,1<<((z-1).bit_length()))
 return tuple(i for i in range(33 if c==36 else c//2+1,c+1) if (i-z)%2==0)
def bits(S):return sum((len(v)-1).bit_length() for v in S)
from collections import defaultdict
from math import prod,gcd
def audit(V,w,R):
 M=prod(w)
 states=[{3%M}]
 edges=[]
 for i,t in enumerate(V):
  a=[(u,h,(u+2*h)%M) for u in states[-1] for h in t
     if (i==0 and 5 in w) or gcd(u+2*h,M)==1]
  edges.append(a);states.append({v for u,h,v in a})
 for i in reversed(range(len(V))):
  edges[i]=[(u,h,v) for u,h,v in edges[i] if v in states[i+1]]
  states[i]={u for u,h,v in edges[i]}
 C={(3%M,bytes()):1}
 peak=nodes=0;last=(-1,-1);wall=[];bad64=[]
 for i,edges_i in enumerate(edges):
  D=defaultdict(int); el=defaultdict(list)
  for u,h,v in edges_i:el[u].append((h,v))
  for (u,d),m in C.items():
   for a,v in el[u]:
    r=bytearray([a])
    for k in d:
     a=abs(a-k)
     r.append(a)
    if a>1:wall.append(i) # leading cell until i=R, then the row-R cell
    if len(r)>64 and r[64]>1:bad64.append(i)
    for j in range(len(r)-1,last[0],-1):
     if r[j]>1:
      last=(j,i);break
    D[(v,bytes(r[:R]))]+=m
  C=D
  peak=max(peak,len(C));nodes+=len(C)
  assert peak<=75000
 c=sum(C.values())
 assert c & (c-1)
 print(w,R,last,len(wall),len(set(bad64)),peak,nodes,len(C),(c-1).bit_length())
 assert last[0]==R-1 and not wall and (c-1).bit_length()==(480 if R==64 else 1747)
x=source();V=list(map(options,x))
assert V[0]==(1,) and bits(V)==5309
for w,R in [((3,5),64),((3,),72)]:
 audit(V,w,R)
```
