from fractions import Fraction as F
from math import gcd,ceil,floor
from itertools import combinations
l=F(1,13)
def norm(t):return min(t%1,(-t)%1)
def check(a,d,v,t):
 return min(norm((a+i*d)*t) for i in range(12))>=l and norm(v*t)>=l
def witness(a,d,v):
 if d>=2:
  if v%d:
   return next(F(k,d) for k in range(d) if check(a,d,v,F(k,d)))
  b=v//d
  x=F(1,3) if b==1 or (b==2 and d==2) else l/b
  return next((k+x)/d for k in range(d) if check(a,d,v,(k+x)/d))
 if a>=2:
  left=l/a;right=(1-l)/(a+11)
  B=2*l/(right-left)
  if v>=B:
   # find good point at the endpoints or an exact equality wall:
   cand=[left,right]
   cand.extend((k+l)/v for k in range(int(left*v)-1,int(right*v)+1))
   cand.extend((k+1-l)/v for k in range(int(left*v)-1,int(right*v)+1))
   return next(t for t in cand if left<=t<=right and check(a,d,v,t))
  if a>=30:
   if v>=4:
    A=F(2*a+11,2);t0=F(1,4*v)
    t=(round(A*t0-F(1,2))+F(1,2))/A
   else:
    q=3 if v<=2 else 4;t0=F(1,q)
    t=(F(round(q*a*t0-F(1,2)),q)+F(1,2*q))/a
   assert check(a,d,v,t),(a,d,v,t)
   return t
 # fallback finite exact straddle
 S=list(range(a,a+12))+[v]
 for x,y in combinations(S,2):
  q=x+y
  for r in range(1,q//2+1):
   t=F(r,q)
   if check(a,d,v,t):return t
 return None
if __name__=='__main__':
 finite=0;bad=[]
 for a in range(2,30):
  B=int(F(2*a*(a+11),11*(a-1)))
  for v in range(1,B+1):
   if a<=v<=a+11:continue
   finite+=1
   if witness(a,1,v) is None:bad.append((a,v))
 assert bad==[(2,1)]
 print('small shifted finite bank',finite,bad,flush=True)
 n=0
 for a in range(1,31):
  for d in range(2,31):
   if gcd(a,d)!=1:continue
   for v in range(1,101):
    if v in range(a,a+12*d,d):continue
    t=witness(a,d,v);assert check(a,d,v,t)
    n+=1
 for a in range(30,151):
  for v in range(1,2*a):
   if a<=v<=a+11:continue
   t=witness(a,1,v);assert check(a,1,v,t)
   n+=1
 print('constructed witnesses',n)
