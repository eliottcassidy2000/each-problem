# Full single-level window-14 tail census with 19 rational phases

Source [S3](https://github.com/eliottcassidy2000/math/commit/41be1887bf36c5329dcee1aa8d58fbe22d476c4b) gives certified rows at k=13,12,11 and sampled 120000 of 572572 shapes at k=10. We close the FULL k=7..13 shape bank by one exact, compact phase list, with a uniform (not optimized) tail threshold.

Take P subset {1,...,13}, |P|=13-k, and U subset {0,...,14}, 0 in U, |U|=k. Actual speeds are P union {V-u:u in U}, V>14. Time t0=a/196, with a in {14j-1,14j,14j+1 : j=1,3,5,9,11,13} union {98}. For a fixed a let slow margin mP=min_{p in P}(min(pa mod 196,196-pa mod196)-14). Empty P imposes no condition. Let gU be largest cyclic gap among integer residues ua mod196. Require mP>0, gU>28. For any integer V>=max(ceil(max(P)*196/(2mP)), ceil(max(U)*196/(gU-28))), with empty slow term zero, these strict margins certify a physical time: center the fast phase in the largest gap at t0, then move by at most 1/(2V) to the appropriate Vt phase. All small speed changes are bounded by p/(2V), all fast offset changes by u/(2V); hence final clearance at least 1/14.

Exact exhaustive bank: for k=7,8,9,10,11,12,13 respectively total pairs 5153148,4416984,2147145,572572,78078,4732,91. No missing phase. The maximum over shapes of the least threshold within this 19-point bank is respectively 1176,1372,1372,686,686,458,40. These thresholds are sufficient, not the sharp tail thresholds; existing optimized single-level certificate is better at some k. This closes the previously sampled k10 and extends to k7-9 tails with one bank; intermediate V remain outside this particular proof, and no assertion of full LRC14.

Reproduce by integer enumeration:
```python
from itertools import combinations
D=196
times=[14*j+s for j in (1,3,5,9,11,13) for s in (-1,0,1)]+[98]
def ceildiv(a,b): return (a+b-1)//b
def slow(P,t):
 if not P:return 0
 m=min(min(p*t%D,D-p*t%D)-14 for p in P)
 return ceildiv(max(P)*D,2*m) if m>0 else 10**6
def fast(U,t):
 r=sorted(u*t%D for u in U)
 g=max(y-x for x,y in zip(r,r[1:]+[r[0]+D]))
 return ceildiv(max(U)*D,g-28) if g>28 else 10**6
for k in range(7,14):
 A=[tuple(slow(P,t) for t in times) for P in combinations(range(1,14),13-k)]
 B=[tuple(fast((0,)+U,t) for t in times) for U in combinations(range(1,15),k-1)]
 v=max(min(max(x,y) for x,y in zip(a,b)) for a in A for b in B)
 print(k,len(A)*len(B),v)
```
Independent JS replay verified every pair and the stated thresholds using the same literal integer formula. For k<=6 a frozen common phase has positive mass at every t0 by the union bound, so a strict cited slow margin gives a finite tail by continuity, without a finite star table. That does not give a uniform numerical cutoff on all shapes without specifying t0.