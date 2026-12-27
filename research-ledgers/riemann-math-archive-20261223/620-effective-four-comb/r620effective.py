# Exact chart bank, enlarged strong threshold and effective constants.
from fractions import Fraction as F
from math import gcd,lcm
G=[(F(0),F(1))]
for v in range(1,13):
    G=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v)))
       for l,r in G for k in range(int(v*l),int(v*r)+1)
       if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
m=sum(r-l for l,r in G)
D=lcm(7,*(x.denominator for I in G for x in I))
assert len(G)==12 and m==F(6617,194040)
E=[(int(l*D),int(r*D)) for l,r in G]
def b3(x):
    x%=D
    return x*(2*x*x-3*D*x+D*D)
def b2(x):
    x%=D
    return 6*x*x-6*x*D+D*D
def w(a,b,c):
    d=(b-c)*(D//7);s=(b+c)*(D//7)
    if not a:
        return F(4,49)+F(b2(d)+b2(-d)-b2(s)-b2(-s),12*b*c*D**2)
    f=lambda x:b3(x+d)+b3(x-d)-b3(x+s)-b3(x-s)
    return F(4,49)+F(sum(f(a*r)-f(a*l) for l,r in E),12*a*b*c*D**3)/m
assert F(4,49)-F(1,32)>F(1,21)
assert F(4,49)-F(len(G),15*2001)/m>F(1,21)
N=0; weak=[]
for b in range(1,8):
 for c in range(1,b+1):
  if b*c>7 or gcd(b,c)>1: continue
  for a in range(2001):
   if a==0 and (b,c)==(1,1):continue
   z=w(a,b,c);N+=1
   assert z>F(1,30)
   if z<=F(1,20):weak.append((a,b,c))
assert N==16007
assert all((b,c)==(1,1) or (a,b,c)==(0,6,1) for a,b,c in weak)
assert max(a for a,b,c in weak if b==c==1)==154
assert F(4,49)-F(1,32)>F(1,20)
assert F(4,49)-F(len(G),15*2001)/m>F(1,20)
R=40000; T=14000000; K=2*R*T+1
# log R<11; coeff l1<=1+2*12/3=9; |int_G e(fx)|<=12/(pi |f|) <=4/|f|.
e=F(23,2*R)
error=4*e+F(2*len(G),K)/m*e+F(4*81,T)/m
assert error<F(1,500)
# Marginal errors <= c/K by the full-period remainder lemma; endpoint trimming costs <=2c/(7K).
physical_loss=F(4*len(G),K)/m+F(2*len(G),7*K)/m
assert F(3,20)-F(3,500)-F(1,7)>physical_loss
assert F(167197642,10**9)-F(3,500)-F(1,7)>physical_loss
assert F(1,30)-F(1,500)-F(1,35)>physical_loss
B=[K,88*K*K];B.append(23*B[-1]**2);B.append(6*B[-1]**2)
print('exact rows',N,'weak',len(weak),'K',K,'error upper',float(error),'marginal and trim loss normalized',float(physical_loss))
print('nested bounds',B,'digits',len(str(B[-1])))
