from fractions import Fraction as F
from itertools import combinations,product
from math import prod, floor
b=F(1,7);eps=F(39,26756);mu=F(1,686)
assert (1-5*b)*b*b/4==mu>eps
# enumerate all allowed parallel multiplicity profiles (largest two sum <=5).
def parts(n,m=4):
 if n==0:yield ()
 for k in range(min(n,m),1-1,-1):
  for t in parts(n-k,k):yield (k,)+t
rows=[]
for w in parts(13):
 if len(w)<3 or w[0]+w[1]>5:continue
 bands=[[b] if m==1 else [3*b/2,m*b-F(m-1,98)] for m in w]
 def f(p):
  return 1-sum(p)+F(5,6)*sum(prod(t) for t in combinations(p,2))-F(1,2)*sum(prod(t) for t in combinations(p,3))
 mn=min(f(p) for p in product(*bands))
 W=floor((mn-mu)*2744)
 rows.append((mn,W,w))
 print(w,mn,W)
assert min(rows)[0]==F(423,9604)
assert floor((min(rows)[0]-mu)*2744)==116
assert F(1372)*(b*b-F(3,2)*b**3)==22
p=F(27,98)
assert 1372*p*b*(1-p)==F(1917,49)<40
# Primitive reduction index example: real rank 3 while all reductions parallel.
def det(a,b,c):return sum(a[i]*(b[(i+1)%3]*c[(i+2)%3]-b[(i+2)%3]*c[(i+1)%3]) for i in range(3))
assert abs(det((1,0,0),(1,1001,0),(1,0,1001)))==1001**2
print('profile count',len(rows),'uniform weighted threshold',116)
