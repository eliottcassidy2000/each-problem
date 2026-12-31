# All Hamilton counts on the AP diameter cube in linear output cost

Use the [AP phase chart](https://github.com/eliottcassidy2000/each-problem/commit/f14ef251a1152a66d4984cb8543a60507dc93877), with 1,…,2m+1 on the circle of circumference 2m+2 and every short clockwise arc. In order i=1,…,m let bit 0 orient the antipodal pair from i+m+1 to i (regular choice), and 1 reverse it. H counts directed Hamilton paths.

**Result.** The list of all 2^m counts costs O(2^m) integer operations in a prefix traversal, even without quotienting by symmetry. The first 12 cubes show no H collision beyond isomorphism and converse. That last statement is finite, not extrapolated.

## Signed path-cover states

Read the pairs successively. In each pair the lower label has sign 0 and the upper sign 1. Read them in the order (0,1) for bit 0 or (1,0) for bit 1. End with the singleton m+1 of sign 0. An earlier letter beats a later one exactly when signs agree: for distinct pairs this is the short-arc rule, within a pair it is the choice of bit. Thus this is a switching of a transitive board.

Maintain counts of unordered covers of the processed vertices by nonempty disjoint directed paths, indexed by the four numbers q_ab of components with start sign a and end sign b. When reading a new sign s, choose:
* no incoming edge or a component ending at s;
* no outgoing edge or a component starting at 1−s.

Use distinct components if both are chosen. Delete the selected components and insert their concatenation through the new vertex. The multiplicity for types i,j is q_i(q_j−[i=j]), with omitted factors for omitted choices. In particular no component is closed into a cycle. Removing the last processed vertex uniquely recovers the choices, so every cover is counted exactly once. Start empty, finish by summing states of total one.

With r letters still to read discard states with more than r+1 components: every step can reduce the number by at most one. Thus there are at most binom(r+5,4) surviving states and at most nine transitions per state. A single leaf has polynomial cost. Share a prefix between all leaves below it. At i complete pairs there are 2^i prefixes, r=2(m−i)+1. Even allowing the intermediate half-pair, the sum is O(2^m Σ_{j≥0}(j+1)^4/2^j)=O(2^m). A dense array indexed by four integers up to r+1 suffices for this worst-case bound. Depth-first stack O(m^5) integers apart from outputs; the code uses sparse dictionaries. Each integer has O(m log(m+1)) bits, since every cover is represented by a permutation with cuts. The cost concerns listing results, not sorting or arbitrary-precision unit time. For a marginal change at one bit, subtract the two corresponding pair transfers between a shared prefix vector and suffix functional. For any fixed raw moment one can instead use the tensor power of each pair transfer and sum the two powers at each position, polynomial in m at fixed moment order.

## Exact quotient

In the completed tournament the high-score vertices (m+1) are the lower endpoints of the reversed pairs. The low-score vertices (m−1) are their upper endpoints. Each set is transitive, in increasing label order. Match them by rank and undo the reversals. This intrinsically recovers the regular carousel, whose automorphisms are precisely rotations: the first vertex in the transitive out-neighborhood gives the next vertex around the circle. The marked starts of the old long arcs form a subset of m consecutive sites on the (2m+1)-carousel. If nonempty it has one unique largest circular gap, so up to rotation it is exactly the bit word with leading and trailing zeroes stripped. Conversely these translations give actual isomorphisms. Under converse both rankings reverse and swap shores; reflecting the original circle reverses the bit word. Thus H is constant on trimmed words up to reversal.

There are 2^(m−1)+1 ordinary classes (empty, singleton, and both ends marked for lengths 2 to m). The number up to converse is

    2 + Σ_{l=2}^m (2^(l−2)+2^ceil((l−2)/2))/2.

A nonempty trimmed word of length l has m−l+1 placements, doubled for a nonpalindromic reversal pair. These multiplicities give the distribution after accumulating any additional numerical collisions. Through m=12 the following number of different H values matches the formula at every row. Columns: m, distinct H, min, max, largest multiplicity, sum.

```
1 2 1 3 1 4
2 3 9 15 2 46
3 5 105 175 3 1116
4 8 2125 3267 4 43064
5 14 63549 93027 5 2515400
6 24 2641713 3711175 6 204604656
7 44 146003425 198464295 8 22224712048
8 80 10349220165 13689269499 10 3104695100032
9 152 915975061461 1184212824763 12 542784238394112
10 288 99015593518537 125547534942879 14 116104484045404160
11 560 12840738437661273 16011537490557279 16 29837307963911537408
12 1088 1967915142888911613 2418453569285650675 18 9072050011310509547520
```

## Replay

Direct subset Hamilton DP checks every leaf for m≤5. Every upward bit flip strictly lowers H through m=12. The orbit proof does not rely on those inequalities.

```python
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def steps(q,s):
 def emit(i=None,j=None):
  v=list(q)
  a=s if i is None else i//2
  b=s if j is None else j%2
  w=1
  for z in (i,j):
   if z!=None:
    w*=v[z]; v[z]-=1
  v[2*a+b]+=1
  if w: ret[tuple(v)]+=w
 ret=Counter()
 for i in (None,s,s+2):
  for j in (None,2*(1-s),2*(1-s)+1):emit(i,j)
 return list(ret.items())
def add(P,s,r):
 D=Counter()
 for q,w in P.items():
  for v,b in steps(q,s):
   if sum(v)<=r+1:D[v]+=w*b
 return D
def cube(m):
 def dfs(i,P,k):
  if i==m:
   yield k,sum(add(P,0,0).values());return
  r=2*(m-i)
  for x in [0,1]:
   yield from dfs(i+1,add(add(P,x,r),1-x,r-1),k*2+x)
 yield from dfs(0,{(0,0,0,0):1},0)
def direct(m,k):
 w=[b for x in range(m-1,-1,-1) for b in (k>>x&1,1-(k>>x&1))]+[0]
 n=len(w)
 @lru_cache(None)
 def dp(S,i):
  if S==0:return 1
  return sum(dp(S^(1<<j),j) for j in range(n) if S>>j&1 and (j<i)==(w[j]==w[i]))
 return sum(dp((1<<n)-1-(1<<j),j) for j in range(n))
for m in range(1,13):
 H=dict(cube(m))
 if m<=5:assert all(direct(m,k)==v for k,v in H.items())
 assert all(H[i]>H[i|(1<<b)] for i in H for b in range(m) if not (i>>b&1))
 assert all(H[i]==H[int(format(i,'0%db'%m)[::-1],2)] for i in H)
 print(m,len(set(H.values())),min(H.values()),max(H.values()),max(Counter(H.values()).values()),sum(H.values()),flush=True)
 assert len(set(H.values()))==2+sum((2**(l-2)+2**((l-1)//2))//2 for l in range(2,m+1))
```
