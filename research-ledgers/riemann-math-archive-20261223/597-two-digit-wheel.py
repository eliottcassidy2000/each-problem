from itertools import combinations
from math import gcd
p=13; q=p*p
units=[i for i in range(1,(q+1)//2) if gcd(i,p)==1]
idx={a:i for i,a in enumerate(units)}
def sign(a):a%=q;return min(a,q-a)
def mask(a):return sum(1<<idx[sign(pow(a,-1,q)*x)] for x in range(1,p))
masks=[mask(a) for a in units]
allmask=(1<<len(units))-1
assert len(units)==78 and all(x.bit_count()==12 for x in masks)
bybit=[[i for i,m in enumerate(masks) if (m>>j)&1] for j in range(78)]
budget=9; nodes=[0]*(budget+1);hits=[];best=0
def dfs(cur,avail,chosen):
 global best
 k=budget-len(chosen);nodes[len(chosen)]+=1
 best=max(best,cur.bit_count())
 if cur==allmask:
  hits.append(tuple(units[i] for i in chosen));return True
 if k==0 or cur.bit_count()+12*k<78:return False
 # each new set cannot cost more than remaining slack
 need=78-cur.bit_count()-12*(k-1)
 ava=[i for i in avail if (masks[i]&~cur).bit_count()>=need]
 if not ava:return False
 # branch on least-covered missing residue, canonicalize inclusion in chosen branch
 S=set(ava)
 candidates=min(([i for i in bybit[j] if i in S] for j in range(78) if not (cur>>j)&1),key=len)
 for i in candidates:
  S.remove(i)
  if dfs(cur|masks[i],S,chosen+[i]):return True
 return False
# multiplying all a by common unit permutes covered positions; therefore assume a=1
res=dfs(masks[0],set(range(1,78)),[0])
assert not res
print('nine-set cover?',res,'nodes',nodes,'total',sum(nodes))
witness=(1,12,10,9,16,61,69,21,79,66)
from functools import reduce
assert reduce(int.__or__,(mask(a) for a in witness),0)==allmask
assert all(any(sign(a*x)<=12 for a in witness) for x in units)
print('ten-set cover:',witness)
