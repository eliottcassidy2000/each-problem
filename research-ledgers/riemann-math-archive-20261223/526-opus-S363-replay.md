# Standalone affine-phase replay
Run with Python 3 (standard library only).
## affine.py
```python
from fractions import Fraction as F
from itertools import combinations
from math import comb,lcm,isqrt
from random import Random
from collections import defaultdict
def actual(V,q=7):
 L=lcm(*V)*2*q;E=defaultdict(int)
 for v in V:
  z=L//(2*q*v)
  for j in range(v):
   E[(2*q*j-1)*z%L]+=1;E[(2*q*j+1)*z%L]-=1
 H=[0]*(len(V)+1);c=len(V);last=0
 for a in sorted(E):
  H[c]+=a-last;c+=E[a];last=a
 H[c]+=L-last
 assert sum(H)==L and c==len(V)
 return [F(x,L) for x in H]
def pair_bound(V,w):
 D=max((abs(w[i+2]-2*w[i+1]+w[i]) for i in range(len(w)-2)),default=0)
 return F(D,4)*sum(F((a*d-b*c)**2,a*c) for (a,b),(c,d) in combinations(V,2))

# endpoint functions e(t)=(j+s/14-b*t)/a, 0<=j<a, s=±1.
def endpoints(V):
 return [(F(14*j+s,14*a),F(b,a),-s) for a,b in V for j in range(a) for s in (-1,1)]
def cuts(V):
 E={F(0),F(1)}
 # pair equality mod 1 is necessary from the determinant congruence
 for (a,b),(c,d) in combinations(V,2):
  D=a*d-b*c
  if not D:continue
  D=abs(D)
  for h in {F(s*a+r*c,14)%1 for s in (-1,1) for r in (-1,1)}:
   for k in range(D+1):
    t=(k+h)/D
    if 0<t<1:E.add(t)
 # horizontal-seam events (endpoint crosses u=0)
 for a,b in V:
  if b:
   for k in range(b+1):
    for s in (-1,1):
     t=F(14*k+s,14*b)
     if 0<t<1:E.add(t)
 return sorted(E)
def P(x):
 x%=1
 return (x*x-x+F(1,6))/2
def solve(V,weights=None,N=None):
 E=cuts(V);ep=endpoints(V);H=[F(0)]*(len(V)+1); coeff=defaultdict(F)
 for lo,hi in zip(E,E[1:]):
  t=(lo+hi)/2
  es=sorted(((o-r*t)%1,o,r,s) for o,r,s in ep)
  c=sum(min((b*t)%1,1-(b*t)%1)<F(1,14) for a,b in V)
  last=F(0);i=0
  while i<len(es):
   pos=es[i][0]
   H[c]+=(hi-lo)*(pos-last)
   j=i+1
   while j<len(es) and es[j][0]==pos:j+=1
   change=sum(x[3] for x in es[i:j]);n=c+change
   if weights is not None and change:
    o,r=es[i][1:3]
    assert all(x[2]==r for x in es[i:j])
    coeff[r]-=(weights[n]-weights[c])*(P((N+r)*hi-o)-P((N+r)*lo-o))
   last=pos;c=n;i=j
  H[c]+=(hi-lo)*(1-last)
 assert sum(H)==1
 assert sum(i*h for i,h in enumerate(H))==F(len(V),7)
 if weights is not None:
  assert sum(coeff.values())==0
  return H,len(E)-1,dict(coeff)
 return H,len(E)-1
def val(H,k):return sum((-1)**j*comb(i,j)*h for i,h in enumerate(H) for j in range(min(k,i)+1))
def weights(k,n):return [sum((-1)**j*comb(i,j) for j in range(min(k,i)+1)) for i in range(n+1)]
if __name__=='__main__':
 rng=Random(526);checks=0
 for z in range(24):
  V=sorted(set((rng.randint(1,3),rng.randrange(5)) for _ in range(4)))
  k=min(3,len(V));w=weights(k,len(V))
  for N in [9,10,20]:
   H,K,A=solve(V,w,N);true=actual([a*N+b for a,b in V]);exact=sum(w[i]*h for i,h in enumerate(H))+sum(v/(N+r) for r,v in A.items())
   assert exact==sum(w[i]*h for i,h in enumerate(true)),(V,N,exact,true)
   assert abs(exact-sum(w[i]*h for i,h in enumerate(H)))<=F(K*max(abs(x-y) for x,y in zip(w,w[1:]))*sum(b for a,b in V),4*N*N)
   assert abs(exact-sum(w[i]*h for i,h in enumerate(H)))<=pair_bound(V,w)/N**2
   checks+=1
 for z in range(36):
  V=[(rng.randint(1,4),rng.randrange(7)) for _ in range(5)]
  w=[rng.randint(-10,10) for _ in range(len(V)+1)];N=rng.randint(1,14)
  H,K,A=solve(V,w,N);true=actual([a*N+b for a,b in V])
  limit=sum(w[i]*h for i,h in enumerate(H));exact=limit+sum(v/(N+r) for r,v in A.items())
  assert exact==sum(w[i]*h for i,h in enumerate(true))
  assert abs(exact-limit)<=pair_bound(V,w)/N**2
  checks+=1
 print('exact identities and both error bounds',checks,flush=True)
 V=[(1,i) for i in range(11)]+[(14,197),(15,211)]
 H,K=solve(V);print('slabs',K,'safe',H[0],float(H[0]),'B5',val(H,5),float(val(H,5)),flush=True)
 C=F(K*330*sum(b for a,b in V),4);delta=-val(H,5)
 n=isqrt(int(C/delta))+1
 print('C',C,'N exact bound',n,'conservative bound',isqrt(int(C/F(163,735)))+1,flush=True)
 print('moments',*[sum(comb(i,k)*h for i,h in enumerate(H)) for k in range(1,6)],flush=True)
 for k in range(1,14,2):
  w=weights(k,len(V));B=val(H,k);C=pair_bound(V,w);M=isqrt(int(C/abs(B)))+1
  print('odd order',k,'sign',1 if B>0 else -1,'B approx',float(B),'C',C,'cutoff',M,flush=True)
 print('hist',H,flush=True)
 from math import gcd
 L=lcm(*range(8,15));N=L-14
 for n in [N,N+L,N+10*L]:
  v=[a*n+b for a,b in V]
  assert gcd(*v)==1 and v[-1]>13*v[0]
  assert all(any(x%q==0 for x in v) for q in range(8,15))
  assert all(min(F(x,4*n)%1,1-F(x,4*n)%1)>F(1,14) for x in v)
 print('primitive seven-wall progression starts',N,flush=True)
```
## output
```text
exact identities and both error bounds 108
slabs 7722 safe 592626576537905712310787462534677/5086202082269857396115111299646190 0.11651652194547288 B5 -171132543332170616560347004449098299/234890059799371596111497867292751320 -0.7285644334134077
C 294961095 N exact bound 20121 conservative bound 36470
moments 13/7 78/49 447925253267940006807787128933433661/369112951113298222460925220031466360 5503501345987029724003444940083813/4062563927347621945324648648145070 138183441232671759435341880091563067/86126355259769585240882551340675484
odd order 1 sign -1 B approx -0.8571428571428571 C 0 cutoff 1
odd order 3 sign -1 B approx -0.47882423910387467 C 3216835/42 cutoff 400
odd order 5 sign -1 B approx -0.7285644334134077 C 6433670/7 cutoff 1124
odd order 7 sign -1 B approx -0.3489002358806547 C 1930101 cutoff 2353
odd order 9 sign 1 B approx 0.04258568610940969 C 6433670/7 cutoff 4646
odd order 11 sign 1 B approx 0.11389505153283841 C 3216835/42 cutoff 821
odd order 13 sign 1 B approx 0.11651652194547288 C 643367/84 cutoff 257
hist [Fraction(592626576537905712310787462534677, 5086202082269857396115111299646190), Fraction(345114635132496561174084318166117333, 1291895328896543778613238270110132260), Fraction(987231768765409691080480109016743371, 2583790657793087557226476540220264520), Fraction(35837106769385808388652224481634121, 215315888149423963102206378351688710), Fraction(113714174749061655517767096486691901, 2583790657793087557226476540220264520), Fraction(10497033728214438270201591021961151, 861263552597695852408825513406754840), Fraction(13498987180535115991843228680886537, 2583790657793087557226476540220264520), Fraction(4712228430366610894603227973874363, 2583790657793087557226476540220264520), Fraction(1848929508431736747048502610677, 1516309071474816641564833650364005), Fraction(213011808588151808937629652653, 328142069823861767491297503202980), Fraction(136830984353921845327559, 256250758372471670540572840), Fraction(61168470810143, 34812156449471310), Fraction(17393386597, 82126369780630), Fraction(409, 2036783)]
primitive seven-wall progression starts 360346
```
