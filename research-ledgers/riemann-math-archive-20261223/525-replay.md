# Transfer 525 replay
Extract files, then run python audit525.py; python bound525.py; python detached525.py. The exploratory numerical search for an adaptive fifth-order zero bound was not used in the proof.

## audit525.py

```
from fractions import Fraction as F
from math import lcm,comb,gcd
from collections import defaultdict,Counter
from random import Random
Q=range(8,15)
def blocks(V):return all(any(x%q==0 for x in V) for q in Q)
def actual(V,q=7):
 L=lcm(*V)*2*q;E=defaultdict(int)
 for v in V:
  z=L//(2*q*v)
  for j in range(v):
   E[(2*q*j-1)*z%L]+=1
   E[(2*q*j+1)*z%L]-=1
 H=[0]*(len(V)+1);c=len(V);last=0
 for a in sorted(E):
  H[c]+=a-last;c+=E[a];last=a
 H[c]+=L-last
 assert sum(H)==L and c==len(V)
 return [F(x,L) for x in H]
def b5(H):return H[0]-sum(comb(c-1,5)*H[c] for c in range(6,len(H)))
def band(V):return F(V[0],V[0]+V[-1])
def get(R,lo,hi,n):
 got=[]
 while len(got)<n:
  m=R.randint(lo,hi);V=sorted(R.sample(range(m,13*m),13))
  if blocks(V):got.append(V)
 return got
if __name__=='__main__':
 for seed,lo,hi,n in [(362,23,120,18),(3620,23,70,4),(3620,150,300,4),(3620,600,900,4)]:
  R=Random(seed);V=get(R,lo,hi,n)
  A=[b5(actual(v)) for v in V]
  assert all(band(v)>F(1,14) for v in V)
  print(seed,lo,hi,n,'B5 positive',sum(a>0 for a in A),'all band pass',n,'range',float(min(A)),float(max(A)))
  if seed==362:
   for v,a in zip(V,A):print(v,float(a),float(band(v)))
 # source second three-stratum run uses one RNG, not reseed each
 R=Random(3620)
 for lo,hi in [(23,70),(150,300),(600,900)]:
  V=get(R,lo,hi,4);A=[b5(actual(v)) for v in V]
  print('sequential source',lo,hi,sum(a>0 for a in A),float(min(A)),float(max(A)))
```

## torus525.py

```
from fractions import Fraction as F
from itertools import combinations
from math import comb,lcm
from random import Random
def exact(O,q=7):
 D={abs(a-b) for a,b in combinations(O,2)}
 E={F(0),F(1)}
 for d in D:
  for k in range(d+1):
   for s in [-1,0,1]:
    x=F(q*k+s,q*d)
    if 0<x<1:E.add(x)
 E=sorted(E);H=[F(0)]*(len(O)+1)
 for a,b in zip(E,E[1:]):
  t=(a+b)/2;L=lcm(t.denominator,2*q);w=L//(2*q);T=int(t*L)
  ev=[];c=0
  for o in O:
   x=(-o*T-w)%L;y=(-o*T+w)%L
   ev.append((x,1));ev.append((y,-1));c+=x>y
  ev.sort();Z=[0]*len(H);last=0
  for x,e in ev:
   Z[c]+=x-last;c+=e;last=x
  Z[c]+=L-last
  f=(b-a)/L
  for i,z in enumerate(Z):
   if z:H[i]+=z*f
 assert sum(H)==1 and sum(i*h for i,h in enumerate(H))==F(len(O),q)
 return H,len(E)-1
```

## bound525.py

```
from fractions import Fraction as F
from math import comb,isqrt,lcm,gcd
from audit525 import actual,b5,band
from itertools import combinations
from torus525 import exact
Q=range(8,15);L=lcm(*Q)
O=tuple(range(11))+(15,24)
H,K=exact(O);print('shape',O,'slabs',K,'safe',H[0],'B5',b5(H),'sumset',len({a+b for a in O for b in O}))
assert b5(H)<0 and len({a+b for a in O for b in O})==37
N=L-14;V=tuple(N+o for o in O)
print('one-scale named owners',N,[(q,[o for o in O if (N+o)%q==0]) for q in Q])
assert max(O)-min(O)<=55 and gcd(*V)==1 and max(V)<13*min(V)
for k in [5,7]:
 W=55;K=1+sum(3*d-1 for d in range(1,W+1));delta=F(comb(12,k),49*W)-F(43,147)
 C=F(K*12*W*comb(11,k-1),4)
 n=isqrt(int(C/delta))+1
 print('uniform',k,'delta',delta,'slabs upper',K,'error numerator',C,'N cutoff',n)
assert F(252,490)-F(43,147)==F(163,735)
C=4*(55+197+211)*(1+comb(12,5));M=int(F(C)/F(163,735))+1
N=L*((M+14+L-1)//L)-14
for N in [N,N+L,N+100*L]:
 V=tuple(range(N,N+11))+(14*N+197,15*N+211)
 assert gcd(*V)==1 and V[-1]>13*V[0]
 assert len({a+b for a in V for b in V})==46
 assert [tuple(i for i,v in enumerate(V) if v%q==0) for q in Q]==[(i,) for i in range(6,-1,-1)]
 assert all(14*min((F(v,4*N)%1),1-F(v,4*N)%1)>=1 for v in V)
 assert F(C,N)<F(163,735)
 print('two-scale start',N,'strict negative B5 margin',float(F(163,735)-F(C,N)),'witness',F(1,4*N),'sumset',46)
```

## detached525.py

