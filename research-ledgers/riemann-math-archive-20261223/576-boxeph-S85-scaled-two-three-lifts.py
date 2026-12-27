from fractions import Fraction as F
from math import gcd
from random import Random
from itertools import combinations

def check_lifts(p,g):
    q=p*g
    ts=[s+p*k for s in range(1,p) if gcd(s,p)==1 for k in range(g)]
    masks=[]
    for v in range(q):
        if v%g:
            mask=sum((min(v*t%q,(-v*t)%q)>=g)<<i for i,t in enumerate(ts))
            masks.append(mask)
    for i,m in enumerate(masks):
        for n in masks[i:]:
            assert m&n,(p,g,m,n)
    return len(masks)*(len(masks)+1)//2

def clearance(S):
    # exact straddle maximum; distinct positive speeds
    best=F(0)
    for a,b in combinations(S,2):
        den=a+b
        for r in range(1,den//2+1):
            mn=min(min(v*r%den,(-v*r)%den) for v in S)
            best=max(best,F(mn,den))
    return best

def predicted(p,g,v,w):
    k=[x//g for x in (v,w) if x%g==0]
    if not k:return F(1,p)
    assert len(k)==1
    k=k[0]
    return F(1,p) if k%p else F(k,p*(k+1))

from math import gcd
from itertools import combinations_with_replacement
from collections import Counter
def test(p,g):
    q=p*g
    ts=[s+p*k for s in range(1,p) if gcd(s,p)==1 for k in range(g)]
    masks=Counter(sum((min(v*t%q,(-v*t)%q)>=g)<<i for i,t in enumerate(ts)) for v in range(q) if v%g)
    L=list(masks)
    for i,m in enumerate(L):
      for j in range(i,len(L)):
       a=m&L[j]
       for n in L[j:]:
        assert a&n,(p,g,i,j,n)
    return len(L)*(len(L)+1)*(len(L)+2)//6

if __name__=="__main__":
    n=0
    for p in range(7,41):
        for g in range(2,21):
            n+=check_lifts(p,g)
    print('two-offscale residue pair checks',n,flush=True)
    rng=Random(576)
    for i in range(180):
        p=rng.randrange(8,17);g=rng.randrange(2,8)
        B=set(g*j for j in range(1,p))
        if i%2: 
            v=g*rng.randrange(p,3*p);w=rng.choice([j for j in range(1,3*p*g) if j%g])
        else:
            v,w=rng.sample([j for j in range(1,3*p*g) if j%g],2)
        ans=clearance(sorted(B|{v,w}));exp=predicted(p,g,v,w)
        assert ans==exp,(p,g,v,w,ans,exp)
    print('exact mixed height tests 180')

    n=0
    for p in (11,13,17,19,23,29,31):
        for g in range(2,21):n+=test(p,g)
    print("distinct-mask triples",n)
