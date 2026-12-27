from fractions import Fraction as F
from itertools import combinations,product
from math import prod
b=F(1,7);s=1-b;u=b/s
D=1+u**3;E=1-((1-s*s)/(s*s))**2;T=s**-3
def bound(w):
 S=lambda j:sum(prod(a) for a in combinations(w,j))
 return 1-D*S(1)+F(5,6)*E*S(2)-F(1,2)*T*S(3)
pair=(3*b/2,2*b-b*b/2);trip=(b,3*b-b*b/2)
cases=[('simple',bound([b]*9)-F(112,2592)),('one-pair',min(bound([p]+[b]*7) for p in pair)-4*F(1,96)),('two-pairs',min(bound([p,q]+[b]*5) for p,q in product(pair,repeat=2))-F(21,2592)),('triple-line',min(bound([p]+[b]*6) for p in trip))]
for name,z in cases:
 print(name,'cond',z,'mass',s**4*z,'cutoff',2*int(F(39,2)/(s**4*z)))
 assert s**4*z > F(39,26756)
# Exact worst direction-three event in a merged pair plus two singleton groups
assert s**-2*b*b-T*min(pair)*b*b==F(1,48)
# Counts of possible parallel class profiles (sum of largest independent multiplicities restricted).
# At most two doubles, or a single triple; all other nontrivial options force >=6 names in rank<=3.
for weights in [(4,), (3,2), (2,2,2)]:
 assert sum(weights)+max(0,3-len(weights))>=6
print('pair interval',pair,'triple interval',trip)
