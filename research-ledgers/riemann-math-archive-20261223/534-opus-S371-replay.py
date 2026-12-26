from collections import Counter
from fractions import Fraction as F
from itertools import product, combinations
from math import gcd,lcm
import random
def cells(A):
    D=lcm(*A)
    E=sorted({j*(D//a) for a in A for j in range(a+1)})
    return D,[(y-x,tuple(a*x//D for a in A)) for x,y in zip(E,E[1:])]
def direct(A,M):
    D=lcm(*A)*M
    E=sorted({0,D}|{j*(D//(M*a)) for a in A for j in range(M*a+1) if j%M in (1,M-1)})
    return sum((F(y-x,D)*prod_int((M-2 if (a*M*x//D)%M in (0,M-1) else -2) for a in A)/M**len(A) for x,y in zip(E,E[1:])),F(0))
def prod_int(vals):
    z=1
    for v in vals:z*=v
    return z
def trace(A,M):
    k=len(A); D,B=cells(A); units=[u for u in range(M) if gcd(u,M)==1]
    cr=[sum(1 for x in units if False) for _ in range(M)]
    # Ramanujan sums via divisor inclusion-exclusion: c_M(j)=sum_{d|gcd(M,j)} d*mu(M/d)
    def mob(n):
        p=2;s=1
        while p*p<=n:
            if n%p==0:
                n//=p;s=-s
                if n%p==0:return 0
            p+=1
        return -s if n>1 else s
    cr=[sum(d*mob(M//d) for d in range(1,M+1) if M%d==j%d==0) for j in range(M)]
    res=[r for r in range(1,M) if 2*r%M]
    seen=set(); orbit=[]
    for r in product(res,repeat=k):
        if sum(a*b for a,b in zip(A,r))%M or r in seen:continue
        O={tuple(u*b%M for b in r) for u in units};seen|=O
        # Polynomial product ∏(1+z^r); length-M cyclic convolution.
        P=[0]*M;P[0]=1
        for b in r:P=[P[i]+P[(i-b)%M] for i in range(M)]
        H=[0]*M
        for w,h in B:H[sum(a*b for a,b in zip(r,h))%M]+=w
        s=sum(P[i]*H[j]*cr[(i+j)%M] for i in range(M) for j in range(M))
        stab=len(units)//len(O)
        orbit.append(F(s,D*M**k*stab))
    return sum(orbit,F(0)),orbit,len(seen)
if __name__=='__main__':
    archived=[(2,3,5),(11,13,17),(31,37,41),(6,10,15),(5,7,11),(101,103,107),(1,2,3),(3,4,5),(13,17,23),(9,16,25),(7,11,19),(4,9,13)]
    for A in archived:
        v,o,n=trace(A,14);assert v==direct(A,14),(A,v,direct(A,14))
        print(A,v,float(v),n,len(o),sum(x>0 for x in o),sum(x<0 for x in o),sum(map(abs,o)),flush=True)
    rng=random.Random(534);count=0
    for M in (4,6,8,10,12,14,16):
        for k in (2,3,4):
            for _ in range(8):
                A=tuple(sorted(rng.sample(range(1,40),k)))
                g=gcd(*A);A=tuple(a//g for a in A)
                v,o,n=trace(A,M); assert v==direct(A,M),(M,A,v,direct(A,M));count+=1
    for A in [(1,2,3,4,5),(3,5,7,11,13),(6,10,15,21,35)]:
        v,o,n=trace(A,14);assert v==direct(A,14);print(A,v,n,len(o),sum(map(abs,o)),flush=True);count+=1
    print('exact comparisons',count+len(archived))
def char_num(A,M):
    # (2i)^k C computed by exact character trace, independent of the lemma.
    k=len(A);units=[u for u in range(M) if gcd(u,M)==1]
    # elementary exact Ramanujan formula for the small test moduli
    def mu(n):
        if n==1:return 1
        p=next(d for d in range(2,n+1) if n%d==0)
        return 0 if n%(p*p)==0 else -mu(n//p)
    cr=[sum(d*mu(M//d) for d in range(1,M+1) if M%d==j%d==0) for j in range(M)]
    Z=0
    E=list(product((-1,1),repeat=k))
    for r in product(range(M),repeat=k):
        if sum(a*b for a,b in zip(A,r))%M:continue
        Z+=sum(prod_int(e)*cr[sum(a*b for a,b in zip(r,e))%M] for e in E)
    assert Z%len(units)==0
    return Z//len(units)
def char_prediction(A,M):
    if len(A)%2:return 0
    if gcd(A[0],M)!=1:return 0
    a=A[0]%M
    if any(b%M not in (a,-a%M) for b in A):return 0
    return 2*M**(len(A)-1)*prod_int(1 if b%M==a else -1 for b in A)
if __name__=='__main__':
    c=0
    for M in (4,6,8,10,14):
        for k in (2,3,4):
            for i in range(4):
                A=tuple(rng.randrange(1,22) for _ in range(k))
                if i==0:A=tuple(1+(M-2)*(j%2)+M*j for j in range(k))
                g=gcd(*A);A=tuple(a//g for a in A)
                assert char_num(A,M)==char_prediction(A,M),(A,M)
                c+=1
    print('exact character checks',c)
