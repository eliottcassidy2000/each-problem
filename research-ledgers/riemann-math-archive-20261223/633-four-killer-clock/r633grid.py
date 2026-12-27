from math import gcd
from fractions import Fraction as F
from itertools import combinations
import random
S=[]
for L in range(2,3235):
 U=[a for a in range(1,L) if gcd(a,L)==1]
 p=F(sum(13*min(a,L-a)<L for a in U),len(U))
 if p>=F(1,4):S.append((L,p))
assert S==[(14,F(1,3)),(15,F(1,4)),(16,F(1,4)),(18,F(1,3)),(20,F(1,4)),(24,F(1,4)),(30,F(1,4)),(40,F(1,4))]
assert F(2,13)+F(2,21)<F(1,4)
assert all(2<=L//gcd(L,10)<=13 for L in (15,16,20,24,30,40))
print('unit fraction bank',3233,S,flush=True)
# Exact chart masks, exhaustive distinct antipodal residues, 1..4 extras.
total=0
for d in range(1,9):
 Q=13*d
 B=[b for b in range(Q) if b%13]
 masks=[sum(1<<i for i,b in enumerate(B) if d<=k*b%Q<=12*d) for k in range(1,Q//2+1)]
 n=0
 def rec(start,left,mask):
  global n
  if not left:return
  for i in range(start,len(masks)):
   M=mask&masks[i];assert M,(d,i,left)
   n+=1;rec(i+1,left-1,M)
 rec(0,4,(1<<len(B))-1)
 total+=n
 print('d',d,'chart checks',n,flush=True)
print('all chart checks',total)
R=random.Random(633)
for _ in range(1200):
 d=R.randrange(1,5001);Q=13*d
 K=R.sample(range(1,Q),min(4,Q-1))
 assert any(b%13 and all(d<=k*b%Q<=12*d for k in K) for b in range(1,Q))
print('random wide controls 1200, no failures')
Q=182;d=14;K=(91,78,13,65,39)
assert all(k%Q for k in K)
assert not any(b%13 and all(d<=k*b%Q<=12*d for k in K) for b in range(Q))
print('sharp five-killer chart obstruction',d,K)
