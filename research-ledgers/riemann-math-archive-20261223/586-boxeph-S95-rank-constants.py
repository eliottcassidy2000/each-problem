from fractions import Fraction as F
from math import gcd,ceil
from itertools import product
# Pair overlap lower bound outside this bank follows by grid averaging and full periods.
def ints(a):return [(max(F(0),F(14*k-1,14*a)),min(F(1),F(14*k+1,14*a))) for k in range(a+1)]
def overlap(A,B):
 i=j=0;z=F(0)
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j];z+=max(F(0),min(b,d)-max(a,c))
  if b<d:i+=1
  else:j+=1
 return z
mn=(F(1),0,0);N=0
for a in range(1,14):
 for b in range(a,28*a):
  if gcd(a,b)!=1:continue
  z=overlap(ints(a),ints(b));N+=1;mn=min(mn,(z,a,b));assert z>=F(1,98)
print('pair bank',N,'min',mn)
# Comparison safe masses, connected subgroup case.
s=F(6,7);C=s**7/144
# All-parallel components: seven free directions, thirteen characters.
mn=None
for sizes in product(range(1,7),repeat=7):
 if sum(sizes)!=13:continue
 z=F(1)
 for a in sizes:z*=1-F(a,7)
 mn=z if mn is None else min(mn,z)
assert mn>C and s**6/98>C
print('parallel lower',mn,s**6/98,'nonparallel',C)
# Jackson error 3n/(2m) and exact comparison bound.
n=13
for den,r,sparse,m in [(13,5,5,820),(13,6,2,3640),(14,5,5,403)]:
 b=F(2,den);s=1-b;u=b/s;v=b*(1+u**3)
 mu=s**(n-r)*(1-sparse*u-(r-sparse)*v);E=F(3*n,2*m)
 assert mu>E
 print('threshold',den,'rank',r,'sparse',sparse,'m',m,'degree',2*(m-1),'mu',mu,'error',E)
m=8261;assert C>F(39,2*m);print('1/14 rank6',m,'degree',2*(m-1),'mu',C,'error',F(39,2*m))
