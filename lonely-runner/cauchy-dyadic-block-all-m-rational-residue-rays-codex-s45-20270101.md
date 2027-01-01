# Every scale in the dyadic block family via 56 exact rational rays

2027-01-01, chronological transfer codex June 20 S45. Actual [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53811-L53861) and [HYP-2671 including S46's m<=120 addendum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2671-lrc14-shellfull-newspeed-constant.md) read. We close the targeted dyadic block family at ALL integer m>=3, without claiming the full shell-gated new-speed inequality.

E_m={0,1,2,4,8,3m,4m,5m}, w=6m. Let p_i be the mass of exactly i missed sectors among 1,...,6, and Delta=p0(E_m union {w})-p0(E_m)-p1(E_m)/7. The signed ratio Delta/p1 has global maximum 1371/4319, attained at m=4. Among m>24 its maximum is exactly 3048/25067 at m=60. In other words the previous finite S46 leaders really are all-scale leaders, not numerical convergence guesses. All 56 residue rays have limiting ratio 135/1309.

Proof. Split the slow x coordinate by the sector walls of speeds 1,2,4,8; all wall denominators divide 56. On each such interval [a,b] the slow mask is fixed, and fast coordinates 3m,4m,5m (plus 6m in the final bank) depend only on y={mx}. For a fixed slow mask, let h(y) be the indicator of the specified number of missing sectors after union with the fast mask. Its integral is mu, and its centered primitive F(z)=integral_0^{z} (h(y)-mu)dy is periodic. Exactly

    integral_a^b h(mx) dx = (b-a)mu + [F(mb)-F(ma)]/m.

Since a,b have denominator dividing56, this correction numerator depends only on m mod56. Thus each of the three masses is affine in 1/m, and the required ratio is (A m+B)/(C m+D) on each residue. Its derivative has constant sign whenever the denominator is positive. This denominator is positive on the rays: C>0 and the mass at the first feasible m is positive (both verified exactly). Hence maximize each ray at its first integer m or its asymptotic limit; similarly for m>24. The exact residue-4 formula is

    ( (45/1568)m + 689/1960 ) / ( (187/672)m + 299/840 ).

Its limit is 135/1309, its first values at m=4,60 give the two reported maxima. The other rays are compared by exact fractions in the replay below. Literal independent integer wall integration checks two m values per residue (112 total), all agree. This phase-bank certificate uses commensurate blocks, not independent single-stranger decoupling.

```python
from fractions import Fraction as F
from itertools import pairwise
from math import lcm
def cells(S):
 b=sorted({F(0),F(1)}|{F(j,7*v) for v in S for j in range(7*v+1)})
 out=[]
 for a,z in pairwise(b):
  t=(a+z)/2
  mask=1
  for v in S:mask|=1<<(int(7*((v*t)%1)))
  out.append((a,z,mask))
 return out
lo=cells([1,2,4,8])
H=cells([3,4,5]);J=cells([3,4,5,6])
def read(E,N):return int((E.bit_count()==7-N))
def coeff(r,B,N):
 C=D=F(0)
 for a,b,L in lo:
  mean=F(0);fa=fb=F(0)
  x=(r*a)%1;y=(r*b)%1
  for u,v,H in B:
   if not read(L|H,N):continue
   mean+=v-u;fa+=max(F(0),min(x,v)-u);fb+=max(F(0),min(y,v)-u)
  C+=(b-a)*mean
  D+=fb-fa-(y-x)*mean
 return C,D
best=(-1,None);lim=None;tailbest=(-1,None)
rows=[]
for r in range(56):
 p0,b0=coeff(r,H,0);p1,b1=coeff(r,H,1);q0,d0=coeff(r,J,0)
 A=q0-p0-p1/7;B=d0-b0-b1/7
 m=r
 while m<3:m+=56
 val=(A*m+B)/(p1*m+b1)
 L=A/p1
 if max(val,L)>best[0]:best=(max(val,L),(m,r,val,L,A,B,p1,b1))
 M=m
 while M<=24:M+=56
 tv=(A*M+B)/(p1*M+b1)
 if max(tv,L)>tailbest[0]:tailbest=(max(tv,L),(M,r,tv,L))
 rows.append((r,m,val,L,A,B,p1,b1))
print('best',best,'tail>24',tailbest)
print('limits',set(x[3] for x in rows))
# Compare 112 literal rational integrations
def direct(m):
 def hist(S):
  D=7*lcm(*S);b=sorted({i*D//(7*e) for e in S for i in range(7*e+1)})
  T=[0]*7
  for a,c in pairwise(b):
   v=1
   for e in S:v|=1<<((7*e*(a+c)//(2*D))%7)
   T[7-v.bit_count()]+=c-a
  return [F(x,D) for x in T]
 P=hist([1,2,4,8,3*m,4*m,5*m]);Q=hist([1,2,4,8,3*m,4*m,5*m,6*m])
 return (Q[0]-P[0]-P[1]/7)/P[1]
for r,m,v,L,A,B,C,D in rows:
 for k in (m,m+56):
  assert direct(k)==(A*k+B)/(C*k+D)
print('PASS 112')
```