```
from fractions import Fraction as F
from itertools import combinations
from math import floor,gcd
# compute width of largest strict good interval on [0,1/2]
def width(V):
 E={F(0):0,F(1,2):0}
 for v in V:
  for k in range(v//2+2):
   a=F(14*k-1,14*v);b=F(14*k+1,14*v)
   if b<=0 or a>=F(1,2):continue
   a=max(a,F(0));b=min(b,F(1,2))
   E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
 c=0;last=F(0);best=F(0)
 for x in sorted(E):
  if c==0:best=max(best,x-last)
  c+=E[x];last=x
 return best
C=set()
for a in range(1,7):
 for tail in combinations(range(a+1,a+13),11):
  V=(a,)+tail
  if sum(v<=13 for v in V)>=8:C.add(V)
K=0;cap=0;cnt=0;minw=F(1)
for V in sorted(C):
 w=width(V);assert w>0;minw=min(minw,w)
 # any larger outsider than 1/(7w) cannot cover good open cell
 Z=int(F(1,7)/w);cap=max(cap,Z)
 # detached condition z+a_min>2 a_max; z>max (always)
 for z in range(2*V[-1]-V[0]+1,Z+1):
  cnt+=1;assert width(V+(z,))>0,(V,z)
print('bounded 12-cores',len(C),'min width',minw,'max outsider cutoff',cap,'finite detached cards',cnt)
```

## audit.out

```
362 23 120 18 B5 positive 8 all band pass 18 range -0.41939396821199765 0.03873838826010456
[157, 184, 208, 217, 274, 303, 470, 737, 853, 986, 1003, 1008, 1025] 0.00995756061362675 0.13282571912013535
[151, 164, 302, 312, 396, 486, 627, 845, 881, 950, 1058, 1133, 1190] 0.02748342276891897 0.11260253542132737
[32, 60, 95, 144, 168, 172, 197, 225, 234, 236, 294, 352, 357] -0.27379994354282466 0.08226221079691516
[145, 171, 182, 266, 281, 345, 354, 372, 377, 396, 452, 461, 480] -0.1301497240824327 0.232
[89, 118, 219, 322, 360, 496, 498, 535, 683, 717, 758, 815, 858] -0.023380966274256926 0.09398099260823653
[171, 190, 207, 273, 324, 352, 421, 462, 465, 757, 763, 775, 796] -0.028671809257114624 0.1768355739400207
[190, 394, 583, 679, 756, 980, 1049, 1118, 1162, 1179, 1197, 1235, 1320] 0.028697917115882217 0.12582781456953643
[84, 91, 167, 200, 201, 260, 269, 308, 381, 528, 644, 650, 738] -0.05496608054358599 0.10218978102189781
[143, 144, 264, 269, 345, 601, 686, 733, 752, 790, 818, 954, 967] -0.011944686861940673 0.12882882882882882
[355, 386, 469, 560, 596, 715, 835, 1079, 1101, 1102, 1284, 1296, 1335] 0.03179231593810757 0.21005917159763313
[129, 223, 252, 299, 363, 372, 552, 610, 714, 747, 780, 895, 942] -0.030417258614529118 0.12044817927170869
[49, 55, 59, 72, 107, 109, 111, 112, 120, 131, 151, 254, 312] -0.41939396821199765 0.13573407202216067
[234, 339, 340, 345, 365, 394, 425, 468, 709, 867, 1134, 1200, 1221] 0.018297515674220034 0.16082474226804125
[113, 329, 474, 502, 549, 597, 630, 781, 862, 871, 944, 1079, 1140] 0.021849334914502902 0.09018355945730247
[324, 325, 474, 609, 641, 761, 770, 1001, 1160, 1220, 1279, 1323, 1374] 0.03873838826010456 0.19081272084805653
[63, 88, 107, 186, 204, 211, 260, 278, 304, 322, 341, 485, 552] -0.15324926311942402 0.1024390243902439
[103, 130, 457, 542, 552, 586, 730, 753, 823, 891, 984, 994, 1168] 0.010416363267455474 0.08103855232100708
[71, 72, 136, 158, 209, 226, 296, 364, 430, 477, 679, 710, 839] -0.056688421051200616 0.07802197802197802
3620 23 70 4 B5 positive 0 all band pass 4 range -0.28032891284031447 -0.02861824488242359
3620 150 300 4 B5 positive 4 all band pass 4 range 0.05821110716266497 0.08313668672804114
3620 600 900 4 B5 positive 4 all band pass 4 range 0.10835367036750394 0.11223693424121717
sequential source 23 70 0 -0.28032891284031447 -0.02861824488242359
sequential source 150 300 4 0.0493477091888215 0.08317838947573664
sequential source 600 900 4 0.10112318563029611 0.10984421841466946
```

## bound.out

```
shape (0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 24) slabs 664 safe 1727475517/15432777360 B5 -300684252023/262357215120 sumset 37
one-scale named owners 360346 [(8, [6]), (9, [5]), (10, [4, 24]), (11, [3]), (12, [2]), (13, [1]), (14, [0])]
uniform 5 delta 1/735 slabs upper 4566 error numerator 248618700 N cutoff 427475
uniform 7 delta 1/735 slabs upper 4566 error numerator 348066180 N cutoff 505796
two-scale start 6846826 strict negative B5 margin 0.007269901758997875 witness 1/27387304 sumset 46
two-scale start 7207186 strict negative B5 margin 0.017994862878455448 witness 1/28828744 sumset 46
two-scale start 42882826 strict negative B5 margin 0.18752105785281256 witness 1/171531304 sumset 46
```

## detached.out

```
bounded 12-cores 65 min width 5/1848 max outsider cutoff 52 finite detached cards 38
```
