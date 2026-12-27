from fractions import Fraction as F
from math import gcd,lcm
b=F(1,7)
def bern(t):
 t%=1
 return t*t-t+F(1,6)
def overlap(v,w):
 g=gcd(v,w);a=v//g;c=w//g
 return b*b+(bern(F(a-c,14))-bern(F(a+c,14)))/(a*c)
def exact(v,w):
 g=gcd(v,w);a=v//g;c=w//g
 Q=14*lcm(a,c)
 # exact physical interval over primitive period: length = numerator/(gQ)
 E={0:0,Q:0}
 for k in (a,c):
  period=Q//k
  for j in range(k):
   l=j*period;h=l+period//14
   E[l]=E.get(l,0)+1;E[h]=E.get(h,0)-1
   l=(j+1)*period-period//14;h=(j+1)*period
   E[l]=E.get(l,0)+1;E[h]=E.get(h,0)-1
 live=0;safe=both=0;parts=[]
 es=sorted(E)
 for l,r in zip(es,es[1:]):
  live+=E[l];z=r-l
  safe+=z*(live==0);both+=z*(live==2);parts.append((z,live==0))
 x=lo=hi=0
 for z,ok in parts:
  x+=z*(Q*ok-safe)
  lo=min(lo,x);hi=max(hi,x)
 assert x==0
 return F(both,Q),F(hi-lo,Q*Q*g)
def bound(v,w):
 g=gcd(v,w);d=w-v
 return (b*(1-b)+F(1,8))*(F(1,v)+F(1,w))+F(d*d//g+g,4*v*w)
def main():
 tests=0;maxratio=F(0)
 for v in range(1,101):
  for d in range(1,41):
   o,q=exact(v,v+d)
   assert o==overlap(v,v+d)
   target=b*b*(1-b)**2/d
   err=abs(q-target);B=bound(v,v+d)
   assert err<=B
   maxratio=max(maxratio,err/B)
   tests+=1
 print('exact pairs',tests,'max error fraction of bound',maxratio)
 for v in (100,257,400,1000,10000):
  for d in (1,3,5):
   o,q=exact(v,v+d)
   print(v,d,'overlap',o,'d times oscillation',float(d*q),'target',float(b*b*(1-b)**2))
if __name__=='__main__':main()
