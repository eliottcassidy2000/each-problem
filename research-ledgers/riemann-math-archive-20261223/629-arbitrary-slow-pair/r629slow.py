from fractions import Fraction as F
from math import gcd
from itertools import combinations
T=F(2,7)
def clip(l,r,s,t,upper):
 if s>0:r=min(r,(upper-t)/s)
 elif s<0:l=max(l,(upper-t)/s)
 elif t>upper:return r,r
 return l,r
def charts(a,b):
 # old order fixed, gap linear forms; select unique long gap
 out=[]
 D={a,b,b-a}
 pts=sorted({F(i,d) for d in D for i in range(d+1)})
 for l,r in zip(pts,pts[1:]):
  m=(l+r)/2
  P=sorted((w*m%1,w,-int(w*m)) for w in (0,a,b))
  P=[(w,n) for _,w,n in P]+[(0,1)]
  G=[(v-u,k-j) for (u,j),(v,k) in zip(P,P[1:])]
  for j,(s,t) in enumerate(G):
   x,y=l,r
   for k,(q,p) in enumerate(G):
    x,y=clip(x,y,q,p,2*T if j==k else T)
   if x<y:out.append((x,y,P[j],P[j+1]))
 return out
def f(x):
 x%=1;return x*(1-x)/2
def mean(a,b):
 ans=F(0)
 for l,r,(p,j),(q,k) in charts(a,b):
  ans+=(r-l)*(2*T+j-k)+(p-q)*(r*r-l*l)/2
 return ans
def formula(a,b,c):
 z=mean(a,b)
 for l,r,(p,j),(q,k) in charts(a,b):
  for w,n,sgn in [(q,k-T,1),(p,j+T,-1)]:
   h=c-w
   z+=sgn*(f(h*r-n)-f(h*l-n))/h
 return z
# wait sign check: indicator integers n between c*t-U and c*t-L,
# floor(c*t-L) - floor(c*t-U) where L=right-T U=left+T, yes.
def literal(a,b,c):
 P=sorted({F(i,d) for d in {a,b,c,b-a,c-a,c-b} for i in range(d+1)})
 z=F(0)
 for l,r in zip(P,P[1:]):
  m=(l+r)/2
  W=sorted((w*m%1,w,-int(w*m)) for w in (0,a,b,c))
  W=[(w,j) for _,w,j in W]+[(0,1)]
  for (u,i),(v,j) in zip(W,W[1:]):
   l,r=clip(l,r,v-u,j-i,T)
  if l<r:z+=r-l
 return z
A=[]
for a,b in combinations(range(1,31),2):
 if gcd(a,b)==1:A.append((mean(a,b),a,b))
print('slow pair top',sorted(A,reverse=True)[:15],flush=True)
num=0
for a,b,c in combinations(range(1,19),3):
 assert literal(a,b,c)==formula(a,b,c),(a,b,c,literal(a,b,c),formula(a,b,c))
 num+=1
print('literal comparisons',num,flush=True)
A=[(mean(a,b),a,b) for a,b in combinations(range(1,38),2) if gcd(a,b)==1]
assert F(1,343)+F(3,49*38)<F(2,441)
assert max(A)==(F(1,98),1,2)
assert sorted(x for x in A if x[0]==F(2,441))==[(F(2,441),1,3),(F(2,441),2,3)]
assert max(x[0] for x in A if x[1:]!=(1,2))==F(2,441)
print('sharp slow-pair bank',len(A),'first',max(A),'second',[(a,b) for m,a,b in A if m==F(2,441)])
