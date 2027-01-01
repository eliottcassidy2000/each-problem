# S16: exact all-depth dyadic clamp and arbitrary deletion transfer

Read [S16 handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1164-from-kind-pasteur-2026-06-19-kps-s16-the-dyadic-1-tower-1.md) and [literal tower-mechanism source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_tower_mechanism_kps.py). Its bounded marked-core test distinguishes the actual mouth walls from the tower clamp. The following all-depth statement concerns the tower alone and arbitrary deletions within it; it cannot infer the other runners' coverage of those exposed cells.

For any m>=1 and any marked subset T of {0,...,m-1}, impose ||2^j t||>1/14 for j in T, t uniform on [0,1). Split into the fourteen equal cells I_j=(j/14,(j+1)/14), ignoring endpoints. Doubling maps I_j bijectively onto two cells, indices 2j and 2j+1 modulo 14, each preimage half of I_j. Reflection j↦13-j commutes with doubling as a set map. Fold to seven classes j=0,...,6 represented by min(j,13-j). The transition counts, not normalized probabilities, are

    M = [[1,1,0,0,0,0,0],
         [0,0,1,1,0,0,0],
         [0,0,0,0,1,1,0],
         [0,0,0,0,0,0,2],
         [0,0,0,0,1,1,0],
         [0,0,1,1,0,0,0],
         [1,1,0,0,0,0,0]].

Each initial class has measure 1/7, and each next choice has factor 1/2, including multiplicity two when both children land in the same folded class. The only bad state is 0. Let D_j be diag(0,1,...,1) when j is in T and identity otherwise. Writing 1 for the all-ones vector, exact surviving measure is

    1^T D_0 M D_1 M ... M D_(m-1) 1 / (7*2^(m-1)).

The proof is the literal equal-length cylinder decomposition: every finite path of unfurled cells has interval measure 1/(14*2^(m-1)), and reflection pairs the paths, with the indicated folded multiplicities. This applies at arbitrary depth and arbitrary deletion mask. In particular the full tower is a six-state transfer A=M[1:,1:], having characteristic polynomial lambda^2(lambda^4-lambda^3-lambda^2-2lambda+2). With a_m=1^T A^(m-1)1, the exact generating function obtained from the matrix inverse is

    sum_{m>=1} a_m t^(m-1) = (6+5t+3t^2-7t^3)/(1-t-t^2-2t^3+2t^4).

Initial counts 6,11,20,36; hence full tower survival at four levels is 9/14, not near zero without the other runners. A_m obeys the fourth-order recurrence a_(m+4)=a_(m+3)+a_(m+2)+2a_(m+1)-2a_m for m>=1.

## Exact one-deletion gain

Write b=M[1:,0], c=M[0,1:] (column and row). An interior deletion j, 0<j<m-1, permits exactly the paths whose j-th state is bad and all other states good. Their count factors as

    (1^T A^(j-1)b) * (c A^(m-j-2)1).

For j=0, count c A^(m-2)1; for j=m-1, count 1^T A^(m-2)b. Divide by 7*2^(m-1). This is an actual factorization at a marked state, not independence of forbidden events. At m=4 the four gains (delete 1,2,4,8) are (1/14,1/28,1/28,1/14). At depth 6 they are (3/56,3/112,1/28,1/28,3/112,3/56), so the most expensive or cheapest tower bit can change as the depth grows. At m=1 the gain is simply 1/7.

The same grid construction works for any even denominator q>=4 with threshold 1/q and a q/2-state folded transition. Additional unrelated runner constraints generally require a refinement of the physical cells; the formula alone does not certify the S16 global 12-core threshold.

Independent exact replay: every mask for m=1,...,8, 510 masks. This uses literal midpoint tests on the common grid 14*2^(m-1), not sampled probabilities.

```python
from fractions import Fraction
M=[[sum(min(h,13-h)==k for h in (2*j%14,(2*j+1)%14)) for k in range(7)] for j in range(7)]
def count(m,mask):
 v=[int(not(mask&1) or j!=0) for j in range(7)]
 for d in range(1,m):
  v=[sum(v[i]*M[i][j] for i in range(7))*int(not(mask>>d&1) or j!=0) for j in range(7)]
 return sum(v)
T=0
for m in range(1,9):
 D=14*2**(m-1)
 for mask in range(1<<m):
  N=0
  for i in range(D):
   N+=all(14*((2*i+1)*2**d%(2*D))>2*D and 14*((2*i+1)*2**d%(2*D))<26*D for d in range(m) if mask>>d&1)
  assert N==2*count(m,mask),(m,mask,N,count(m,mask))
  T+=1
print(T)
for m in (4,5,6,8):
 base=count(m,(1<<m)-1)
 print(m,[str(Fraction(count(m,((1<<m)-1)^(1<<j))-base,7*2**(m-1))) for j in range(m)])
```
