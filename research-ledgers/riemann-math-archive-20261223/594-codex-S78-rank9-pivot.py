from fractions import Fraction as F
from itertools import combinations,product
from math import prod,comb
b=F(1,7);s=1-b;eps=F(39,26756)
delta=F(3,4)*b*b-b**3
def L(w):
 return 1-sum(w)+F(5,6)*sum(prod(v) for v in combinations(w,2))-F(1,2)*sum(prod(v) for v in combinations(w,3))
def dL(w):
 return -1+F(5,6)*sum(w)-F(1,2)*sum(prod(v) for v in combinations(w,2))
rows=[]
for d in range(7):
 n=12-2*d
 vectors=[list(p)+[b]*n for p in product([b,2*b],repeat=d)]
 baseline=min(map(L,vectors));assert baseline==L([2*b]*d+[b]*n)
 der=max(dL(list(p)+[b]*n) for p in product([b,2*b],repeat=d-1)) if d else F(0)
 assert der<=0
 refund=-der*d*b*b/4
 H=comb(n,2);A=min(H,d*(n//2));G=F(7,3)*A+F(2,3)*H
 if d<=3:
  T=13*d//3-d
  z=s*baseline+refund-(G*b**4+T*delta)/2
 else:
  # High-group certificate does not use any per-line refund,
  # so also applies to a global parallel-pair group.
  z=s*(baseline-H*(b*b-b**3)/2)
 rows.append(z)
 print(d,'baseline',baseline,'max derivative',der,'refund',refund,'generic weight',G,'floor',z)
 assert z>eps
g=F(71,98)
B=1-11*b+F(5,6)*55*b*b-F(1,2)*165*b**3
z=g*B-F(1,2)*(18*(1-g)*b**3+7*delta)
assert z==F(2237,57624)>eps
assert min(rows+[z])==F(79,19208)
print('double-root floor',z,'uniform min',min(rows+[z]))
