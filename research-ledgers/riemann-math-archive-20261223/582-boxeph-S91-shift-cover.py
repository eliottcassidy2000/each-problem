from itertools import combinations
from math import gcd

def vecs(p,n):
 return [tuple((i//p**j)%p for j in range(n)) for i in range(p**n)]
def proj(p,n):
 return [v for v in vecs(p,n)[1:] if next(x for x in v if x)==1]
def masks(p,D,r):
 V=proj(p,D+1);F=proj(p,D+r); masks=[]
 for v in V:
  z=0
  for i,a in enumerate(F):
   if all(sum(x*y for x,y in zip(v,a[j:]))%p==0 for j in range(r)):z|=1<<i
  masks.append(z)
 return V,F,masks

def search(p,D,r,cap):
 V,F,M=masks(p,D,r);full=(1<<len(F))-1;AT=[[] for a in F]
 for j,m in enumerate(M):
  while m:
   b=m&-m;AT[b.bit_length()-1].append(j);m-=b
 nodes=0
 def rec(left,available,sol):
  nonlocal nodes
  nodes+=1
  if left==0:return sol
  if len(sol)==cap:return None
  sizes=[(left&M[j]).bit_count() for j in available]
  if sum(sorted(sizes,reverse=True)[:cap-len(sol)])<left.bit_count():return None
  opts=None;z=left
  while z:
   b=z&-z;z-=b;a=[j for j in AT[b.bit_length()-1] if j in available]
   if not a:return None
   if opts is None or len(a)<len(opts):opts=a
   if len(opts)==1:break
  for j in sorted(opts,key=lambda j:(M[j]&left).bit_count(),reverse=True):
   available.remove(j)
   ans=rec(left&~M[j],available.copy(),sol+[j])
   if ans:return ans
  return None
 a=rec(full,set(range(len(V))),[])
 return len(V),len(F),nodes,None if a is None else [V[j] for j in a]

if __name__=='__main__':
 for p,r,Ds in [(2,2,range(2,7)),(3,2,range(2,4)),(2,3,range(3,5))]:
  for D in Ds:
   for cap in range(p**r+2,(p**(r+1)-1)//(p-1)+1):
    ans=search(p,D,r,cap);print(p,r,D,cap,ans,flush=True)
    if ans[-1]!=None:break
