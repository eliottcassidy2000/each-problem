from fractions import Fraction as F
from itertools import permutations,product
from math import gcd
T=F(2,7)
def sub(A,B):return tuple(a-b for a,b in zip(A,B))
def val(A,P):return A[0]*P[0]+A[1]*P[1]+A[2]
def clip(P,A):
 if not P:return []
 out=[]
 for X,Y in zip(P,P[1:]+P[:1]):
  x,y=val(A,X)-T,val(A,Y)-T
  if x<=0:out.append(X)
  if (x<0<y) or (y<0<x):
   t=x/(x-y);out.append(tuple(a+t*(b-a) for a,b in zip(X,Y)))
 return out
def area(P):
 return abs(sum(x[0]*y[1]-x[1]*y[0] for x,y in zip(P,P[1:]+P[:1])))/2 if P else F(0)
def plane(m):
 m=sorted(m,key=lambda x:abs(x))
 if m[2]<0:m=[-x for x in m]
 a,b,c=m;res=F(0)
 # z=(j-a x-b y)/c must be in [0,1]; j range by whole cube.
 for j in range(sum(min(0,i) for i in m),sum(max(0,i) for i in m)+1):
  X=(F(1),F(0),F(0));Y=(F(0),F(1),F(0));Z=(F(-a,c),F(-b,c),F(j,c))
  for V in permutations((X,Y,Z)):
   W=[(F(0),F(0),F(0)),*V,(F(0),F(0),F(1))]
   P=[(F(0),F(0)),(F(1),F(0)),(F(1),F(1)),(F(0),F(1))]
   # all <=T and sum=1 force each >=1-3T>0, so order + bounds automatic.
   for A,B in zip(W,W[1:]):P=clip(P,sub(B,A))
   res+=area(P)/c
 return res
def normals(H):
 return sorted({min(tuple(sorted(m)),tuple(sorted(-v for v in m))) for m in product(range(-H,H+1),repeat=3) if min(m)<0<max(m) and gcd(gcd(*map(abs,m[:2])),abs(m[2]))==1})
R=[(plane(m),m) for m in normals(3)]
print('small normal bank',len(R),sorted(R,reverse=True))
print('max',max(R))
# high max normal >=4: full mean+support/M, support 3/49
assert F(1,343)+F(3,49*4)<F(1,49)
assert max(R)[0]==F(1,49)
assert [m for x,m in R if x==F(1,49)]==[(-1,-1,1)]
print('sharp rectangle plane', max(R))
S=[(plane(m),m) for m in normals(8)]
print('normal <=8 bank',len(S),'top',sorted(S,reverse=True)[:20])
assert F(1,343)+F(3,49*9)<F(1,98)
assert max(x for x,m in S if m!=(-1,-1,1))==F(1,98)
print('second ties',[m for x,m in S if x==F(1,98)])
assert {m for x,m in S if x==F(1,98)}=={(-2,0,1),(-2,1,1)}
U=[(plane(m),m) for m in normals(12)]
assert F(1,343)+F(3,49*13)<F(1,126)
print('normal <=12 bank',len(U),'third',max(x for x,m in U if x<F(1,98)),[m for x,m in U if x==F(1,126)])
assert max(x for x,m in U if x<F(1,98))==F(1,126)
assert {m for x,m in U if x==F(1,126)}=={(-3,-1,1),(-3,-1,3)}
assert len(U)==815
assert max(U)[0]==F(1,49)
assert {m for x,m in U if x==F(1,49)}=={(-1,-1,1)}
assert max(x for x,m in U if x<F(1,49))==F(1,98)
assert {m for x,m in U if x==F(1,98)}=={(-2,0,1),(-2,1,1)}
