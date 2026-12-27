from itertools import combinations
from collections import Counter
from math import gcd
p=13;q=169
U=[x for x in range(1,85) if gcd(x,p)==1]
idx={a:i for i,a in enumerate(U)}
def signed(x,m=q):x%=m;return min(x,m-x)
masks=[sum(1<<idx[signed(pow(a,-1,q)*x)] for x in range(1,13)) for a in U]
allmask=(1<<78)-1
fibers=[sum(1<<idx[x] for x in U if signed(x,13)==j) for j in range(1,7)]
bybit=[[i for i,m in enumerate(masks) if m>>j&1] for j in range(78)]
def search(P,budget,blocked):
 target=allmask^blocked
 B=[m&target for m in masks]
 cur=0
 for a in P:cur|=B[idx[a]]
 fs=[f for f in fibers if f&target]
 n=0
 def rec(cur,available,k):
  nonlocal n
  n+=1
  r=target&~cur
  if not r:return ()
  if not k or any((r&f).bit_count()>2*k for f in fs):return None
  need=r.bit_count()-2*len(fs)*(k-1)
  S={i for i in available if (B[i]&r).bit_count()>=need}
  cand=min(([i for i in bybit[j] if i in S] for j in range(78) if r>>j&1),key=len)
  for i in cand:
   S.remove(i)
   y=rec(cur|B[i],S,k-1)
   if y is not None:return (U[i],)+y
  return None
 result=rec(cur,set(range(78))-set(idx[a] for a in P),budget)
 if result is not None:
  assert all(any(signed(a*x)<=12 for a in P+result) for x in U if target>>idx[x]&1)
 return result,n
if __name__=='__main__':
 counts=Counter();nodes=Counter();examples={}; survivors={}
 for P in combinations(range(1,13),7):
  R,n=search(P,3,0);nodes[0]+=n
  assert R is None
  b10=False
  for i,f in enumerate(fibers):
   R,n=search(P,3,f);nodes[10]+=n
   if R is not None:
    b10=True;examples.setdefault(10,(P,R,i+1));break
  R,n=search(P,4,0);nodes[11]+=n;b11=R is not None
  if b11:examples.setdefault(11,(P,R))
  S,n=search(P,5,0);nodes[12]+=n;b12=S is not None
  if b12:examples.setdefault(12,(P,S))
  counts[b10,b11,b12]+=1
  if b10 or b11 or b12:survivors[P]=(b10,b11,b12)
 print('profiles',counts,'nodes',nodes,'examples',examples,flush=True)
 assert counts==Counter({(False,False,True):627,(True,True,True):83,(False,True,True):72,(True,False,True):10})
 print('marginal survivors',[sum(v[i] for v in survivors.values()) for i in range(3)],'all',len(survivors))
 P0=(1,2,4,7,9,11,12)
 assert survivors[P0]==(False,False,True)
 print('P0 profile',survivors[P0])
