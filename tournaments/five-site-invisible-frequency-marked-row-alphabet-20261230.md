# Five-site invisible pair: exact exterior alphabet 8 or 6

30 Dec 2026. Extends [the 3/7 squared-frequency restriction](https://github.com/eliottcassidy2000/each-problem/commit/40b712f62e8f5f1b056c43afd11d76e44d642272).

Suppose a regular skew tournament S has a nonzero eigenpair with squared frequency 3 or 7 completely invisible outside five named sites U. Let T=S[U,U]. The hidden pair lies in the sum-zero subspace and equals E_t=ker(T²+tI), where t denotes squared frequency. The five-site eigenvalue classification gives dim E_t=2; every exterior sign row must belong to E_t^perp. Conversely any row in this annihilator preserves the hidden pair.

Exact labeled five-site census: t=3 gives 160 matrices satisfying dim E_t=2 and E_t⊂1^perp. Every one has exactly 8 exterior sign rows, with equal-column classes of sizes 3,1,1, hence all three independent signs on those three classes. t=7 gives 120 matrices satisfying the guard. Every one has exactly 6 exterior sign rows with equal-column classes of sizes 2,1,1,1. An example is mask982, T rows [0,-1,1,1,-1];[1,0,1,-1,1];[-1,-1,0,1,1];[-1,1,-1,0,1];[1,-1,-1,-1,0]. Its exterior alphabet is ±(1,1,1,1,1), ±(1,1,-1,1,-1), ±(1,-1,-1,1,1).

Exact replay via rational elimination:
```python
from fractions import Fraction as F
from itertools import product
from collections import Counter
def rank(A):
    A=[list(map(F,r)) for r in A]; i=0
    for j in range(5):
        k=next((k for k in range(i,len(A)) if A[k][j]),None)
        if k is None: continue
        A[i],A[k]=A[k],A[i]; v=A[i][j]
        A[i]=[x/v for x in A[i]]
        for k in range(i+1,len(A)):
            v=A[k][j]
            A[k]=[x-v*y for x,y in zip(A[k],A[i])]
        i+=1
    return i
out=Counter()
for mask in range(1024):
    S=[[0]*5 for _ in range(5)]; b=0
    for i in range(5):
        for j in range(i+1,5):
            S[i][j]=1 if mask>>b&1 else -1
            S[j][i]=-S[i][j]; b+=1
    for t in (3,7):
        M=[[sum(S[i][k]*S[k][j] for k in range(5))+(t if i==j else 0) for j in range(5)] for i in range(5)]
        if rank(M)!=3 or rank(M+[[1]*5])!=3: continue
        rows=[r for r in product((-1,1),repeat=5) if rank(M+[r])==3]
        sizes=tuple(sorted(Counter(zip(*rows)).values()))
        out[t,len(rows),sizes]+=1
assert out==Counter({(3,8,(1,1,3)):160,(7,6,(1,1,1,2)):120})
```
The counts were independently obtained by exact fraction-free BigInt elimination. The t=7 two equal columns need not form a genuine tournament module; exterior equality is weaker. This is a physical necessary coupling test, not a proof against the 3/7 exchange or wholly visible repeated-mode branch.

Archive lenses: [odd-group biregular module quotients](https://github.com/eliottcassidy2000/math/commit/7b6e2c7aa235c4b18196c398ac90e5d398f6d6d4), [five-site carry ledger](https://github.com/eliottcassidy2000/math/commit/b2e2c985f625445a84a23bf5a354072836731c19), [dual five-vertex score certificates](https://github.com/eliottcassidy2000/math/commit/eabb9336b11480ee1f878ef054f4bc74b81bad95).
