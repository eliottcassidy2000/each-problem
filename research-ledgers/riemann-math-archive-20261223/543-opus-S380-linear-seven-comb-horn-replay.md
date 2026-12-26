# Exact replay (Python 3)

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm,ceil,floor
from functools import lru_cache
# Rational-only checks for numerical bounds in the proof.
M=256;C=10**9
# sqrt(M^3)=4096; 1.8 bounds sqrt(2)*L2 tail constant.
assert F(1,196)-F(36,10*4096)-F(1,3*256)>F(1,400)
assert F((16*257+2)*256,C)<F(1,210)
assert C>288*257
assert F(56*257*12,C)<F(1,5000)
loss=F(960*(1+137*257)*12*100,C*99)
assert loss<F(42,100)
assert (1-loss)*F(99,100)**2*F(1,672)>F(1,1344)
print('explicit constants, loss ratio',loss,float(loss))
# Rate supports, exact cover witnesses.
R=sorted({F(p,q) for p in range(1,7) for q in range(1,p+1) if p+q<=7 and gcd(p,q)==1})
sets=[]
for k in range(1,8):
 for tail in combinations(R[1:],k-1):
  S=(F(1),)+tail
  if not all((x/y).numerator+(x/y).denominator<=7 for x,y in combinations(S,2)):continue
  d=lcm(*(x.denominator for x in S));A=[int(x*d) for x in S];sets.append(A)
assert len(sets)==32 and max(lcm(*A) for A in sets)==12
def comps(n,k):
 if k==1:
  if n>0:yield (n,)
 else:
  for i in range(1,n-k+2):
   for tail in comps(n-i,k-1):yield (i,)+tail
def packing(A,C):
 D=7*lcm(*A);full=(1<<D)-1;masks=[]
 for a in A:
  step=D//a;w=step//7
  masks.append([sum(1<<((s+j*step+k)%D) for j in range(a) for k in range(w)) for s in range(D)])
 @lru_cache(None)
 def go(used,c):
  if used==full:return () if not any(c) else None
  i=((full^used)&-(full^used)).bit_length()-1
  for j,k in enumerate(c):
   if k and not used&masks[j][i]:
    cc=list(c);cc[j]-=1;z=go(used|masks[j][i],tuple(cc))
    if z is not None:return ((A[j],i),)+z
  return None
 return go(0,C)
def norm(x):return abs(x-round(x))
# exact strip-line witness on an arbitrary named interval using no physical comb scan.
def witness(A,B,lo,hi,N):
 lines={(F(0),F(0)),(F(0),F(1))}
 for a,b in zip(A,B):
  v=min(b*lo,b*hi);w=max(b*lo,b*hi)+a
  for sign in (-1,1):
   for j in range(ceil(v-F(sign,14)),floor(w-F(sign,14))+1):
    lines.add((F(-b,a),(F(j)+F(sign,14))/a))
 cuts={lo,hi}
 for (u,p),(v,q) in combinations(lines,2):
  if u!=v:
   t=(q-p)/(u-v)
   if lo<t<hi:cuts.add(t)
 pts=sorted(cuts);left,right=max(zip(pts,pts[1:]),key=lambda t:t[1]-t[0]);t=(left+right)/2
 active=sorted((u*t+p,u,p) for u,p in lines if 0<=u*t+p<=1)
 for (x,u,p),(y,v,q) in zip(active,active[1:]):
  if x==y or not all(norm(a*(x+y)/2+b*t)>F(1,14) for a,b in zip(A,B)):continue
  m=(u+v)/2;c=(p+q)/2
  assert (N-m)*(right-left)>1
  Z=floor((N-m)*left-c)+1;ans=(Z+c)/(N-m)
  assert left<ans<right
  assert all(norm((a*N+b)*ans)>F(1,14) for a,b in zip(A,B))
  return ans,len(lines),len(pts)-1
 raise AssertionError('no gap')
num=0;large=0;cells=0;maxarc=0
for A in sets:
 D=7*lcm(*A)
 for C0 in comps(7,len(A)):
  hit=packing(A,C0)
  if hit is None:continue
  aa=[a for a,s in hit];bb=[-(2*a*s+D//7) for a,s in hit];maxarc=max(maxarc,sum(aa));t0=F(1,2*D)
  assert all((D*F(b,a)).denominator==1 for a,b in zip(aa,bb))
  for L in [F(1,5),F(1,64),F(1,4096)]:
   N=ceil(F(10**9,L))+1+max(map(abs,bb))
   ans,n,cells0=witness(aa,bb,t0-L/2,t0+L/2,N)
   num+=1;large=max(large,n);cells=max(cells,cells0)
print('explicit witnesses',num,'max line count',large,'max cells',cells,'max arc count',maxarc)
assert num==63 and maxarc==30
# Finite first-killer caps for all six-subsets of both reference founders.
def sub(E,r):
 z=[]
 for a,b in E:
  t=a
  for j in range(ceil(r*a-F(1,14)),floor(r*b+F(1,14))+1):
   x=F(14*j-1,14*r);y=F(14*j+1,14*r)
   if t<x:z.append((t,min(x,b)))
   t=max(t,y)
   if t>=b:break
  if t<b:z.append((t,b))
 return z
for founder in [tuple(range(1,14)),tuple(range(1,12))+(13,24)]:
 vals=[]
 for core in combinations(founder,6):
  E=[(F(0),F(1))]
  for r in core:E=sub(E,r)
  assert E
  L=max(b-a for a,b in E);vals.append((L,core))
 L,core=min(vals);print('six cores',len(vals),'worst longest-component',L,core,'strict cap first speed',ceil(F(10**9,L))-1)
```
```text
explicit constants, loss ratio 14084/34375 0.40971636363636366
explicit witnesses 63 max line count 343 max cells 1920 max arc count 30
six cores 1716 worst longest-component 23/1092 (1, 6, 7, 8, 10, 13) strict cap first speed 47478260869
six cores 1716 worst longest-component 23/1092 (1, 6, 7, 8, 10, 13) strict cap first speed 47478260869
```
