# KPS S9: exact signed far-clock correction to the real L_y dual

Read [actual S9 result](https://github.com/eliottcassidy2000/math/blob/be8f5ad52935fed6a80db68a5ecb1c6e8310d7db/05-knowledge/results/lrc14_wsb_Ly_iid_grounding_kps-S9.md) and the [literal THM-534 checker](https://github.com/eliottcassidy2000/math/blob/20704eb6db9d47890ca1865064d0c8ed5d336aed/04-computation/lrc14_sector_thm534check_macmini_0618s7b.py). The old source identifies anchor sector zero, k=8 degree-four dual g(j)=(j-1)(j-2)(j-4)(j-5)/40, j the missing count among the six nonzero sectors. It makes a heuristic statement that a multiple-of-seven resonance dips rather than spikes. The literal signed finite ray formula disproves this as a sign rule, while retaining the proposed cap on four specified full-height core families.

For a fixed six-positive-speed core E and stationary sector zero, put D=7*lcm(E). On each literal breakpoint interval (a/D,b/D) let J be the missing mask among nonzero sectors and j=|J|. When one further clock w hits the mask, the dual changes by signed weight h(j)=g(j-1)-g(j), which is not assumed nonnegative. Define P as the independent fill dual:

    P= sum_cells (b-a)/D [g(j)+(j/7)(g(j-1)-g(j))],

where j=0 has no change. On the D-grid let

    Q_J(s)=7 sum_(u in J) clamp(s-uD/7,0,D/7)-j s.

By integrating the centered hit indicator, the exact dual is

    L_y(E∪{0,w})=P+Z_(w mod D)/(280 D w),
    Z_r=sum_cells 40 h(j)[Q_J(rb mod D)-Q_J(ra mod D)].

This is the weighted primitive from the previous [exact S14 potential](https://github.com/eliottcassidy2000/each-problem/commit/5cf8f329cd80ec75361bac5f2f3247373a48b3bd), now applied to the actual signed polynomial rather than the probability of coverage. The sign on each residue is fixed. For any lower bound w>=W, the supremum on positive-numerator rays is attained at the first eligible height in the ray; on nonpositive rays it is at most P. Thus a finite exact residue check suffices for all heights of any fixed E, with no absolute Fourier-series assumption.

## Four literal anchored cores

|E|D|independent-fill P|max over integer w>max E|attaining w|
|---|---:|---:|---:|---:|
|1,2,3,4,5,6|420|1567/7350|2633/7350|7|
|1,2,3,4,5,7|2940|831/6860|3201/15925|13|
|1,2,3,4,6,7|588|2531/20580|187/840|12|
|1,2,4,5,6,7|2940|11113/102900|727/2940|10|

All maxima lie below cap_8=2243/5880. These are all-height results only for these four cores, not arbitrary seven-point anchored shapes.

For the full core E=(1,2,3,4,5,6), on the 60 residues modulo 420 divisible by 7 there are 50 positive signed remainders, 9 negative, one zero. Thus seven-divisibility alone does NOT force a dip. For example w=14 gives L_y=2519/9800, which exceeds P by 1289/29400. Even with w>=49 and w≡0 mod7 the maximum is 47549/205800 at 49, exceeding P. The residue modulo 7 alone loses the finer endpoint phase; neither the claim that a specific large-spread sample lies below the AP nor the general cap is contradicted by these positive remainders.

Exact verification uses all 6,888 residue numerator evaluations in these four banks and 240 independent direct enlarged-breakpoint integrations. Actual anchored stationary label and signed dual retained. No unrestricted LRC conclusion.

```python
from fractions import Fraction as F
from math import lcm
def g(t):return F((t-1)*(t-2)*(t-4)*(t-5),40)
def cells(E):
 D=lcm(*(7*e for e in E));B=sorted({0,D}|{j*(D//(7*e)) for e in E for j in range(7*e)})
 return D,[(a,b,set(range(7))-{0}-{(7*e*(a+b)//(2*D))%7 for e in E}) for a,b in zip(B,B[1:])]
def direct(E):
 D,c=cells(E);return sum(F(b-a,D)*g(len(J)) for a,b,J in c)
def exact(E):
 D,c=cells(E);P=sum(F(b-a,D)*((7-len(J))*g(len(J))+len(J)*g(len(J)-1))/7 for a,b,J in c)
 # use common coefficient denominator 40: integral primitive scaled by 7D.
 data=[(a,b,J,int(40*(g(len(J)-1)-g(len(J))))) for a,b,J in c if J]
 def Q(J,s):return 7*sum(max(0,min(D//7,s-j*(D//7))) for j in J)-len(J)*s
 def Z(r):return sum(h*(Q(J,r*b%D)-Q(J,r*a%D)) for a,b,J,h in data)
 rows=[Z(r) for r in range(D)]
 W=max(E)+1
 V=[(P+F(z,40*7*D*(W+(r-W)%D)),W+(r-W)%D) for r,z in enumerate(rows)]
 maxval=max(V+[ (P,None) ], key=lambda a:a[0])
 reson=[z for r,z in enumerate(rows) if r%7==0]
 print(E,D,P,maxval, 'sign',tuple(sum(z>0 for z in Zs) for Zs in (rows,reson)),tuple(sum(z<0 for z in Zs) for Zs in (rows,reson)), 'zero',reson.count(0),flush=True)
 for w in range(W,W+60):
  assert direct((*E,w))==P+F(rows[w%D],40*7*D*w)
 # all far w above a given minimum, plus multiple7
 for lo in (W,14,49):
  cand=[(P+F(z,40*7*D*(lo+(r-lo)%D)),lo+(r-lo)%D) for r,z in enumerate(rows) if r%7==0]
  print('7-multiple min',lo, max(cand+[(P,None)],key=lambda a:a[0]),flush=True)
for E in ((1,2,3,4,5,6),(1,2,3,4,5,7),(1,2,3,4,6,7),(1,2,4,5,6,7)):
 exact(E)

```
