"""Exact seven-core replay for the unrestricted full SRCP counterexample."""
from collections import Counter
from math import prod
R=[(3,2,3,18),(4,4,5,-10),(5,68,13,3),(5,76,15,1),(5,258,9,-9),(5,97,11,5),(6,8706,17,-2)]

def core(n,mask):
    A=[[False]*n for _ in range(n)]
    arcs=[]
    idx={}
    for i in range(n):
        for j in range(i+1,n):
            k=len(arcs); arcs.append([0,0])
            idx[i,j]=idx[j,i]=k
            A[i][j]=bool(mask>>k&1); A[j][i]=not A[i][j]
    def dfs(path,used):
        r,u=path[0],path[-1]
        if len(path)>=3 and len(path)%2 and A[u][r]:
            k=(len(path)-3)//2
            for i,j in zip(path,path[1:]+path[:1]):
                arcs[idx[i,j]][k]+=1
        for j in range(r+1,n):
            if not used>>j&1 and A[u][j]:
                dfs(path+[j],used|1<<j)
    for r in range(n): dfs([r],1<<r)
    d=[[0]*n for _ in range(1<<n)]
    for i in range(n): d[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if d[S][i]:
                for j in range(n):
                    if not S>>j&1 and A[i][j]:
                        d[S|1<<j][j]+=d[S][i]
    return Counter(map(tuple,arcs)),sum(d[-1])

hist=[Counter(),Counter()]; sizes=[0,0]; values=[1,1]
for n,mask,H,z in R:
    h,v=core(n,mask);assert v==H
    k=int(z<0);r=abs(z)
    sizes[k]+=n*r; values[k]*=H**r
    for key,c in h.items():
        if key!=(0,0):hist[k][key]+=c*r
    print(n,mask,H,z,sorted(h.items()))
N=max(sizes)
for h in hist:h[0,0]=N*(N-1)//2-sum(h.values())
assert sizes==[99,97]
assert hist[0]==hist[1]
assert values==[2056209336167159745,1093403528525390625]
assert values[0]!=values[1]
print("N",N,"padded profile",sorted(hist[0].items()),"Hamilton counts",values)
