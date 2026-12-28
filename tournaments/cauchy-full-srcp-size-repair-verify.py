from collections import Counter
from itertools import combinations
from math import prod

# Lexicographic arc masks from Gauss's complete <=6 component bank.
F=[[3,2,3],[4,4,5],[5,8,9],[5,10,9],[5,12,11],[5,40,15],[5,41,13],[5,76,15],[6,16,17],[6,18,15],[6,20,19],[6,24,23],[6,80,27],[6,81,23],[6,83,17],[6,88,33],[6,89,25],[6,144,37],[6,145,33],[6,146,31],[6,148,37],[6,152,37],[6,153,29],[6,154,29],[6,156,33],[6,177,29],[6,280,41],[6,344,43],[6,408,45],[6,1332,45]]

def core(n,mask):
    A=[[False]*n for _ in range(n)]
    arcs=[];idx={}
    for i in range(n):
        for j in range(i+1,n):
            k=len(arcs);arcs.append([0,0]);idx[i,j]=idx[j,i]=k
            A[i][j]=bool(mask>>k&1);A[j][i]=not A[i][j]
    def dfs(path,used):
        r,u=path[0],path[-1]
        if len(path)>=3 and len(path)%2 and A[u][r]:
            k=(len(path)-3)//2
            for i,j in zip(path,path[1:]+path[:1]):arcs[idx[i,j]][k]+=1
        for j in range(r+1,n):
            if not used>>j&1 and A[u][j]:dfs(path+[j],used|1<<j)
    for r in range(n):dfs([r],1<<r)
    d=[[0]*n for _ in range(1<<n)]
    for i in range(n):d[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if d[S][i]:
                for j in range(n):
                    if not S>>j&1 and A[i][j]:d[S|1<<j][j]+=d[S][i]
    h=Counter(map(tuple,arcs));h.pop((0,0),None)
    return h,sum(d[-1])

def rank(A,p=101):
    piv={}
    for r in A:
        v=[x%p for x in r]
        for i in range(len(v)):
            if not v[i]:continue
            if i in piv:
                q=v[i];v=[(a-q*b)%p for a,b in zip(v,piv[i])]
            else:
                q=pow(v[i],-1,p);piv[i]=[a*q%p for a in v];break
    return len(piv)

def vp(h,p):
    v=0
    while h%p==0:h//=p;v+=1
    return v

H=[]
for n,m,v in F:
    h,w=core(n,m);assert v==w;H.append(h)
keys=sorted(set().union(*[set(h) for h in H]));assert len(F)==30 and len(keys)==26
A=[[h.get(k,0) for h in H] for k in keys]
Z=[[int(n==k) for n,m,v in F] for k in range(3,7)]
V=[[vp(v,p) for n,m,v in F] for p in [3,5,7,11,13,17,19,23,29,31,37,41,43]]
assert rank(A)==26
assert rank(A+Z)==30
assert rank(A+V)==30
for k in range(5):
    for z in combinations(Z,k):assert rank(A+list(z))==26+k
print("30 founder columns, 26 distinct nonzero profiles, rank 26; both augmented ranks 30; every size-row subset independently repairs one dimension.")
