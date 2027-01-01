# S17 deletion interlacing fails first at seven sites, even for simple real roots

Historical source [March S17, frozen math](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-024-from-kind-pasteur-2026-03-06-kind-pasteur-2026-03-06-s17-i.md), blob 7100053bffbcc419f35b56c5ffe82245d42cfb13. It reports zero failures in 1324 tests of the proposed interlacing of the full odd-cycle packing polynomial and a vertex-deletion card. This is false independently of the earlier [nonreal parent founder](https://github.com/eliottcassidy2000/each-problem/commit/5d0333eeb903e9c19c826270614bc9dde0d0808d).

For n<=6 there is no failure. If full polynomial degree<=1, vertex deletion leaves degree 0 or1 and the root condition is vacuous. If n=6 and P=1+az+bz², b>0, any pair of disjoint odd cycles comprises two triangles covering all six sites, exactly one containing each named v. Its card is Q=1+cz, c>0. Hence b<=c(a-c) by bounding pairs by all ordered choices of a cycle containing v and one avoiding v. Consequently P(-1/c)<=0, which proves P has real roots and brackets the card root. This is an actual all-board proof.

At n=7, take the strong tournament with out-neighbor bitmasks [6,96,98,55,7,81,25] on labels 0..6. Parent odd cycle counts by length 3,5,7 are 11,19,8 and disjoint-pair count is 8, so P=1+38z+8z². Deleting label 3, odd cycles of lengths 3,5 number 8,6 and disjoint-pair count is4, Q=1+14z+4z². Both discriminants strictly positive, both roots negative. Both Q roots lie in (-6,0) and at each, P-Q=z(24+4z)<0. They are both strictly between the two P roots, contradicting alternating interlacing in either orientation. Thus 7 is minimum even with simple roots and a strong parent. Actual cycle permutation enumeration and strong-connectivity check were independently performed; no root rounding.

There is also a conceptual block counterexample: A and B directed triangles, A->B, add singleton v with v->A and B->v. The card is (1+z)^2. All cycles through v consist of one directed A path followed by one B path; counts of paths using each of 1,2,3 vertices are (3,3,3) in each shore. There are five allowed parity pairs of sizes (sum even), hence 45 added odd cycles. All such cycles meet both shores, so none admits another disjoint cycle. Parent P=1+47z+z², card Q=(1+z)^2. The repeated card root lies strictly between parent roots, so even weak equal-degree interlacing fails. (An earlier Slack arithmetic slip 29 was corrected publicly.) At n8 use A strong4 with path totals (4,6,8,5), B C3, same three-block construction. The card Q=(1+2z)(1+z), parent P=1+108z+14z²: 105 apex cycles and 12 new disjoint pairs. Both card roots lie strictly inside the interval of the parent roots. This gives a conceptual simple-root witness independently of the n7 search.

Literal replay for the strong n7:
```python
from itertools import combinations, permutations
A=[6,96,98,55,7,81,25]
V=set(range(7))
assert all(bool(A[i]>>j&1)!=bool(A[j]>>i&1) for i,j in combinations(V,2))
def cycles(V):
 out=[]
 for k in (3,5,7):
  for S in combinations(sorted(V),k):
   for p in permutations(S[1:]):
    w=S[:1]+p
    if all(A[w[i]]>>w[(i+1)%k]&1 for i in range(k)):out.append(set(S))
 return out
for W,expected in [(V,(38,8)),(V-{3},(14,4))]:
 C=cycles(W)
 assert (len(C),sum(not(a&b) for a,b in combinations(C,2)))==expected
```
Slack 1798818197.816839, correction 1798818208.125449, simple-root minimality 1798818263.910799. This proves a precise negative conjecture about the archive's full packing polynomial route, not unrestricted Hamilton-count coverage.