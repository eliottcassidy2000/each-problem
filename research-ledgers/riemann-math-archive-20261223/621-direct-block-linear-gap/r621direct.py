from fractions import Fraction as F
from math import gcd,lcm
G=[(F(0),F(1))]
for v in range(1,13):
    G=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v)))
       for l,r in G for k in range(int(v*l),int(v*r)+1)
       if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
m=sum(r-l for l,r in G);c=len(G);D=lcm(7,*(x.denominator for I in G for x in I))
assert c==12 and m==F(6617,194040)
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
N=0;weak=[];mn=F(1)
for b in range(1,8):
 for q in range(1,b+1):
  if b*q>7 or gcd(b,q)>1:continue
  for a in range(2001):
   if not a and (b,q)==(1,1):continue
   z=w(a,b,q);N+=1;mn=min(mn,z)
   if z<=F(27,500):weak.append((a,b,q))
assert N==16007 and mn==F(1842965,53571232)
assert all((b,q)==(1,1) or (b,q)==(6,1) for a,b,q in weak)
assert max(a for a,b,q in weak if b==q==1)==167
assert F(4,49)-F(1,40)>F(27,500)
assert F(4,49)-F(c,15*2001)/m>F(27,500)
Q=450;K=414000
def err(q,high):
    # complete-block missing fraction plus within-block shift
    return F(2,Q+1)*min(1,F(2,7)+F(1,q))+F(c*(q+1),K)/m*high
for q in range(1,4):assert err(q,F(2,7))<F(1,200)
for q in range(4,Q+1):
    lo=F(4,49)-F(1,4*q*q);hi=F(4,49)+F(1,4*q*q)
    assert lo-err(q,hi)>F(49,1000)
assert F(501,K)<F(1,Q+1)
loss=F(c,K)/m*(F(40,49)+F(2,7))
wide_loss=F(c,K)/m*(F(30,49)+F(6*29,35**2)+F(2,35))
assert F(3*49,1000)-F(1,7)>loss
assert F(167197642,10**9)-F(3,200)-F(1,7)>loss
assert mn-F(1,200)-F(1,35)>wide_loss
B=[K,41*K,16*41*K,7*16*41*K]
if __import__('sys').argv[1:]!=['weights']: print('chart rows',N,'weak',len(weak),'K',K,'linear nested',B)
if __import__('sys').argv[1:]!=['weights']: print('close loss',float(loss),'wide loss',float(wide_loss),'wide pair margin',float(mn-F(1,200)-F(1,35)))
# Export exact downward rounded MST weights for span 501
if __import__('sys').argv[1:]==['weights']:
 for a in range(1,502):print(int(10**9*w(a,1,1)))
if __import__('sys').argv[1:]!=['weights']:
    k,j=10000,2500
    l,r=F(14*j+1,14*k),F(14*j+13,14*k)
    J=[(l,r)];counts=[]
    for v in range(k+1,k+4):
        counts.append(sum(F(14*n-1,14*v)<r and F(14*n+1,14*v)>l for n in range(int(l*v)-1,int(r*v)+2)))
        J=[(max(a,F(14*n+1,14*v)),min(b,F(14*n+13,14*v))) for a,b in J for n in range(int(a*v),int(b*v)+1) if max(a,F(14*n+1,14*v))<min(b,F(14*n+13,14*v))]
    L=max(b-a for a,b in J);avg=sum(b-a for a,b in J)/len(J)
    assert counts==[1,1,1] and len(J)==4 and L/avg<F(101,100)
    print('three tooth local obstruction',counts,'ratio',float(L/avg),'scaled gap',float(L*(k+3)))
    for j,z in enumerate([F(13,84),F(9,88),F(15,208)],1):
        bounds=[]
        for i in range(j):
            r=5-i;s=j-i;t=F(6*r,7*(7-r))
            bounds.append((1-F(s,r))*t/(s*t+2*s+1))
        assert min([z,*bounds])==[F(13,84),F(9,88),F(3,47)][j-1]
