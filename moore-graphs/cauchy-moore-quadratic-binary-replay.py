def rails(t):
 n=10*t;A=[0]*n
 def add(i,j):A[i]|=1<<j;A[j]|=1<<i
 def v(sh,i,x):return (sh*t+i)*5+x
 for i in range(t):
  for x in range(5):
   add(v(0,i,x),v(0,i,(x+1)%5));add(v(1,i,x),v(1,i,(x+2)%5))
   for j in range(t):add(v(0,i,x),v(1,j,(x+i*j)%5))
 return A

def kernel(A):
 n=len(A);rows=A[:];piv=[];r=0
 for j in range(n):
  a=next((a for a in range(r,n) if rows[a]>>j&1),None)
  if a is None:continue
  rows[r],rows[a]=rows[a],rows[r]
  for a in range(n):
   if a!=r and rows[a]>>j&1:rows[a]^=rows[r]
  piv.append(j);r+=1
 free=[j for j in range(n) if j not in piv]
 return [(1<<j)|sum((1<<p) for i,p in enumerate(piv) if rows[i]>>j&1) for j in free]

def dot(a,b):return (a&b).bit_count()%2
def q(a):assert a.bit_count()%2==0;return (a.bit_count()//2)%2
def arf(B):
 B=B[:];v=0;planes=[]
 while B:
  a=B.pop(0);j=next(j for j,b in enumerate(B) if dot(a,b));b=B.pop(j)
  v^=q(a)*q(b);planes.append((q(a),q(b)))
  B=[x^(a if dot(x,b) else 0)^(b if dot(x,a) else 0) for x in B]
 return v,planes
for t in [1,5]:
 A=rails(t);n=len(A);d=t+2
 assert all(x.bit_count()==d for x in A)
 for i in range(n):
  for j in range(i+1,n):
   assert (A[i]&A[j]).bit_count()==1-(A[i]>>j&1)
 C=kernel(A);a,planes=arf(C)
 print(t,n,d,len(C),a,planes)
 for i in range(n):
  for j in range(i+1,n):
   assert q(A[i]^A[j])==(A[i]>>j&1)
 print('pair q law checked')
