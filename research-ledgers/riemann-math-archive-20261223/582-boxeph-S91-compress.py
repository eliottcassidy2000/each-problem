from random import Random
from sympy.polys.fields import field
from sympy.polys.domains import GF

def rref(A,n,inv):
 B=[list(a) for a in A if any(a)];k=0;piv=[]
 for j in range(n):
  at=next((i for i in range(k,len(B)) if B[i][j]),None)
  if at is None:continue
  B[k],B[at]=B[at],B[k];c=inv(B[k][j]);B[k]=[c*x for x in B[k]]
  for i in range(len(B)):
   if i!=k and B[i][j]:
    c=B[i][j];B[i]=[x-c*y for x,y in zip(B[i],B[k])]
  piv.append(j);k+=1
  if k==len(B):break
 return B[:k],piv

def rowspace(V,p,r):
 F=GF(p);N=len(V);d=max(map(len,V))+r-1
 A=[[F(v[i-j]) if j<=i<j+len(v) else F(0) for v in V for j in range(r)] for i in range(d)]
 return rref(A,N*r,lambda x:F(1)/x)

def compress(V,p,r):
 F=GF(p);K,t=field('t',F);N=len(V)
 B,piv=rowspace(V,p,r)
 R=[]
 for j in range(N*r):
  if j in piv:continue
  z=[F(0)]*(N*r);z[j]=F(1)
  for i,a in enumerate(piv):z[a]=-B[i][j]
  R.append([sum((K(z[i*r+s])*t**s for s in range(r)),K(0)) for i in range(N)])
 A,P=rref(R,N,lambda x:1/x);k=len(P);L=(k+1)*(r-1)+1;W=[K(0)]*N;count=0
 for j in range(N):
  if j in P:continue
  v=[K(0)]*N;v[j]=K(1)
  for i,a in enumerate(P):v[a]=-A[i][j]
  D=t.numer**0
  for x in v:D=D.lcm(x.denom)
  d=K(D);v=[x*d for x in v]
  assert all(x.denom.degree()==0 for x in v)
  assert max(x.numer.degree() for x in v)<=k*(r-1)
  W=[x+t**(count*L)*y for x,y in zip(W,v)];count+=1
 assert all(x.denom.degree()==0 and x for x in W)
 O=[tuple(int(x.numer.get((i,),F(0))/x.denom.get((0,),F(1))) for i in range(x.numer.degree()+1)) for x in W]
 assert max(map(len,O))-1<=k*(r-1)+(N-k-1)*L
 assert rowspace(V,p,r)==rowspace(O,p,r)
 return max(map(len,O))-1,k

if __name__=='__main__':
 rng=Random(582);total=0;reduced=0;maxratio=0
 for p in [2,3,5]:
  for r in [1,2,3,4]:
   for _ in range(100):
    N=rng.randint(2,8);V=[]
    for i in range(N):
     d=rng.randint(0,25);V.append(tuple(rng.randrange(p) for j in range(d))+(rng.randrange(1,p),))
    d,k=compress(V,p,r);total+=1;reduced+=d<max(map(len,V))-1
 print('exact rowspace replays',total,'degree decreases',reduced)
