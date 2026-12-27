from fractions import Fraction as F
from itertools import product, combinations
from math import comb,factorial
b=F(1,7);s=1-b;u=b/s;v=b*(1+u**3)
E=b*b*(1-((1-s*s)/(s*s))**2)
assert E==F(23,1296)
assert [1296*z for z in [F(23,144)-v,u-v,F(1,48)-u**3,F(1,72)-u**3,F(1,12)-u**3]]==[21,30,21,12,102]
assert 1296*(1-8*v-56*u**3)==-528
def B(m):return 1-m*b+comb(m,2)*b*b-comb(m,3)*b**3
mu=s**5/1296
assert mu==F(6,16807)
K=2*int(F(39,2)/mu)
assert K==109244 and F(39,K+2)<mu
# Circuit-free cases for each rank from 0 to 8.
rows=[s**(13-r)*(1-r*v) for r in range(7)]
rows += [s**6*(1-7*v+21*E-35*u**3), s**3*min(B(m) for m in range(5,11))/6]
rows += [s**5*(1-8*v+24*E-56*u**3), s**2*min(B(m) for m in range(6,12))/6]
assert min(rows)==F(144,16807)
K0=2*int(F(39,2)/min(rows))
assert K0==4550 and F(39,K0+2)<min(rows)
# Rank-two column parallel classes: no two disjoint bases iff
# all but one nonzero column fall in one class, for >=4 columns.
count=0
for n in (4,5):
 for c in product(range(n),repeat=n):
  if len(set(c))<2:continue
  edges=[(i,j) for i,j in combinations(range(n),2) if c[i]!=c[j]]
  two=any(not(set(x)&set(y)) for x,y in combinations(edges,2))
  assert two==(max(c.count(a) for a in set(c))<=n-2)
  count+=1
# Repeated 3-support groups each have <=2 members: <=4 missing pairs.
assert max(sum(comb(2,2) for _ in range(a)) for a in range(5))==4
print('column patterns',count,'weighted floor',mu,'cutoff',K)
print('circuit-free floors',rows,'minimum',min(rows),'cutoff',K0)
print('support<=3 coefficient bound',factorial(8)*K0**8)
