# Both constant-stack inequalities on 495 fast packets at every scale

2027-01-01 — chronological transfer codex June20 S46. Actual [source log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53695-L53728) and [HYP-2673 constant-stack statement](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2673-lrc14-constant-stack.md) read. The source separates the normalized p1-tax from the absolute Delta margin, and explicitly corrects the invalid universal w*Delta bound. Extend our [S45 rational-ray dyadic-block proof](https://github.com/eliottcassidy2000/each-problem/commit/68fdabc4e1e40ab582d4bed3aed2aa50a252bee0) from one packet to a whole finite packet bank at *all* heights.

Let E_m={0,1,2,4,8,a*m,b*m,c*m}, w=d*m, with 1<=a<b<c<d<=12 and any integer m>=9, so the four fast speeds are distinct from the slow core. All 495 four-tuples satisfy simultaneously

    Delta^+/p1 <= 65/378 < 1/3,
    Delta <= 391/7056 < 129643/980980.

Both bounds are sharp within this bank: attained at packet (1,2,3,4) with m=9 and m=12 respectively. The largest limiting normalized ratio is 199/1484, attained by that same packet. Hence this whole class clears both distinct S46 local and absolute far-tail budgets, not a scale-weighted w*Delta bound.

Proof/compiler. The slow walls divide the common 56-grid. On each its mask is constant. For any fast packet, integrate the fast phase y across a common integer cell refinement of all 12 possible fast speeds and 56 sample phases. The common denominator Y=7*lcm(1,...,12)=194040 is divisible by 56. For each slow mask and each of p0(E),p1(E),p0(E+w), store exact cumulative fast-window lengths at all j/56 and total length. By the S45 literal centered-periodic-primitive identity the mass at m on residue r=m mod56 is (C*m+B_r)/(56*Y*m), where C is the slow-cell length weighted sum of fast totals and B_r is 56 times the named primitive boundary difference. Thus Delta is (linear in m)/(7*56*Y*m), and Delta/p1 is a ratio of linear functions with positive denominator (exact positive at earliest m>=9 and positive limiting p1). Both are monotone or constant on each residue ray. It suffices to compare the first m and the limit. The integer replay exhausts 27,720 rays, zero above either bound. Literal direct wall integration at m=9 and 65 for every packet checked all 990 sample values of the normalized ratio against the compressed formula. No unrestricted spread, variable fast packet, or general LRC theorem follows.

Exact Python code (integer wall coordinates and Fraction comparisons):
```python
from itertools import combinations,pairwise
from math import lcm
from fractions import Fraction as F
from collections import defaultdict
D=56
def masks(S,D):
 b=sorted({i*D//(7*e) for e in S for i in range(7*e+1)})
 return [(a,z,1|sum(0 for _ in []),[1<<((7*e*(a+z)//(2*D))%7) for e in S]) for a,z in pairwise(b)]
def OR(x):
 p=1
 for v in x:p|=v
 return p
lo=[(a,z,OR(M)) for a,z,_,M in masks([1,2,4,8],D)]
LM=sorted(set(m for _,_,m in lo)); idx={m:i for i,m in enumerate(LM)}
lo=[(a,b,idx[m]) for a,b,m in lo]
Y=7*lcm(*range(1,13));assert Y%56==0
b=sorted({i*Y//(7*e) for e in range(1,13) for i in range(7*e+1)}|{j*Y//56 for j in range(57)})
cells=[(a//(Y//56),z-a,[1<<((7*e*(a+z)//(2*Y))%7) for e in range(13)]) for a,z in pairwise(b)]
def direct(A,m):
 def hist(S):
  D=7*lcm(*S);b=sorted({i*D//(7*e) for e in S for i in range(7*e+1)})
  T=[0]*7
  for a,c in pairwise(b):
   v=1
   for e in S:v|=1<<((7*e*(a+c)//(2*D))%7)
   T[7-v.bit_count()]+=c-a
  return [F(x,D) for x in T]
 P=hist([1,2,4,8,*[m*a for a in A[:3]]]);Q=hist([1,2,4,8,*[m*a for a in A]])
 return (Q[0]-P[0]-P[1]/7)/P[1]
best=(F(-10),None);limbest=(F(-10),None);bad=0;evals=0;absbest=(F(-1),None);absbad=0
for A in combinations(range(1,13),4):
 H=[[[0]*57 for _ in LM] for _ in range(3)]
 for j,w,ms in cells:
  base=1|ms[A[0]]|ms[A[1]]|ms[A[2]];full=base|ms[A[3]]
  for i,L in enumerate(LM):
   if (base|L)==127:H[0][i][j+1]+=w
   if (base|L).bit_count()==6:H[1][i][j+1]+=w
   if (full|L)==127:H[2][i][j+1]+=w
 for k in range(3):
  for a in H[k]:
   for j in range(1,57):a[j]+=a[j-1]
 C=[sum((z-a)*H[k][i][-1] for a,z,i in lo) for k in range(3)]
 if not C[1]:print('ZERO',A);continue
 num=7*(C[2]-C[0])-C[1];den=7*C[1];limit=F(num,den)
 if limit>limbest[0]:limbest=(limit,A)
 for r in range(56):
  B=[sum(56*(H[k][i][(r*z)%56]-H[k][i][(r*a)%56])-((r*z)%56-(r*a)%56)*H[k][i][-1] for a,z,i in lo) for k in range(3)]
  m=r
  while m<9:m+=56
  dp=7*(m*C[1]+B[1]);assert dp>0
  v=F(m*num+7*(B[2]-B[0])-B[1],dp)
  z=max(v,limit)
  ad=F(m*num+7*(B[2]-B[0])-B[1],7*56*Y*m); al=F(num,7*56*Y)
  am=max(ad,al)
  if am>absbest[0]:absbest=(am,(A,m,ad,al))
  if am>F(129643,980980):absbad+=1
  if z>best[0]:best=(z,(A,m,v,limit))
  if z>F(1,3):bad+=1
  if r==9:
   assert direct(A,9)==v
   assert direct(A,65)==F(65*num+7*(B[2]-B[0])-B[1],7*(65*C[1]+B[1]))
  evals+=1
print('packets',495,'rays',evals,'best',best,'limbest',limbest,'bad rays',bad)

print('absbest',absbest,'above margin rays',absbad)
```
