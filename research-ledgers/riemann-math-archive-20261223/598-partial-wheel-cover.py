from itertools import combinations
from math import gcd
p=13;q=p*p
units=[i for i in range(1,(q+1)//2) if gcd(i,p)==1]
idx={a:i for i,a in enumerate(units)}
def sign(a,q=q):a%=q;return min(a,q-a)
def mask(a):return sum(1<<idx[sign(pow(a,-1,q)*x)] for x in range(1,p))
masks=[mask(a) for a in units]
allmask=(1<<78)-1
fibers=[sum(1<<idx[x] for x in units if sign(x,p)==j) for j in range(1,7)]
assert all(f.bit_count()==13 for f in fibers)
assert all((m&f).bit_count()==2 for m in masks for f in fibers)
bybit=[[i for i,m in enumerate(masks) if (m>>j)&1] for j in range(78)]
def cover(target,budget):
 # first translate normalized by rotating both target and multipliers; caller covers all targets.
 masks2=[m&target for m in masks]
 nodes=0
 def dfs(cur,avail,chosen):
  nonlocal nodes
  nodes+=1
  rem=target&~cur;k=budget-len(chosen)
  if not rem:return chosen
  if not k:return
  # per-fiber budget: each new translate covers exactly two available entries per fiber
  if any((rem&f).bit_count()>2*k for f in fibers):return
  h=rem.bit_count();need=h-masks2[0].bit_count()*(k-1)
  ava={i for i in avail if (masks2[i]&rem).bit_count()>=need}
  cand=min(([i for i in bybit[j] if i in ava] for j in range(78) if (rem>>j)&1),key=len)
  for i in cand:
   ava.remove(i)
   res=dfs(cur|masks2[i],ava,chosen+[i])
   if res:return res
  return
 res=dfs(masks2[0],set(range(1,78)),[0])
 return ([units[i] for i in res] if res else None),nodes
if __name__=='__main__':
 for budget,m in [(7,2),(8,2),(9,1)]:
  rows=[];w=None
  for removed in combinations(range(6),m):
   target=allmask^sum(fibers[i] for i in removed)
   res,n=cover(target,budget);rows.append(n)
   if res:
    w=(removed,res);break
  assert w is None
  assert len(rows)=={1:6,2:15}[m]
  print(budget,m,'witness',w,'nodes',sum(rows),flush=True)
