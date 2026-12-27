from fractions import Fraction as F
from math import gcd

def windows(p,l):
    return [(F(s,p)-(F(1,p)-l)/pow(s,-1,p), F(s,p)+(F(1,p)-l)/(p-pow(s,-1,p))) for s in range(1,p) if gcd(s,p)==1]

def cut(L,w,l):
    out=[]
    for a,b in L:
      for j in range(int(a*w)-1,int(b*w)+1):
        x=max(a,(j+l)/w);y=min(b,(j+1-l)/w)
        if x<y:out.append((x,y))
    return out

def cover(L,w,l):
    for a,b in L:
        # one closed bad interval contains open cell
        u=w*b-l;v=w*a+l
        if -((-u.numerator)//u.denominator)>v.numerator//v.denominator:return False
    return True

def brute_windows(p,l):
    L=[(F(0),F(1))]
    for w in range(1,p):L=cut(L,w,l)
    return L

def pairs(p):
    l=F(1,p+1);L=windows(p,l)
    assert L==brute_windows(p,l), (p,L,brute_windows(p,l))
    bound=2*(p-1)*(2*p+1)
    ans=[];n=0
    for v in range(p+1,bound):
        J=cut(L,v,l)
        assert J
        W=min(bound,int(2*l/max(b-a for a,b in J)))
        step=1 if v%p==0 else p
        for w in range((v//step+1)*step,W+1,step):
          n+=1
          if cover(J,w,l):ans.append((v,w))
    return n,ans

if __name__=='__main__':
    total=hits=0
    for p in range(3,41):
        n,a=pairs(p);q=next(i for i in range(2,p) if gcd(i,p)==1)
        expected={tuple(sorted((k*p,w))) for k in range(2,q+1) for w in (p+1,2*p+1)}|{(2*p,3*p+2)}
        assert set(a)==expected,(p,a,expected)
        total+=n;hits+=len(a)
        print(p,n,len(a),a,flush=True)
    print("total",total,"surviving",hits)
