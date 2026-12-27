from fractions import Fraction as F
from math import gcd,floor
def intervals(n,j):
 q=n+1;h=F(1,q);G=[]
 if j==1:return [(h/2,(1-h)/n),(1-(1-h)/n,1-h/2)]
 for a in range(1,j):
  if gcd(a,j)!=1:continue
  b=pow(a,-1,j);b+=j*((n-b)//j)
  d=(-b)%j;d+=j*((n-d)//j)
  L=(a*b-1)//j;R=(a*d+1)//j
  x=F(a,j)
  assert F(L,b)<x<F(R,d)
  if 2*j<=n:
   G.extend([((F(L)+h)/b,x-h/(2*j)),(x+h/(2*j),(F(R)-h)/d)])
  else:G.append(((F(L)+h)/b,(F(R)-h)/d))
 assert all(a<b for a,b in G)
 return sorted(G)
def exactG(n,j):
 V=[v for v in range(1,n+1) if v!=j];h=F(1,n+1)
 Z=sorted({F(0),F(1)}|{F(k+h,v) for v in V for k in range(v)}|{F(k+1-h,v) for v in V for k in range(v)})
 G=[]
 for a,b in zip(Z,Z[1:]):
  t=(a+b)/2
  if all(h<v*t%1<1-h for v in V):
   if G and G[-1][1]==a:G[-1]=(G[-1][0],b)
   else:G.append((a,b))
 return G
def survives(G,K,h):
 for a,b in G:
  x,y=K*a,K*b
  if y-x>2*h:return True
  k=floor(x+h)
  if not (k-h<=x and y<=k+h):return True
 return False
if __name__=='__main__':
 count=0
 for n in range(3,41):
  for j in range(1,n+1):
   assert intervals(n,j)==exactG(n,j),(n,j,intervals(n,j),exactG(n,j))
   count+=1
 print('exact old components',count,flush=True)
 cases=0;fails=[];maxk=0
 for n in range(3,301):
  q=n+1;h=F(1,q)
  for j in range(1,n+1):
   if gcd(q,j)==1:continue
   G=intervals(n,j)
   L=max(b-a for a,b in G)
   end=floor(2*h/(q*L));maxk=max(maxk,end)
   for k in range(1,end+1):
    cases+=1
    if not survives(G,q*k,h):fails.append((n,j,k))
  if n%50==0:print('through',n,'cases',cases,'fails',fails[:30], 'maxk',maxk,flush=True)
 print('total',cases,'fails',fails,'maxk',maxk)
 cases=0;bad=[]
 for n in range(3,101):
  q=n+1;h=F(1,q)
  for j in range(1,n+1):
   G=intervals(n,j);L=max(b-a for a,b in G)
   for K in range(q+j,floor(2*h/L)+1,q):
    cases+=1
    if not survives(G,K,h):bad.append((n,j,K))
 assert bad==[(4,2,7)]
 print('congruent replacement residual',cases,bad)
