from collections import defaultdict
from itertools import product
from math import gcd
from functools import reduce
from sympy import Matrix, ZZ
from sympy.matrices.normalforms import smith_normal_form
def add(*xs):
    out=defaultdict(int)
    for x in xs:
        for w,k in x.items():out[w]+=k
    return {w:k for w,k in out.items() if k}
def scale(x,s):return {w:s*k for w,k in x.items() if s*k}
def mul(x,y):
    out=defaultdict(int)
    for u,a in x.items():
        for v,b in y.items():out[u+v]+=a*b
    return {w:k for w,k in out.items() if k}
def br(x,y):return add(mul(x,y),scale(mul(y,x),-1))
def lynd(w):return all(w<w[i:]+w[:i] for i in range(1,len(w)))
def lb(w,x,y,B):
    if len(w)==1:return (x,y)[w[0]]
    for i in range(1,len(w)):
        if lynd(w[i:]):return B(lb(w[:i],x,y,B),lb(w[i:],x,y,B))
    raise RuntimeError(w)
X=[{(i,):1} for i in range(4)]
def deriv(i,j):
    A=[{} for _ in X];A[i]=br(X[i],X[j]);A[j]=br(X[j],X[i]);return tuple(A)
def apply(A,P):
    out=defaultdict(int)
    for w,n in P.items():
        for i,j in enumerate(w):
            for u,c in A[j].items():out[w[:i]+u+w[i+1:]]+=n*c
    return {w:k for w,k in out.items() if k}
def dbr(A,C):return tuple(add(apply(A,c),scale(apply(C,a),-1)) for a,c in zip(A,C))
def ds(*As):return tuple(add(*ps) for ps in zip(*As))
def dc(A,s):return tuple(scale(p,s) for p in A)
x,y=X[:2];z=scale(add(x,y),-1)
a,b,c,d,e,f=[deriv(i,j) for i,j in [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]]
ports=[(a,ds(d,e)),(ds(b,d),f),(d,f),(ds(a,b),ds(e,f)),(a,d)]
def rows(cols):
    keys=sorted(set().union(*(set(c) for c in cols)))
    return [(k,[c.get(k,0) for c in cols]) for k in keys]
def pent(w):
    ts=[lb(w,L,R,dbr) for L,R in ports]
    P=ds(*[dc(t,s) for t,s in zip(ts,[1,1,-1,-1,-1])])
    return {(i,)+w:k for i,p in enumerate(P) for w,k in p.items()}

from math import lcm
from sympy.matrices.normalforms import hermite_normal_form
expected7=[-16,48,-80,-80,32,-19,173,80,32,-17,99,-61,-109,-48,65,-64,-48,16]
expected6mod7=[1,1,1,1,3,5,1,3,1]
for degree in [6,7]:
    ws=[w for w in product(range(2),repeat=degree) if lynd(w)]
    tw=rows([add(lb(w,x,y,br),lb(w,y,x,br)) for w in ws])
    th=rows([add(lb(w,x,y,br),lb(w,z,x,br),lb(w,y,z,br)) for w in ws])
    pe=rows([pent(w) for w in ws])
    P=tw+th+pe
    for name,R in [("cycles",tw+th),("all",P)]:
        U=list(dict.fromkeys(tuple(v) for _,v in R))
        M=Matrix(U);S=smith_normal_form(M,domain=ZZ)
        diag=[abs(int(S[i,i])) for i in range(min(S.shape))]
        exp=([1]*6+[0]*3 if name=="cycles" else [1]*8+[7]) if degree==6 else ([1]*12+[0]*6 if name=="cycles" else [1]*17+[0])
        assert diag==exp,(degree,name,diag)
        print(degree,name,"rows",len(R),"distinct",len(U),"SNF",diag,flush=True)
    if degree==6:
        assert all(sum(a*b for a,b in zip(v,expected6mod7))%7==0 for _,v in P)
        H=add(*(scale(lb(w,x,y,br),c) for w,c in zip(ws,expected6mod7)))
        assert br(y,H)[tuple(map(int,"0000011"))]==-1
    else:
        A=Matrix([v for _,v in P]);assert all(t==0 for t in A*Matrix(expected7))
        H=add(*(scale(lb(w,x,y,br),c) for w,c in zip(ws,expected7)))
        YH=br(y,H)
        assert reduce(gcd,[abs(v) for v in YH.values()])==1
        assert min(abs(v) for v in YH.values())==4
        assert YH[tuple(map(int,"01110101"))]==-115
        assert YH[tuple(map(int,"01110111"))]==-288
        assert 5*(-115)-2*(-288)==1
        def matmul(A,B):return tuple(sum(A[3*i+k]*B[3*k+j] for k in range(3)) for i in range(3) for j in range(3))
        def mbr(A,B):return tuple(a-b for a,b in zip(matmul(A,B),matmul(B,A)))
        def msum(L):return tuple(sum(t[k] for t in L) for k in range(9))
        V=(0,1,0,0,0,0,0,0,0); W=(0,0,11,1,0,0,0,0,0)
        H0=msum([tuple(c*z for z in lb(w,V,W,mbr)) for w,c in zip(ws,expected7)])
        Q=mbr(W,H0)
        assert Q==(-32,0,0,0,32,2079,0,0,0)
        assert Q[4]*(-65)+Q[5]==-1
        print("weight 7 primitive line",expected7,"affine action",Q,"unit value",-1,flush=True)
