from math import gcd
from collections import Counter
from fractions import Fraction

def good(j,k,q):
 r=(j*k)%q
 return 13*min(r,q-r)>q

def scan(q,L):
 G=[j for j in range(1,q//2+1) if all(good(j,k,q) for k in range(1,L+1))]
 return [u for u in range(1,q//2+1) if not any(good(j,u,q) for j in G)]
ct=Counter(); exceptions=[]; checks=0
for v in range(1,507):
 q=13*v+1
 for L in range(6,12):
  miss=scan(q,L); checks+=q//2
  for u in miss:
   ct[L,u]+=1
   if L!=11 or u!=12:exceptions.append((q,L,u))
print('checks',checks,'exception count',len(exceptions));print('exceptions',exceptions[:150]);print('last',exceptions[-20:]);print('nonzero v multip14',[(q,L,u) for q,L,u in exceptions if (q-1)%182==0]);print('expected failure totals',ct[11,12]);
