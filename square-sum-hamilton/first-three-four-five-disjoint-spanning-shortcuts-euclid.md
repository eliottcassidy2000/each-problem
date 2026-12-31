# Square-sum physical shortcut compiler: exact first three, four, five disjoint spanning repairs

Extends [Hadamard's first four-cycle threshold and Hardy/Euler spanning witness](https://github.com/eliottcassidy2000/each-problem/commit/ad658f8e609878e757d48a446f2b51cd978178d9) and the subsequent 73 shared-endpoint / 74 disjoint two-shortcut result. Actual historical sources read: [marked-port incidence check](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session40_marked_ports_square_sum_20261023/square-sum/check_square_incidence.py) and [square contact 23/61](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/chan-pak-square-contact-23.md). The latter's arithmetic character obstruction is about *paired Hamilton counts*, not graph relabeling. No implication from 23's numerical position or the Catalan consecutive perfect powers is assumed here.

## Exact arithmetic compiler at every order

Let Q_n have named vertices 1..n, with distinct vertices adjacent if their sum is square. A valid internal-pair shortening of a path requires four consecutive distinct labels forming a noninduced four-cycle. Opposite edge sums satisfy A+C=B+D, all positive squares in [4,2n-1]. The two unordered pairs of squares are distinct: otherwise some adjacent equal sums would identify two opposite vertices. For a distinct pair-of-pairs with equal sum, choose A the smallest square; then A<B<=D<C (if B=D, that repetition is allowed). All possible cycles, up to direction and rotation, have the form
(x, A-x, B-A+x, D-x)
with integer x in the interval
[max(1,A-n,D-n), min(n,A-1,D-1,n-(B-A))],
discarding repeated labels. Indeed these yield sums A,B,C,D in exactly that order. Conversely rotate the unique smallest edge to the first position and reverse the path if necessary to choose B<=D. Deduplicate canonical rotations/reversals (especially when B=D). This proves an all-order compiler from *two-square coincidences*, with no graph path enumeration needed to establish absence of smaller disjoint-port families.

## Exact results

Arithmetic compiler checked independently against the common-neighbor enumeration for every n=2..200 and n=300. At n=45,46,48,73,74,83,100,200,300, counts are 0,1,2,3,4,10,16,151,532.
Exact packing of disjoint four-cycle supports gives first n for k=1,2,3,4,5 equal to 46,74,75,76,101. This is a lower bound on how soon k disjoint internal pair deletions can occur in a single Hamilton path. All the new rungs are attained below, so these are also exact first spanning-path thresholds. A set of pairwise disjoint four-site ports can be shortened in any order preserving the physical labels and original endpoints. The surviving graph is the induced subset, NOT Q_(n-2k).

For n=75 use ports (1,8,73,48),(2,7,74,47),(3,6,75,46); a spanning witness is
```
50,71,29,52,69,31,18,63,37,12,24,40,41,59,62,38,43,57,64,36,45,19,17,32,68,13,23,58,42,22,27,54,67,14,35,65,56,44,5,4,60,21,28,53,11,25,39,61,20,16,33,48,73,8,1,3,46,75,6,10,26,55,9,72,49,15,66,34,47,2,7,74,70,30,51
```
For n=76 use the preceding three ports and (4,5,76,45):
```
50,71,29,52,69,31,18,63,37,12,13,36,64,57,43,38,62,59,41,23,58,42,22,27,54,67,14,35,65,56,44,20,16,33,48,73,8,1,24,40,9,72,28,21,60,61,39,25,11,53,68,32,4,5,76,45,55,66,34,15,49,51,70,30,19,17,47,2,7,74,26,10,6,3,46,75
```
For n=101 use (1,8,73,48),(2,7,74,47),(3,6,75,46),(4,21,100,96),(5,20,101,95):
```
94,50,71,98,23,41,40,60,84,85,59,62,82,87,34,66,15,49,72,97,99,70,51,30,91,78,22,27,9,55,89,32,68,13,36,45,19,81,88,56,65,16,33,67,54,90,10,26,38,83,17,64,80,1,8,73,48,52,92,77,44,37,63,18,31,69,12,24,57,43,6,3,46,75,25,39,61,20,101,95,5,76,93,28,53,11,14,2,47,74,7,29,35,86,58,42,79,21,4,96,100
```
Every witness independently checked all labels occur once and all consecutive sums are square. The named port blocks appear as length-3 contiguous subpaths, up to rotation/direction of their four-cycle; deleting each block's inner two labels gives its legal shortcut. The macro DFS producing these witnesses visited respectively 70,1635,123 nodes; no proof of absence depends on the DFS.

## Lower-bound replay
```python
from math import isqrt
from itertools import combinations
from collections import defaultdict
def canon(c):
 t=tuple(c)
 return min(u[i:]+u[:i] for u in (t,t[::-1]) for i in range(4))
def arithmetic(n):
 sq=[i*i for i in range(2,isqrt(2*n-1)+1)]
 buckets=defaultdict(list)
 for i,a in enumerate(sq):
  for b in sq[i:]:buckets[a+b].append((a,b))
 out=set()
 for ps in buckets.values():
  for (A,C),(B,D) in combinations(ps,2):
   if A>B:A,C,B,D=B,D,A,C
   assert A<B<=D<C
   for x in range(max(1,A-n,D-n),min(n,A-1,D-1,n-(B-A))+1):
    p=(x,A-x,B-A+x,D-x)
    if len(set(p))==4 and min(p)>0 and max(p)<=n:out.add(canon(p))
 return out
def common(n):
 G={i:{j for j in range(1,n+1) if j!=i and isqrt(i+j)**2==i+j} for i in range(1,n+1)}
 return {canon((a,b,c,d)) for a,c in combinations(G,2) for b,d in combinations(G[a]&G[c],2)}
def pack(cs,k,used=frozenset(),i=0):
 if k==0:return []
 if len(cs)-i<k:return None
 for j in range(i,len(cs)):
  c=cs[j];u=set(c)
  if not u&used:
   f=pack(cs,k-1,used|u,j+1)
   if f is not None:return [c]+f
 return None
for n,k in [(46,1),(74,2),(75,3),(76,4),(101,5)]:
 assert arithmetic(n)==common(n)
 assert pack(sorted(arithmetic(n-1)),k) is None
 assert pack(sorted(arithmetic(n)),k) is not None
```
The first disjoint triple/quartet use the same sum-of-two-squares collision 9+121=49+81=130; the fifth at 101 requires different collisions. For clarity, the 75 and 76 cycles each involve edge sums 9,81,121,49 in cyclic order, while the 101 marks introduce further squares. Neither the number of chosen ports nor its disjointness proves confluence of arbitrary overlapping shortcuts or any Chan–Pak count exclusion.

Three archive lenses: [marked port graph census](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session40_marked_ports_square_sum_20261023/square-sum/check_square_incidence.py), [23/61 quadratic character obstruction](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/chan-pak-square-contact-23.md), [shared marked endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
