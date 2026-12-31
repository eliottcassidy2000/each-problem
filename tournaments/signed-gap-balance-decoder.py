"""An O*(4^k) signed Hamilton path decoder for k backward endpoints.

Input: a tournament ordered 0,...,n-1. B stores pairs (i,j), i<j, with
j->i. S is the set of endpoints appearing in B. k=|S|.
Reference: filtered core and mandatory gap rule in
https://github.com/eliottcassidy2000/each-problem/commit/f3266093064f1fcd528f3f8942044fa70d2ca144

Proof. Fix an order of the special vertices S and pad it by a formal
source and sink at the two extremes. For a gap i,j let P be the sum
of squarefree monomials of all subsets of ordinary vertices between
i and j in increasing order, INCLUDING the empty subset if i<j. Use
P=0 if i>j. The correct gap enumerator is exactly
                 P + (A[i,j] - [i<j]).
The second summand is a signed, empty-only choice. This handles a
mandatory upward gap by subtracting its empty assignment and permits
a downward step only if its actual arc exists. Source and sink gaps
use just P. Extracting the full ordinary monomial of the product
enforces each ordinary vertex exactly once, with exactly one order
inside each gap. Equivalently work in the ring with each variable
square zero.

Expand each gap as live P (bit 1) or the signed correction (bit 0).
Then the number of live gaps containing any ordinary v is
              1 + sum_{special i<v} (outbit(i)-inbit(i)).
Each open interval starts at one special and ends at another, except
for the leading and trailing gaps, giving this telescoping formula.
Ordinary choices are independent across v. So it suffices to retain
a signed sum over partial orders indexed by the current endpoint j,
its incoming bit, and ONE of four symbols per other vertex:
unseen or finalized balance -1, 0, +1. The two cases (0,0) and (1,1)
merge. Earlier feasibility and sign have already been paid.
Extending to a new j finalizes the old endpoint; the sink closes the
last balance. This proves the DP by induction. There are at most
2k*4^(k-1) partial registers (k>0), each with at most 2k extensions;
the tuple version below pays an additional polynomial factor for
copies. Integer magnitudes use O(k log(k+1)+n log(k+2)) bits.
The original filtered-core criterion gives k<=4q+6, but any supplied
order works. It is not an improvement over ordinary subset DP for
k near n. Replay with Python 3.10+, no -O.
"""
from collections import defaultdict
from itertools import combinations
from random import Random

def count(n,B):
    S=sorted({i for p in B for i in p})
    k=len(S)
    if not k:return 1
    old={}
    for i in range(k):old[i,1,(2,)*k]=1
    final=defaultdict(int)
    for step in range(k):
        nxt=defaultdict(int)
        for (i,b,d),c in old.items():
            if not c:continue
            if step==k-1:
                final[d[:i]+(1-b,)+d[i+1:]]+=c
                continue
            for j,s in enumerate(d):
                if s!=2 or j==i:continue
                if i<j:
                    nxt[j,1,d[:i]+(1-b,)+d[i+1:]]+=c
                if (S[min(i,j)],S[max(i,j)]) in B:
                    nxt[j,0,d[:i]+(-b,)+d[i+1:]]+=c if i>j else -c
        old=nxt
    total=0
    for d,c in final.items():
        height=1
        for i in range(k-1):
            height+=d[i]
            assert height>=0
            c*=height**(S[i+1]-S[i]-1)
        assert height+d[-1]==1
        total+=c
    return total

def brute(n,B):
    p={(1<<i,i):1 for i in range(n)}
    for _ in range(n-1):
        t=defaultdict(int)
        for (m,i),c in p.items():
            for j in range(n):
                if m>>j&1:continue
                if (i<j)!=((min(i,j),max(i,j)) in B):t[m|1<<j,j]+=c
        p=t
    return sum(p.values())

if __name__=="__main__":
    tests=0
    for n in range(1,6):
        E=list(combinations(range(n),2))
        for b in range(2**len(E)):
            B={p for i,p in enumerate(E) if b>>i&1}
            assert count(n,B)==brute(n,B)
            tests+=1
    rng=Random(10293)
    for n in range(6,13):
        for _ in range(16):
            S=sorted(rng.sample(range(n),rng.randint(2,min(n,7))))
            B={p for p in combinations(S,2) if rng.randrange(2)}
            assert count(n,B)==brute(n,B)
            tests+=1
    for n in range(3,101):
        assert count(n,{(0,n-1)})==1+(1<<(n-2))
        tests+=1
    print("all controls passed:",tests)
