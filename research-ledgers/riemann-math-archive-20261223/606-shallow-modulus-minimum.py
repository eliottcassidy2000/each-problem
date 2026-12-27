from fractions import Fraction as F
from math import gcd
def dmod(x,q):return min(x%q,-x%q)
def table(q,holes=range(1,13)):
 g=gcd(q,182);worst=(q,None);n=0
 for d in range(1,6):
  for h in holes:
   P=[i for i in range(1,13) if i!=h]
   for u in range((-14*d)%g,q,g):
    V=P+[u,u+d]
    m,j=max((min(dmod(x*j,q) for x in V),j) for j in range(1,q//2+1))
    if m<worst[0]:worst=(m,(d,h,u,j))
    n+=1
 return F(worst[0],q),worst,n
targets={91:F(6,91),182:F(1,14),273:F(6,91),364:F(1,13)}
for q,M in targets.items():
 v=table(q);assert v[0]==M;print(q,v)
v=table(91,[1]);print('hole1 q91',v);assert v[0]>F(1,14)
# The continuous interval union bound for all pairs with minimum >=58
L=F(1,168);b=F(1,7)
assert (1-2*b)*L>2*b*(1-b)/58
print('continuous bound ratio',2*b*(1-b)/((1-2*b)*L))
