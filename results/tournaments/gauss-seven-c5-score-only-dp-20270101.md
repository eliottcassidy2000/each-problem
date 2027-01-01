# The global forbidden c5 interval by score-only DP, no tournament orientations

The structural [regular/near-regular argument](https://github.com/eliottcassidy2000/each-problem/commit/6fd23c7c0388ce19d5cdd5eb04440a8744643499) gives c5 in {28,36,42} at c3=14 and c5<=35 at c3=13. The following 57-score-profile relaxation covers c3<=12 and proves Hadamard's stronger global hole 37,...,41 without inspecting a single tournament orientation.

Let sorted outdegrees d_i, s_i=2d_i-6, D=sum_i(d_i-3)^2/2=14-c3. For vertex i put z_i=sum_{j in O_i} d_j and t_i=c3(i)=z_i-binomial(d_i,2). Then sum_i t_i=3(14-D).
The skew score second image satisfies (Ss)_i=2 sum_{j in O_i}s_j+s_i=4z_i-10d_i-6. If k incident edges have total triangle weight t, convexity gives minimum pair overlap
  F(t,k)=k*q*(q-1)/2 + r*q, q=floor(t/k),r=t mod k
(with F(0,0)=0 and infeasible otherwise).
Applying F separately to each vertex's incoming and outgoing edges and summing counts each edge twice, so
  32 c5 <= 2688 -43 sum_i s_i² + sum_i [(4z_i-10d_i-6)² -32(F(t_i,d_i)+F(t_i,6-d_i))].
Crucially z_i lies between the sums of the d_i smallest and d_i largest entries of the sorted score list after omitting label i. Require only these integer intervals, 0<=t_i<=d_i(6-d_i), and the total sum of t_i. No consistency of rows of a tournament is assumed: this is an upper relaxation.

## Exact replay (Python 3)
```python
from itertools import combinations_with_replacement
from math import comb

def F(t,k):
    if k==0:
        assert t==0
        return 0
    q,r=divmod(t,k)
    return k*q*(q-1)//2+r*q

max32={}
count=0
for ds in combinations_with_replacement(range(7),7):
    if sum(ds)!=21 or any(sum(ds[:j])<comb(j,2) for j in range(1,7)):
        continue
    D=sum((d-3)**2 for d in ds)//2
    if D<2:
        continue
    count+=1
    dp={0:0}
    for i,d in enumerate(ds):
        other=ds[:i]+ds[i+1:]
        zmin=sum(other[:d])
        zmax=sum(other[6-d:])
        nxt={}
        for z in range(zmin,zmax+1):
            t=z-comb(d,2)
            if not 0<=t<=d*(6-d):
                continue
            p=(4*z-10*d-6)**2-32*(F(t,d)+F(t,6-d))
            for k,v in dp.items():
                nk=k+t
                nxt[nk]=max(nxt.get(nk,-10**9),v+p)
        dp=nxt
    cap=2688-43*sum((2*d-6)**2 for d in ds)+dp[3*(14-D)]
    max32[D]=max(max32.get(D,-10**9),cap)
assert count==57
assert [max32[D] for D in range(2,15)]==[
    1120,1056,944,832,720,592,496,384,272,192,112,0,0]
assert all(v<=35*32 for v in max32.values())
```
The identical recurrence was executed in JS with 57 profiles and gives upper bounds at D=2,...,14:
35,33,29.5,26,22.5,18.5,15.5,12,8.5,6,3.5,0,0.
These are upper relaxations, not necessarily attainable values. The prefix condition is necessary since any j vertices have at least binomial(j,2) outgoing arcs in total. All possible tournament scores are covered with no realization algorithm or reliance on score sufficiency.
Together with the structural case D=0,1, the global forbidden open interval (36,42) for c5 is established. This also gives c5<=35 on *every* nonregular board. Unlike the full 2^21 orientation census, the certificate uses just 57 sorted score vectors and one triangle-sum register. It is a compressed exact finite proof, not an all-order inequality.

Archive lenses: [score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md).
