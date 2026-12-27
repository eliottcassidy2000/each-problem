from fractions import Fraction as F
from math import gcd,ceil,floor
from itertools import permutations
bands=[(F(1,7),F(2,7)),(F(3,7),F(4,7)),(F(5,7),F(6,7))]
def pair(a,b,j):
 # invariant delta= a*h = j/7
 h=F(j,7*a)
 cuts={F(0),F(1)}
 cuts.update(F(k,a) for k in range(1,a))
 cuts.update((k-h)/b for k in range(1,b+1) if 0<(k-h)/b<1)
 cuts=sorted(cuts)
 total=F(0)
 for l,r in zip(cuts,cuts[1:]):
  t=(l+r)/2;x=a*t;y=b*t+h
  u=-floor(x);v=h-floor(y)
  for i,k in permutations(range(3),2):
   lo,hi=l,r
   for A,B in [(a,bands[i][1]-u),(-a,u-bands[i][0]),(b,bands[k][1]-v),(-b,v-bands[k][0]),((b-a) if k>i else (a-b),F(2*abs(k-i),7)-((v-u) if k>i else (u-v)))]:
    if A>0:hi=min(hi,B/A)
    elif A<0:lo=max(lo,B/A)
    elif B<0:hi=lo
   total+=max(F(0),hi-lo)
 return total
if __name__=='__main__':
 pairs=[];special={};second=F(0)
 for a in range(2,26):
  for b in range(1,a):
   if gcd(a,b)!=1:continue
   vals=[pair(a,b,j) for j in range(7)]
   M=max(vals)
   pairs.append((M,a,b))
   if M>=F(2,21):
    special[a,b]=(M,tuple(j for j,x in enumerate(vals) if x==M))
   else:second=max(second,M)
 assert special=={(2,1):(F(1,7),(0,2,5)),(3,1):(F(2,21),(0,1,6)),(3,2):(F(2,21),(0,1,6)),(4,1):(F(2,21),(3,4)),(4,3):(F(2,21),(3,4))}
 print('pairs',len(pairs),'phase checks',7*len(pairs),'special',special,'next',second)
 from math import lcm
 from itertools import combinations
 ratios=sorted(F(a,b) for a,b in special)
 triples=[]
 for r,s in combinations(ratios,2):
  if s/r in ratios:
   a=lcm(r.denominator,s.denominator);triples.append((a,int(a*r),int(a*s)))
 print('possible equality direction bank',triples)
 assert len(triples)==7
