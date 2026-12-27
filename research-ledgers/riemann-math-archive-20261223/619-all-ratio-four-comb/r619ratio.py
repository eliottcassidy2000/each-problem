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
N=0;minimum=None;mins=[];weak=[]
for b in range(1,8):
    for c in range(1,b+1):
        if b*c>7 or gcd(b,c)>1: continue
        W=[(w(a,b,c),a,b,c) for a in range(2001) if a or (b,c)!=(1,1)]
        N+=len(W);v=min(W);mins.append(v)
        weak.extend((a,b,c) for x,a,b,c in W if x<=F(1,21))
        minimum=v if minimum is None else min(minimum,v)
assert minimum[0]>F(1,35)
assert all(b==c==1 or (b,c,a)==(6,1,0) for a,b,c in weak)
assert all(x>F(1,21) for x,a,b,c in mins if c<b<=5*c)
print('rows',N,'min',minimum,float(minimum[0]),'weak',len(weak),'nonunit ratio weak',[v for v in weak if v[1:]!=(1,1)])
for x,a,b,c in mins:print((b,c),a,x,float(x))
# A literal near-uniform interval refutes arbitrary-interval gap ratio 4/3.
I=[(F(249,1000),F(251,1000))]
K=10000
def clip(I,k):
    return [(max(l,F(14*j+1,14*k)),min(r,F(14*j+13,14*k)))
            for l,r in I for j in range(int(k*l),int(k*r)+1)
            if max(l,F(14*j+1,14*k))<min(r,F(14*j+13,14*k))]
for k in range(K,K+4): I=clip(I,k)
L=max(r-l for l,r in I);mean=sum(r-l for l,r in I)/len(I)
assert L<F(1,7*(K+3)) and L<4*mean/3
print('arbitrary interval counterexample',len(I),'max',L,'scaled',float(L*(K+3)),'max/mean',float(L/mean))
