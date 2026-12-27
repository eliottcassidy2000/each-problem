from fractions import Fraction as F
from math import factorial, lcm, gcd
from random import Random

def B2(x):
    x=x%1
    return x*x-x+F(1,6)

def formula(A,B,C,t):
    u=A*t;d=F(B-C,14);s=F(B+C,14)
    return F(1,49)+(B2(u+d)+B2(u-d)-B2(u+s)-B2(u-s))/(2*B*C)

def bad(v,z):
    # |v*y+z| mod 1 < 1/14
    out=[]
    for k in range(int(z)-2,int(z+v)+3):
        l=max(F(0),(k-F(1,14)-z)/v);r=min(F(1),(k+F(1,14)-z)/v)
        if r>l:out.append((l,r))
    return out

def direct(A,B,C,t):
    # x=(t+j)/C, f1=C*y, f2=-A*x-B*y.
    left=bad(C,F(0));tot=F(0)
    for j in range(C):
        right=bad(B,A*(t+j)/C)
        tot+=sum(max(F(0),min(r,s)-max(l,k)) for l,r in left for k,s in right)
    return tot/C

rng=Random(611);n=0
for _ in range(700):
    A=rng.randrange(-20,21);B=rng.randrange(1,16);C=rng.randrange(1,16)
    if gcd(gcd(A,B),C)>1:continue
    t=F(rng.randrange(1,100),100)
    f=formula(A,B,C,t);g=direct(A,B,C,t)
    assert f==g,(A,B,C,t,f,g)
    assert abs(f-F(1,49))<=F(1,4*B*C)
    n+=1
K0=26754;D=14*12*24**2;K1=78*D**3;M=lcm(*range(1,25))
B0=57*factorial(7)*K0**7;B1=(57+6*4095)*K1*M
assert F(39,K0+2)<F(1,686)
assert F(5,2)*57/(27*4096)<F(1,686)
assert F(1,49)-F(1,100)>F(1,98)
assert F(39,K1+2)<F(1,2*D**3)
print('checks',n,'K0',K0,'D',D,'K1',K1,'M',M,'B0',B0,'B1',B1,'digits',len(str(max(B0,B1))))
