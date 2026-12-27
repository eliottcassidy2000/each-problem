from fractions import Fraction as F
from math import gcd

def dist(t):
 x=t%1
 return min(x,1-x)
def witness(x,q,e):
 rho=F(x,q);l=[k*x//q for k in range(13)];h=l[12]+(e==-1)
 if rho<F(1,11):
  if h==0:return None
  u,z=F(1,12),F(1,3)
 else:
  c=2*l[11]-11*l[2];assert c
  z=F(1 if c>0 else -1,40);u=F(7,13)+z*F(l[2]+l[11],13)
 forms=[u,u-z]+[k*u-l[k]*z for k in range(2,12)]+[12*u-h*z]
 assert min(map(dist,forms))>=F(1,13)+F(1,520)
 # solve u-grid rounding exactly: t=(z+j)/q, x*j mod q can be arbitrary; nearest u to shift.
 J=round(q*u-x*z)%q;j=(J*pow(x,-1,q))%q;t=(z+j)/q
 V=[x,q-x]+[k*x%q for k in range(2,12)]+[(e*12*x)%q]
 assert min(dist(a*t) for a in V)>F(1,13)
 return t
if __name__=='__main__':
 from random import Random
 rng=Random(583);n=0;ap=0
 for _ in range(20000):
  v=rng.randrange(240,10**8);q=13*v+1;x=rng.randrange(1,q)
  if gcd(x,q)>1:continue
  for e in [-1,1]:
   w=witness(x,q,e);n+=w is not None;ap+=w is None
 print('constructive tests',n,'literal AP cases',ap)
