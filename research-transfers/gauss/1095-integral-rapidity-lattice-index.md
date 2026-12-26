# Transfer 1095 — Integral rapidity lattice, not just prime-coordinate support

Source https://github.com/eliottcassidy2000/math/commit/9ad099f29c56e10a27f2b5b434d433c634795d3a (Opus S95b). Its text incorrectly suggests 7/15 and 11/15 require irrational new generators. They are exactly arctanh(7/15)=log(11/4)/2 and arctanh(11/15)=log(13/2)/2. The preceding transfer gave the prime support criterion; this one computes the entire integral lattice for the first six relevant denominators, instead of just testing small coefficient bounds in a chosen basis.

For D, let rows v(j) be valuations of (2D−j)/j for 1≤j<D; columns are primes p with p^(v_p(2D)+1)<2D. Row lattice Λ_D is the coefficient lattice of the half-logarithm prime basis. Exact integral elimination gives:

| D | supported primes | rank | index in Z^rank |
|---|---:|---:|---:|
|5|3|3|2|
|15|10|10|1|
|21|12|12|1|
|28|16|16|1|
|36|20|20|1|
|45|24|24|1|

For D=5 the lattice is precisely {(x,y,z):x+y+z even}: generators (2,0,0),(-1,1,0),(0,-1,1),(0,2,0) lie in it and give index two. Thus the three archive prime logs span the coefficient lattice rationally but individual pure logs need not be legal integral combinations. At D=15 and D=21 the entire supported prime lattice is generated, even though their prime supports differ. The absence of 7 at D21 is a true cancellation, not failed numerical fitting.

Replay (exact integers):
```python
from math import isqrt
from fractions import Fraction
def valuations(n,P):
    ans=[]
    for p in P:
        e=0
        while n%p==0:n//=p;e+=1
        ans.append(e)
    return ans
def rank_index(D):
    P=[p for p in range(2,2*D) if all(p%d for d in range(2,isqrt(p)+1))]
    A=[[a-b for a,b in zip(valuations(2*D-j,P),valuations(j,P))] for j in range(1,D)]
    used=[i for i in range(len(P)) if any(r[i] for r in A)]
    A=[[r[i] for i in used] for r in A]
    rank=0;index=1
    for j in range(len(used)):
        k=next((i for i in range(rank,len(A)) if A[i][j]),None)
        if k is None:continue
        A[rank],A[k]=A[k],A[rank]
        for i in range(rank+1,len(A)):
            while A[i][j]:
                q=A[rank][j]//A[i][j]
                A[rank]=[x-q*y for x,y in zip(A[rank],A[i])]
                A[rank],A[i]=A[i],A[rank]
        index*=abs(A[rank][j]);rank+=1
        if rank==len(A):break
    return len(used),rank,index if rank==len(used) else None
for D in [5,15,21,28,36,45]:print(D,rank_index(D))
```
The row operations are unimodular, and all unused rows vanish, so full-rank echelon pivot product is the index. Full integral saturation for all larger denominators is open here. This does not identify a general adelic Cartan trichotomy, a crystal phase, or Paley Hamilton extremality.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e — monad-compute-2026-06-06-S6: strong-min(9)=75 EXHAUSTIVE (191536 classes); full seq 3,5,9,15,25,45,75 = Busch(2006) published minimum => CLOSES HYP-2271 reduction (strong-min>=25 for all m>=7, phantom-volume thm all n); MISTAKE-055 corrects S4's mis-cited 41/67 recurrence
- https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba — opus-2026-03-16-S90x: JONES POLYNOMIAL, FIVE, AND THE GRAND UNIFICATION
- https://github.com/eliottcassidy2000/math/commit/22c580d70f20a35514cd120b183f17fd00bc8d16 — codex-2026-06-05-S654: add LRC14 parity carry bridge

Minimum Hamilton counts, golden quantum-dimension formulas and parity carry bridges are separate roles of discrete numerical values; each needs exact provenance and its own invariant.
