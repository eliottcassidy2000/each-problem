from itertools import combinations
from collections import Counter
from math import gcd
def profile(n,m):
 N=n*(n-1)//2;p=[0]
 for j in range(1,m+1):p.append(min(j*n-j*(j+1)//2-1 if j<n else N,N-max(0,m-j)))
 r=[p[i+1]-p[i] for i in range(m)]
 assert sum(r)==N and all(x>=y for x,y in zip(r,r[1:]))
 return r,n*n+2*sum(v*v for v in r)
for n in range(3,101):
 r,e=profile(n,n)
 assert e==(2*n**3+n)//3-4*(n-2)
 A=list(range(n-1))+[n];C=Counter(x-y for x in A for y in A)
 assert sum(x*x for x in C.values())==e
print('sharp second-energy examples n=3..100')
r,e=profile(12,16);assert e==1088
print('support >=16 majorant',r,e)
found=[]
for A in combinations(range(14),12):
 if A[0]!=0 or gcd(*A)!=1:continue
 C=Counter(x-y for x in A for y in A);E=sum(x*x for x in C.values())
 if E==1116:found.append(A)
assert len(found)==2
print('equality 1116 after normalization',found)
