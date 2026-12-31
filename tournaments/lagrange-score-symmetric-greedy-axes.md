# The greedy self-converse axes need only score symmetry

An independent check and strengthening of the [S223 cover transfer and induction](https://github.com/eliottcassidy2000/each-problem/commit/c778f6d8e5c603f8185646958410ab54ce08d964) and its [four-port replay](https://github.com/eliottcassidy2000/each-problem/commit/cc6d4746f8f9e21dbb17a59960a3f37b1598284a). All counts of flips here refer to physical single arcs, not distinct output classes.

Keep the source notation: C₁,C₂ transitive, C_(n+2)=W(C_n), W(T) inserts a→T→b with b→a, P(T) instead uses a→b. A tournament is score-symmetric if its multiset of outdegrees is invariant under s↦n−1−s. Self-converse implies score-symmetric but not conversely.

**Result.** The same unique greedy path from the transitive board to C_n, always taking a smallest strict Hamilton-path increase, holds even when all score-symmetric neighbors are allowed. At a full core C_n every such flip weakly decreases *every* unordered path-cover coordinate f_k. Among these physical flips, precisely two have non-self-converse output for even n≥6, and none otherwise.

## Port check and stronger induction

For a,c,d,b around T in W(W(T)), the exceptional arcs in the ordered list are b→a and d→c. I enumerated each permutation of each port subset, and each subset of gaps containing one T token. The full before-minus-after difference for reversing a→c has only

    acd: −(2+2z+z²),  acb: +(2+2z+z²),  acdb: 2z+z².

There are no adjacent tokens, by maximality of the T portions. The two triple terms cancel on completing an unordered cover, since either missing singleton port has inventory 1+z. Two difference factors cannot coexist by squarefreeness. The remaining factor on k paths is (2z+z²)z^(k−1)/(k−1)!; assigning the old path labels gives exactly 2k f_k + k(k+1) f_(k+1), with f on T. This is also the difference W(T) minus P(T), as in S223. The upper adjacent flip is itself self-converse: interchange c↔b and a↔d while reversing T by any anti-isomorphism. The lower version follows by converse.

Here are the base cases by exact enumeration; code below. The two spurious choices in C₆ reverse 0→2 or 3→5 in the zero-based standard chart. Both give (31,133,162,77,15,1), dominated by (37,139,162,77,15,1).

| n | score-symmetric outputs | self-converse | equal full cover vector |
|---|---:|---:|---:|
| 3 | 3 | 3 | 0 |
| 4 | 4 | 4 | 3 |
| 5 | 10 | 10 | 0 |
| 6 | 9 | 7 | 3 |

For n≥7, the outer scores n−2,1 and inner extrema n−3,2 are unique. A flip incident to an outer vertex is either the wrap reversal, or must move the adjacent inside extremum into that outer score (otherwise the opposite outer score is unmatched). These are exactly three choices, all self-converse, all strictly decreasing H by the positive differences above.

For interior flips, simply **subtract the two unchanged outer scores with their multiplicities**. The remaining multiset is symmetric iff the changed interior is score-symmetric, even when its extremes tie the outer pair. Apply induction and the nonnegative W transfer. To count the spurious cases, if the new interior is self-converse, so is its wrap. If not, a tie at one end would force a tie at the other, so the unique original inner low vertex must have defeated the original inner high and the flip unwrapped the interior. That gives a self-converse interior, contradiction. Hence both outer scores remain unique, forcing any anti-isomorphism to restrict to one inside. Thus non-self-converse cases propagate unchanged and no new ones appear. The number of score-symmetric flips increases by three per two vertices. The two spurious cases remain strictly H-decreasing since W preserves strict first-coordinate dominance.

## Why the centered greedy path survives

In a tournament, sort the scores increasingly. Equality of the first k scores' sum with binom(k,2) holds precisely for a union of bottom strong components: the excess counts outgoing edges. Score symmetry implies equality at k iff equality at n−k. Thus the **component sizes form a palindrome** even without any anti-isomorphism. Apply S223's flank argument with this necessary condition. From a transitive tournament a strict increase must create a centered strong interval. Once a centered strong core is present, an increasing flip cannot be interior by the stronger invariant. Creating an extra strong interval on just one flank, or merging only one flank into the core, gives unequal outer singleton counts. Only centered cross-flank reversals survive. They yield W(P^r(C_j)) with symmetric singleton padding. All are self-converse and H=3 f₁(P^r(C_j))+2 f₂(P^r(C_j)) strictly increases with r, so the nearest wrap wins. At a transitive start the centered interval of size j has H=1+2^(j−2), again uniquely minimized by the smallest allowed j≥3 of the required parity. This is a local greedy result, not Hamilton extremality.

## Reproduction

```python
from itertools import combinations,permutations
from functools import lru_cache
from collections import Counter
def arcs(n):
 return {(j,i) if i+j==n-1 and j>i+1 else (i,j) for i,j in combinations(range(n),2)}
def inv(A):
 P=Counter()
 for l in range(5):
  for s in permutations(range(4),l):
   for g in range(1<<(l+1)):
    w=[]
    for i in range(l+1):
     if (g>>i)&1:w.append(4)
     if i<l:w.append(s[i])
    if w and all((i,j) in A for i,j in zip(w,w[1:])):P[tuple(sorted(s)),g.bit_count()]+=1
 return P
A=arcs(4)|{(0,4),(1,4),(4,2),(4,3)}
A.remove((1,2));A.add((2,1))
p=inv(A);p.subtract(inv(A^{(0,1),(1,0)}));print({k:v for k,v in p.items() if v})
def f(A,n):
 p=Counter()
 for k in range(1,n+1):
  for s in permutations(range(n),k):
   if all(e in A for e in zip(s,s[1:])):p[sum(1<<i for i in s)]+=1
 @lru_cache(None)
 def F(m,k):
  if not m or not k:return int(m==k==0)
  return sum(p[r]*F(m-r,k-1) for r in p if (m&r)==r and r&m&-m)
 return tuple(F(2**n-1,k) for k in range(1,n+1))

def self_converse(B,n):
 return any(all((p[j],p[i]) in B for i,j in B) for p in permutations(range(n)))
for n in range(3,7):
 A=arcs(n); y=f(A,n)
 s=c=e=0
 for i,j in A:
  B=A^{(i,j),(j,i)}
  d=sorted(sum((k,l) in B for l in range(n)) for k in range(n))
  if d!=[n-1-a for a in d[::-1]]:continue
  g=f(B,n)
  assert all(v>=w for v,w in zip(y,g))
  s+=1; c+=self_converse(B,n); e+=g==y
  if not self_converse(B,n):print('extra',n,i,j,g)
 print(n,s,c,e)
```
