from fractions import Fraction as F
from math import gcd,floor,ceil

def mod1(x):return x-floor(x)
def left(x,b):
    s=mod1(x+b/2)
    return s if s<=b else F(0)
def right(x,b):
    s=mod1(b/2-x)
    return s if s<=b else F(0)
def exact(v,w,b):
    assert 0<b<F(1,2) and 0<v<w
    g=gcd(v,w);m=v//g;h=b*w/(2*v)
    def val(k):
        c=F(k%m,m)
        return 2*h+left(c-h,b)+right(c+h,b)
    K={0}
    for a in [h-b/2,h+b/2,-h-b/2,-h+b/2]:
        k=floor(m*mod1(a))
        K.update((k-1,k,k+1,k+2))
    return max(b,max(val(k) for k in K))/w

def direct(v,w,b):
    h=b*w/(2*v);m=v//gcd(v,w)
    return max(b,max(2*h+left(F(k,m)-h,b)+right(F(k,m)+h,b) for k in range(m)))/w

def union(v,w,b):
    # use [-1,2] so all components touching [0,1] are untruncated.
    L=sorted((F(k,s)-b/(2*s),F(k,s)+b/(2*s)) for s in (v,w) for k in range(-s,2*s+1))
    out=[]
    for a,z in L:
        if out and a<=out[-1][1]:out[-1]=(out[-1][0],max(z,out[-1][1]))
        else:out.append((a,z))
    return max(z-a for a,z in out if z>=0 and a<=1)

if __name__=='__main__':
    n=0; hits=[]; rhs=0
    for b in [F(1,7),F(2,13),F(1,5),F(2,5),F(49,100)]:
      for w in range(2,61):
       for v in range(1,w):
        x=exact(v,w,b);y=direct(v,w,b);z=union(v,w,b)
        assert x==y==z,(v,w,b,x,y,z)
        assert x<=(b+max(b*w/v,floor(b*w/v+b)))/w
        n+=1
    print('exact vs full phase scan and direct unions:',n,flush=True)
    for v,w in [(600,1200),(601,1202),(735,1480),(801,1602),(900,1800),(700,1111)]:
        print("seam",v,w,exact(v,w,F(1,7)),"old bound",F(1,7*v)+F(2,7*w))
    # The complete packet containing every multiplier <=N-2 at N=14.
    # All subpackets containing 1 inherit the max width from monotonicity.
    for N,p in [(14,13),(13,11),(16,13),(20,19),(24,23),(30,29)]:
      K=p-1; l=F(1,N)
      L=sorted((F(j,k)-l/k,F(j,k)+l/k) for k in range(1,K+1) for j in range(-k,2*k+1))
      out=[]
      for a,z in L:
       if out and a<=out[-1][1]:out[-1]=(out[-1][0],max(z,out[-1][1]))
       else:out.append((a,z))
      M=max(z-a for a,z in out if z>=0 and a<=1)
      assert M==2*l,(N,p,M)
      print("packet",N,p,K,M)
