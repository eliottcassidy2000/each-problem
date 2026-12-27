from fractions import Fraction as F
from itertools import combinations
from math import gcd
def safe_intervals(C,h):
 G=[(F(0),F(1))]
 for s in C:
  B=[(F(k,s)+h/s,F(k+1,s)-h/s) for k in range(s)]
  G=[(max(a,c),min(b,d)) for a,b in G for c,d in B if max(a,c)<min(b,d)]
 return G
def norm(x): x%=1;return min(x,1-x)
C=tuple(range(2,13))
G=safe_intervals(C,F(2,15))
print('core strict superlevel',G)
assert G==[(F(1,15),F(13,180)),(1-F(13,180),F(14,15))]
def formula(u,d):
 if d in (1,2,3):
  return F(u,7*(u+d+2)),F(u,14*(u+d+2))
 return F(u,7*(u+2)),F(u,14*(u+2))
def clear_at(t,V):return min(norm(x*t) for x in V)
def max_check(V,expected):
 # Any point exceeding the candidate must lie inside the exact core superlevel at that candidate,
 # and the candidate has an explicit witness. Check strict open intersection with two fast tents.
 G=safe_intervals(C,expected)
 for s in V[-2:]:
  good=[]
  for a,b in G:
   k0=(a*s).numerator//(a*s).denominator
   k1=(b*s).numerator//(b*s).denominator
   for k in range(k0,k1+1):
    c=max(a,(k+expected)/s);d=min(b,(k+1-expected)/s)
    if c<d:good.append((c,d))
  G=good
 return not G
N=0
for u in range(84,14*501,14):
 for d in (-5,-4,-3,-2,-1,1,2,3,4,5):
  M,t=formula(u,d);V=C+(u,u+d)
  assert clear_at(t,V)==M and max_check(V,M)
  N+=1
M,t=formula(350,1)
assert M==F(50,353)
assert all(any(v%k==0 for v in C+(350,351)) for k in range(2,15))
print('exact all finite controls',N,'non-k/(7k+1) covering example',M,t)
