from fractions import Fraction as F
from itertools import combinations
from math import ceil

def clip(G,v):
    out=[]
    for l,r in G:
        for k in range(int(l*v),int(r*v)+1):
            c=max(l,F(14*k+1,14*v));d=min(r,F(14*k+13,14*v))
            if c<d:out.append((c,d))
    return out

def longest(G):return max((r-l for l,r in G),default=F(0))
cases=0;maxratio=F(0);minratio=F(1);worst=None;maxa=maxb=0;unclosed=[];exceptions=0;last_tests=0;largest_c=0;bad=[]
for P in combinations(range(1,13),10):
    G=[(F(0),F(1,2))]
    for p in P:G=clip(G,p)
    L=longest(G)
    A=ceil(F(13,7)/L)
    maxa=max(maxa,A)
    for a in range(13,A):
        H=clip(G,a); h=longest(H)
        if h==0:unclosed.append((P,a));continue
        B=ceil(F(6,7)/h)
        maxb=max(maxb,B)
        for b in range(a+1,B):
            cases+=1
            l=longest(clip(H,b));ratio=b*l
            if ratio<minratio:minratio=ratio;worst=(P,a,b,l)
            if ratio<=F(1,7):
                exceptions+=1
                C=int(1/(7*l));largest_c=max(largest_c,C)
                for c in range(b+1,C+1):
                    last_tests+=1
                    if not clip(clip(H,b),c):bad.append((P,a,b,c))
            if l:maxratio=max(maxratio,1/(3*ratio))
print("exceptions",exceptions,"last_tests",last_tests,"max_c",largest_c,"bad",bad)
print("cases",cases,"A",maxa,"B",maxb,"min bL",minratio,"worst",worst,"maxR",maxratio,"unclosed",unclosed,flush=True)
