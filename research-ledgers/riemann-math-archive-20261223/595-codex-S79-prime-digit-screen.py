from fractions import Fraction as F
from math import comb,ceil
from itertools import combinations
p=13
mx=0;checks=0
for d in range(1,p):
 vals=[(a+x)%p for a in (0,1) for x in (0,d)]
 for target in combinations(range(p),2):
  mx=max(mx,sum(v in target for v in vals));checks+=1
assert mx==3
print('four-pair cap',mx,'normalized checks',checks)
b=F(2,p);thresholds={}
for r in range(7,13):
 rows=[]
 for k in range(2,9):
  a=F(4*k-2,k*(k+1));c=F(6,k*(k+1))
  B=1-r*b+a*comb(r,2)*b*b-c*comb(r,3)*b**3
  ratio=B/(c*F(31,p**3))
  rows.append((ceil(ratio)-1,k,ratio))
 thresholds[r]=max(rows)
 print(r,thresholds[r])
assert [thresholds[r][0] for r in range(8,13)]==[44,28,18,13,7]
# Projective triple bounds by largest line, if the directions are distinct.
# Every mixed triple on a line other than maximal line contains at least two outside points.
for r,m_max in [(8,7),(9,6)]:
 bounds=[]
 for m in range(2,m_max+1):
  t=min(F(m-2,3)*comb(r,2), comb(m,3)+comb(r-m,2)+comb(r-m,3))
  bounds.append(t)
 print('r',r,'max line <=',m_max,'triple count bound',max(bounds))
 assert max(bounds)<=thresholds[r][0]
mu=F(1,182)**13
K=2*int(F(39,2)/mu)
assert F(39,K+2)<mu
print('Bohr floor',mu,'K',K)
